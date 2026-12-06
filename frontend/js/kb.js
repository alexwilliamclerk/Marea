// Knowledge search for the on-device model: finds the few passages that bear on a question and
// hands them to the prompt, with their sources.
//
// Two collections, searched together for the chosen market:
//   - the team knowledge base: research documents from the backend's kb_source, copied into
//     assets/kb/kb.json by tools/export_kb.py (so it works with no backend running);
//   - this site's own data: every province / state (industries, notes, growth), the dated national
//     policies, and the entry rules and tariff notes per product category, in the visitor's
//     language. Rules, tariffs and policies were checked against official sources (README,
//     "内容核对") and are marked `checked`, so the model can prefer them when sources disagree.
// The team knowledge base also carries the skill service's structured packs (tools/export_kb.py).
//
// Ranking is BM25 over Chinese character pairs and Latin words. It matches words, not meanings:
// a small glossary maps common English and Spanish export terms to Chinese so questions in those
// languages still reach the Chinese research documents.
import { t } from './i18n.js';

const MAX_REFS = 4;
const PER_TABLE = 2;        // rows from one spreadsheet tab, so a question gets several kinds of fact
const MAX_CHARS = 330;      // per passage
const MIN_SCORE = 3.2;      // below this nothing is relevant enough to show the model

/* ───────── Text → terms ───────── */

const plain = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
const STOP = new Set(('the a an and or of to in on for with from by at is are be can do does how what which who when where why '
  + 'i my me we our you your it its this that these those there any some about into as if not no should would could will '
  + 'el la los las un una y o de del en con por para es son como que cual quien cuando donde mi mis tu tus su sus se lo al '
  + 'ma mot cac va cua').split(' '));
const CJK_STOP = new Set(['我们', '你们', '可以', '如何', '怎么', '什么', '一个', '这个', '那个', '是否', '有没', '没有', '需要', '应该', '哪些', '请问', '一下']);

function terms(text) {
  const out = [];
  for (const [w] of plain(text).matchAll(/[㐀-鿿]+|[a-z0-9]+/g)) {
    if (w.charCodeAt(0) < 0x3400) {
      if (w.length >= 2 && !STOP.has(w)) out.push(w);
    } else {
      for (let i = 0; i < w.length - 1; i += 1) {
        const pair = w.slice(i, i + 2);
        if (!CJK_STOP.has(pair)) out.push(pair);
      }
    }
  }
  return out;
}

// Common export terms in English and Spanish, with the Chinese the research documents use.
const GLOSSARY = [
  [/distribut|dealer|distribuidor/, '经销商 代理'], [/importer|importador/, '进口商'], [/agent\b|agente/, '代理'],
  [/tariff|duty|duties|arancel/, '关税 税率'], [/\btax|vat\b|impuesto|iva\b/, '税 增值税'], [/sales tax|\bsst\b/, '销售税 SST'],
  [/certif|licen[cs]|permit|certificad|licencia|permiso/, '认证 许可 执照'], [/halal/, '清真 Halal'],
  [/label|etiquet/, '标签'], [/regist|registro/, '注册 登记'], [/compliance|regulat|cumplim|normativ/, '合规 法规'],
  [/land|terreno|suelo/, '土地 工业用地'], [/rent|lease|alquiler|arrend/, '租金'], [/industrial park|zone|parque industrial|zona/, '工业园 园区'],
  [/factory|plant|fabrica|planta/, '工厂 设厂'], [/wage|salar|labou?r|worker|mano de obra|trabajador/, '工资 劳动力 用工'],
  [/electric|power|energ|electricidad/, '电力 电价'], [/port\b|ports|puerto/, '港口'], [/logistic|shipping|freight|logistica|flete/, '物流 运费'],
  [/e-?commerce|online|marketplace|comercio electronico/, '电商 平台'], [/shopee|lazada|tiktok/, '电商'],
  [/price|pricing|precio/, '价格 定价'], [/cost|costo|coste/, '成本'], [/invest|inversion/, '投资 外资'], [/fdi/, 'FDI 外资'],
  [/growth|crecim/, '增长'], [/gdp|grdp|pib/, 'GDP GRDP'], [/electronic|electronica/, '电子'], [/textile|garment|apparel|textil|ropa/, '纺织 服装'],
  [/furniture|mueble/, '家具'], [/food|beverage|aliment|bebida/, '食品'], [/cosmetic|beauty|cosmetic|belleza/, '化妆品 美妆'],
  [/machiner|maquinaria/, '机械'], [/auto|vehicle|vehicul/, '汽车'], [/medical|medic/, '医疗器械'], [/solar|photovolt/, '光伏'],
  [/fail|risk|riesgo|fracas|mistake|error/, '失败 风险 教训 红线'], [/case|caso|example|ejemplo/, '案例'], [/polic|politica|law|ley|decree|decreto/, '政策 法律 条例'],
  [/china|chinese|china/, '中国'], [/\bus\b|united states|america|estados unidos/, '美国'], [/europe|\beu\b|europa/, '欧盟 欧洲'],
  [/hanoi|ha noi/, '河内'], [/ho chi minh|hcmc|saigon/, '胡志明'], [/bac ninh/, '北宁'], [/hai phong/, '海防'], [/da nang/, '岘港'],
  [/kuala lumpur/, '吉隆坡'], [/selangor/, '雪兰莪'], [/johor/, '柔佛'], [/penang/, '槟城'],
];
function expand(text) {
  const p = plain(text);
  return GLOSSARY.filter(([re]) => re.test(p)).map(([, zh]) => zh).join(' ');
}

/* ───────── The collections ───────── */

let teamKb = null;
const loadTeamKb = () => (teamKb ||= fetch('assets/kb/kb.json').then((r) => (r.ok ? r.json() : { chunks: [] })).then((d) => d.chunks || []).catch(() => []));

// One field note from the team's Skills (the "Skill · …" passages of kb.json) for the plan's
// opening assessment, picked by market, sales model, category and certificates. The passages are
// terse Chinese notes; each pick carries Marea's rendering of it in the three page languages.
// → { source: 'Skill · …', title, text } or null when the passage is not in this copy of kb.json.
// The Skills' names in kb.json are Chinese; on the English and Spanish pages they are translated.
const SKILL_NAMES = {
  'Skill · 越南合规与失败案例': { zh: 'Skill · 越南合规与失败案例', en: 'Skill · Vietnam compliance and failure cases', es: 'Skill · Cumplimiento y fracasos en Vietnam' },
  'Skill · 马来西亚出海案例': { zh: 'Skill · 马来西亚出海案例', en: 'Skill · Malaysia market-entry cases', es: 'Skill · Casos de entrada en Malasia' },
};
const SKILL_NOTES = [
  {
    when: (p) => p.market === 'my' && ['food', 'beauty'].includes(p.category) && !p.certs?.includes('halal'),
    loc: '避坑 · 忽视清真合规的连锁翻车',
    title: { zh: '忽视清真合规的连锁翻车', en: 'The knock-on cost of ignoring halal', es: 'El coste en cadena de ignorar el halal' },
    text: {
      zh: '清真合规要在设计产品时就考虑，不能等上架前再补：有美妆品牌因成分没申报被曝光，上架两个月就全线下架，重新配方和认证花了九个月。',
      en: 'Plan for halal when you define the product, not as a patch before launch: one beauty brand with undeclared ingredients was pulled from every shelf two months after launch and spent nine months reformulating and certifying.',
      es: 'Piensa en el halal al definir el producto, no como parche antes del lanzamiento: una marca de belleza con ingredientes sin declarar fue retirada de todas las tiendas a los dos meses y tardó nueve meses en reformular y certificar.',
    },
  },
  {
    when: (p) => p.market === 'my' && p.mode === 'b2c',
    loc: '进入路径 · 跨境电商卖家（初创，年 GMV 100 万美元内）',
    title: { zh: '跨境电商卖家怎么进入', en: 'How a new cross-border seller should enter', es: 'Cómo entrar como vendedor transfronterizo nuevo' },
    text: {
      zh: '先用跨境店和平台官方仓测品 3–6 个月，跑出两三个稳定的款再做本地化；最大的坑是没验证就把大批货备到海外仓。',
      en: 'Test products through a cross-border store and the platform\'s own warehouse for 3–6 months and find two or three steady sellers before localising; the biggest trap is sending lots of stock to an overseas warehouse before that.',
      es: 'Prueba productos con una tienda transfronteriza y el almacén oficial de la plataforma durante 3–6 meses y encuentra dos o tres que se vendan bien antes de localizar; la gran trampa es mandar mucho stock a un almacén en el extranjero antes de eso.',
    },
  },
  {
    when: (p) => p.market === 'my',
    loc: '规律 · 借船出海优于单打独斗',
    title: { zh: '借船出海优于单打独斗', en: 'Go in with partners, not alone', es: 'Entrar con socios, no en solitario' },
    text: {
      zh: '借船出海比单打独斗好：当地的经销商、渠道和合作伙伴，是进入马来西亚主流商业网络的钥匙。',
      en: 'Go in with local partners rather than alone: distributors, channels and partners are the key into Malaysia\'s mainstream business networks.',
      es: 'Entra con socios locales en vez de en solitario: distribuidores, canales y socios son la llave de las redes comerciales de Malasia.',
    },
  },
  {
    when: (p) => p.market === 'vn',
    loc: '九条红线 · 商标先行',
    title: { zh: '商标先行', en: 'Trademark first', es: 'Primero la marca' },
    text: {
      zh: '商标先在越南注册：在本国注册的商标在越南不受保护，越南又是商标抢注的高发地，要“市场未动、商标先行”。',
      en: 'Register your trademark in Vietnam first: a registration at home does not protect it there, and squatting on foreign trademarks is common in Vietnam.',
      es: 'Registra primero tu marca en Vietnam: el registro en tu país no la protege allí, y la apropiación de marcas extranjeras es frecuente en Vietnam.',
    },
  },
];

export async function skillNote(profile, lang) {
  const pick = SKILL_NOTES.find((n) => n.when(profile));
  if (!pick) return null;
  const chunk = (await loadTeamKb()).find((c) => c.r === profile.market && c.loc === pick.loc);
  if (!chunk) return null;
  const source = SKILL_NAMES[chunk.f]?.[lang] || chunk.f;
  return { source, title: pick.title[lang] || pick.title.en, text: pick.text[lang] || pick.text.en };
}

// Province / state entries and national policies from js/data, as passages in this language.
async function siteDocs(market, lang) {
  const [regions, stats, { INDUSTRIES }] = await Promise.all([
    import(`./data/${market}-regions.js`), import(`./data/${market}-stats.js`), import('./data/industries.js'),
  ]);
  const pick = (v) => (v && typeof v === 'object' ? v[lang] || v.en || '' : v || '');
  const docs = [];
  for (const [id, r] of Object.entries(regions.REGIONS)) {
    const s = stats.STATS?.[id];
    const industries = (r.industries || []).map((k) => pick(INDUSTRIES[k])).filter(Boolean).join(lang === 'zh' ? '、' : ', ');
    const name = lang === 'zh' ? `${r.zh}（${r.name}）` : `${r.name} (${r.zh})`;
    const growth = s?.growth != null ? t('kbref.growth', { year: stats.STATS_META?.year || '', n: s.growth }) : '';
    docs.push({
      title: t('kbref.region', { name: lang === 'zh' ? r.zh : r.name }),
      text: [`${name}：${t('kbref.industries')} ${industries}。`, pick(r.note), growth].filter(Boolean).join(' '),
      extra: `${r.name} ${r.zh}`,
      url: '',
    });
  }
  // The checked entry rules for every product category, and the tariff notes for each origin.
  const rules = t(`plan.compliance.${market}`);
  if (rules && typeof rules === 'object') {
    for (const [cat, text] of Object.entries(rules)) {
      const name = t(`profile.cat.${cat}`);
      docs.push({ title: t('kbref.rules', { cat: name }), text: `${name}：${text}`, extra: cat, url: '', checked: true });
    }
  }
  for (const origin of ['us', 'eu', 'cn']) {
    const text = t(`plan.origin.${origin}_${market}`);
    if (typeof text === 'string' && !text.startsWith('plan.')) {
      docs.push({ title: t('kbref.tariff', { from: t(`ctx.${origin}`) }), text: `${t(`ctx.${origin}`)} → ${t(`ctx.${market}`)}：${text}`, extra: '', url: '', checked: true });
    }
  }
  for (const p of stats.NATIONAL_POLICIES || []) {
    docs.push({ title: t('kbref.policy', { date: p.date }), text: `${pick(p.title)}（${p.date}）：${pick(p.text)}`, extra: '', url: p.url || '', checked: true });
  }
  // Greater Bay Area (粤港澳大湾区): routes and transit times to this market, the public services
  // that help, and Bay Area companies already there (js/data/gba.js; every item has its source).
  const gba = await import('./data/gba.js').catch((err) => { console.warn('[marea] GBA data failed to load:', err); return { GBA_ROUTES: [], GBA_PROGRAMS: [], GBA_COMPANIES: [] }; });
  const bay = lang === 'zh' ? '粤港澳大湾区 大湾区' : 'Greater Bay Area 大湾区';
  const cities = 'Shenzhen 深圳 Guangzhou 广州 Hong Kong 香港 Dongguan 东莞 Foshan 佛山';
  const [colon, comma, stop] = lang === 'zh' ? ['：', '，', '。'] : [': ', ', ', '. '];
  for (const r of gba.GBA_ROUTES.filter((x) => x.market === market)) {
    docs.push({
      title: t('kbref.gbaRoute', { from: pick(r.from), to: pick(r.to) }),
      text: `${t(`gba.mode.${r.mode}`)}${colon}${pick(r.from)} → ${pick(r.to)}${comma}${pick(r.days)} ${pick(r.unit) || t('gba.days')}${stop}${pick(r.note)}`,
      extra: `${bay} ${cities} 物流 运输 时效 海运 shipping transit`, url: r.source?.url || '', checked: true,
    });
  }
  for (const g of gba.GBA_PROGRAMS.filter((x) => !x.markets?.length || x.markets.includes(market))) {
    docs.push({ title: t('kbref.gbaProgram', { name: pick(g.name) }), text: `${pick(g.name)} (${pick(g.where)})${colon}${pick(g.what)}`, extra: `${bay} ${cities} 出海 服务 政策 support`, url: g.url || '', checked: true });
  }
  for (const c of (gba.GBA_COMPANIES || []).filter((x) => x.market === market)) {
    docs.push({ title: t('kbref.gbaCompany', { name: pick(c.company) }), text: `${pick(c.company)}${colon}${pick(c.what)}${c.figure ? ` ${pick(c.figure.value)} ${pick(c.figure.label)}` : ''}`, extra: `${bay} ${cities} 案例 company`, url: c.source?.url || '', checked: true });
  }
  // Real companies that already entered this market, from public reports (js/data/peers.js).
  const { peerDocs } = await import('./peers.js');
  docs.push(...(await peerDocs(market, lang)));
  return docs;
}

const indexes = new Map();
function buildIndex(docs) {
  const rows = docs.map((d) => {
    const tf = new Map();
    for (const w of terms(`${d.plainTitle ? '' : d.title} ${d.text} ${d.extra || ''}`)) tf.set(w, (tf.get(w) || 0) + 1);
    let len = 0;
    for (const n of tf.values()) len += n;
    return { d, tf, len };
  });
  const df = new Map();
  for (const { tf } of rows) for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1);
  const avg = rows.reduce((a, r) => a + r.len, 0) / Math.max(1, rows.length);
  return { rows, df, avg, n: rows.length };
}

async function indexFor(market, lang) {
  const key = `${market}:${lang}`;
  if (!indexes.has(key)) {
    indexes.set(key, (async () => {
      const [team, site] = await Promise.all([loadTeamKb(), siteDocs(market, lang).catch(() => [])]);
      const teamDocs = team.filter((c) => c.r === market).map((c) => {
        // A spreadsheet row is "【file·tab】tab heading" then the row itself. The heading repeats on
        // every row of the tab, so only the row is searched and shown; the title names the tab.
        const sheet = c.t.startsWith('【');
        const body = sheet ? c.t.replace(/^【[^】]*】[^\n]*\n/, '') : c.t;
        return { title: `${c.f}${c.loc ? ` · ${c.loc}` : ''}`, text: body, url: '', plainTitle: sheet };
      });
      return buildIndex([...teamDocs, ...site]);
    })());
  }
  return indexes.get(key);
}

/* ───────── Search ───────── */

// A term found in more than a quarter of the passages ("越南", "市场") ranks but proves nothing.
const telling = (index, w) => (index.df.get(w) || 0) / index.n < 0.25;

function bm25(index, weights) {
  const { rows, df, avg, n } = index;
  const k1 = 1.2;
  const b = 0.75;
  return rows.map((row) => {
    let score = 0;
    let hits = 0;
    for (const [w, q] of weights) {
      const f = row.tf.get(w);
      if (!f) continue;
      const idf = Math.log(1 + (n - df.get(w) + 0.5) / (df.get(w) + 0.5));
      score += q * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * row.len) / avg)));
      if (q >= 0.8 && telling(index, w)) hits += 1;
    }
    return { row, score, hits };
  });
}

// The part of a long passage where the question's terms are densest, so the sentence that
// answers it is not cut off.
function clipText(text, weights) {
  const s = text.replace(/\s*\n\s*/g, ' / ').trim();
  if (s.length <= MAX_CHARS) return s;
  const lower = plain(s);
  const marks = [];
  for (const [w, q] of weights) {
    if (q < 0.8) continue;
    let i = lower.indexOf(w);
    while (i !== -1) { marks.push(i); i = lower.indexOf(w, i + 1); }
  }
  marks.sort((a, b) => a - b);
  let best = 0;
  let bestCount = 0;
  for (let i = 0, j = 0; i < marks.length; i += 1) {
    while (marks[i] - marks[j] > MAX_CHARS * 0.7) j += 1;
    if (i - j + 1 > bestCount) { bestCount = i - j + 1; best = marks[j]; }
  }
  const start = Math.max(0, Math.min(best - 40, s.length - MAX_CHARS));
  return `${start > 0 ? '…' : ''}${s.slice(start, start + MAX_CHARS)}${start + MAX_CHARS < s.length ? '…' : ''}`;
}

/**
 * → [{ n, title, text, url }] for this question (may be empty).
 * The question counts fully; the product name and category help only a little, so every answer
 * is not pulled towards the same passages.
 */
export async function findRefs({ message, context }) {
  const { market, lang, profile } = context;
  if (market !== 'vn' && market !== 'my') return [];
  const index = await indexFor(market, lang);
  const weights = new Map();
  const add = (text, q) => { for (const w of terms(text)) weights.set(w, Math.max(weights.get(w) || 0, q)); };
  add(message, 1);
  add(expand(message), 0.8);
  if (profile) {
    const cat = profile.category ? t(`profile.cat.${profile.category}`) : '';
    add(`${profile.name} ${cat} ${expand(`${profile.name} ${cat} ${profile.desc || ''}`)}`, 0.3);
  }
  if (!weights.size) return [];
  // At least two telling terms from the question must match (one, for a question that has only one).
  const asked = [...weights].filter(([w, q]) => q >= 0.8 && telling(index, w)).length;
  const need = Math.min(2, asked);
  const ranked = bm25(index, weights).filter((r) => r.score >= MIN_SCORE && r.hits >= need && need > 0).sort((a, b) => b.score - a.score);
  if (!ranked.length) return [];
  const top = ranked[0].score;
  const seen = new Set();
  const perTable = new Map();
  const refs = [];
  for (const { row, score } of ranked) {
    if (score < top * 0.4 || refs.length >= MAX_REFS) break;
    const text = clipText(row.d.text, weights);
    const table = row.d.title.replace(/ 第\d+行$/, '');
    if (seen.has(text) || (perTable.get(table) || 0) >= PER_TABLE) continue;
    seen.add(text);
    perTable.set(table, (perTable.get(table) || 0) + 1);
    refs.push({ n: refs.length + 1, title: row.d.title, text, url: row.d.url, checked: Boolean(row.d.checked) });
  }
  return refs;
}
