// The prompt for the plan's opening assessment ("the advisor's read"), written by the on-device model.
//
// Small models copy instructions back and invent figures unless they are shown what is wanted, so
// the request is one worked example (a made-up seller, with the answer in the page language)
// followed by this seller's facts in exactly the same layout. The judgement itself is worked out
// here, not left to the model: "Advisor notes" carry the scorecard's verdict on price, the biggest
// gap with its first tip (js/competitiveness.js, the plan's own tips), the next step, and one field
// note from the team's Skills (js/kb.js skillNote). The model's job is to say it well.
import { getState } from './store.js';
import { t } from './i18n.js';
import { assess } from './competitiveness.js';
import { profileVars, tariffNote } from './plantemplate.js';
import { skillNote } from './kb.js';
import { isGba } from './planstore.js';
import { checkFigures } from './localmodel.js';

const LANG_NAME = { en: 'English', zh: 'Simplified Chinese', es: 'Spanish' };
// Named in the answer's language, so the model does not drop an English word into Chinese text.
const LOCAL_LANG = {
  vn: { zh: '越南语', en: 'Vietnamese', es: 'vietnamita' },
  my: { zh: '马来文或英文', en: 'Malay or English', es: 'malayo o inglés' },
};
const VS_LOCAL = { premium: 'higher than', par: 'about the same as', value: 'lower than' };
// The scorecard's price verdict, in the answer's language.
const PRICE_VERDICT = {
  low: { zh: '价格是短板', en: 'price is a weak point', es: 'el precio es un punto débil' },
  mid: { zh: '价格大致有竞争力', en: 'price is roughly competitive', es: 'el precio es más o menos competitivo' },
  high: { zh: '价格是优势', en: 'price is an advantage', es: 'el precio es una ventaja' },
};
const NOTE_HEAD = {
  zh: { price: '第 1 段，价格', gap: '第 2 段，最大短板', next: '第 3 段，接下来 {months} 个月', skill: '第 3 段也要用上这条实战经验（{source}）' },
  en: { price: 'Paragraph 1, price', gap: 'Paragraph 2, biggest gap', next: 'Paragraph 3, the next {months} months', skill: 'Also use this field note in paragraph 3 ({source})' },
  es: { price: 'Párrafo 1, precio', gap: 'Párrafo 2, mayor carencia', next: 'Párrafo 3, los próximos {months} meses', skill: 'Usa también esta nota de campo en el párrafo 3 ({source})' },
};

const SYSTEM = (lang) => [
  "You are Marea's export ADVISOR. You write the short assessment that opens one seller's export plan. You are not the seller.",
  'Write exactly three short paragraphs and nothing else. Base them on the Advisor notes: (1) where they stand, with what their price means; (2) their single biggest gap and why it matters; (3) what to do over the coming months, including the field note.',
  'Say the notes in your own words and fit them to this product. Never copy a line of the fact sheet, and never reuse anything from the example seller (its product, places, prices or partners).',
  'Talk to the seller as "you" (in Chinese 你, never 你们). Never write as the seller and never use "I" or "we" for them, even when their notes say who they are. Their notes are background for you, not words to repeat.',
  'Plain prose: no headings, no labels, no lists, no scores. At most 130 words. Use only the facts given: no other numbers, prices, platforms, places or partners. Never claim a certificate, licence or test is required unless the entry rules say so.',
  `Write in ${LANG_NAME[lang] || 'English'}.`,
].join('\n');

const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));

const factSheet = (f, lang) => {
  const head = NOTE_HEAD[lang] || NOTE_HEAD.en;
  return [
    'Seller facts:',
    `- Product: ${f.product}`,
    `- Route: from ${f.from} to ${f.to}, ${f.mode}`,
    ...(f.shipping ? [`- Shipping: ${f.shipping}`] : []),
    `- Local language: ${typeof f.language === 'string' ? f.language : f.language[lang] || f.language.en}`,
    `- Experience: ${f.experience}; wants a first order within ${f.months} months`,
    `- Price: ${f.price}`,
    `- Certificates held: ${f.certs}`,
    `- Entry rules (checked): ${f.rules}`,
    `- Tariffs: ${f.tariffs}`,
    `- Seller's own notes (background only, do not repeat or speak as them): "${f.notes}"`,
    '',
    'Advisor notes:',
    `- ${head.price}: ${pickLang(f.priceNote, lang)}`,
    `- ${head.gap}: ${pickLang(f.gapNote, lang)}`,
    `- ${fill(head.next, { months: f.months })}: ${pickLang(f.nextNote, lang)}`,
    ...(f.skill ? [`- ${fill(head.skill, { source: pickLang(f.skill.source, lang) })}: ${pickLang(f.skill.text, lang)}`] : []),
    '',
    'Write the opening assessment.',
  ].join('\n');
};
function pickLang(v, lang) { return typeof v === 'string' ? v : v[lang] || v.en; }

// Made-up sellers for the worked example, one per sales model: a small model copies the example's
// channels, so a To B plan must not be shown a Shopee example. Rules and tariffs are the site's checked texts.
const EXAMPLE_B2C = {
  product: 'Organic herbal tea — Food & beverage',
  from: 'Europe', to: 'Malaysia', mode: 'selling to consumers (To C)',
  language: LOCAL_LANG.my,
  experience: 'Exporting to other countries', months: 6,
  price: '12 EUR/box (FOB); they say this is higher than comparable local products',
  certs: 'Organic',
  rules: 'Imported food is checked under the Food Act 1983; labels must be in Malay or English. Halal certification is not mandatory but many buyers look for it.',
  tariffs: 'No free-trade agreement between the EU and Malaysia yet; standard duties apply.',
  notes: "I'm the founder. We want to keep stock low at first.",
  priceNote: {
    zh: '价格是短板。建议：推出一款入门款，价格贴近当地同类，先打开局面，再用主力款赚利润。',
    en: 'price is a weak point. Tip: launch an entry product priced close to local rivals to open the door, and earn your margin on the main line.',
    es: 'el precio es un punto débil. Consejo: lanza un producto de entrada a precio cercano al local para abrir camino y gana el margen con la línea principal.',
  },
  gapNote: {
    zh: '渠道与经验。第一次进这个市场，先选一个渠道做透，再加别的。',
    en: 'Channels and experience. New to this market: get one channel working before adding more.',
    es: 'Canales y experiencia. Nuevo en este mercado: haz funcionar un canal antes de sumar otros.',
  },
  nextNote: {
    zh: '品牌与口碑：用样品和小包装试用积累第一批评价。',
    en: 'Brand and reviews: collect your first reviews with samples and small trial packs.',
    es: 'Marca y reseñas: consigue las primeras reseñas con muestras y envases de prueba.',
  },
  skill: {
    source: { zh: 'Skill · 马来西亚出海案例', en: 'Skill · Malaysia market-entry cases', es: 'Skill · Casos de entrada en Malasia' },
    text: {
      zh: '先用跨境店和平台官方仓测品 3–6 个月，跑出两三个稳定的款再做本地化；最大的坑是没验证就把大批货备到海外仓。',
      en: 'Test products through a cross-border store and the platform\'s own warehouse for 3–6 months and find two or three steady sellers before localising; the biggest trap is sending lots of stock to an overseas warehouse before that.',
      es: 'Prueba productos con una tienda transfronteriza y el almacén oficial de la plataforma durante 3–6 meses y encuentra dos o tres que se vendan bien antes de localizar; la gran trampa es mandar mucho stock a un almacén en el extranjero antes de eso.',
    },
  },
};

const EXAMPLE_B2B = {
  product: 'Industrial water pumps — Machinery & industrial',
  from: 'United States', to: 'Vietnam', mode: 'selling to businesses (To B)',
  language: LOCAL_LANG.vn,
  experience: 'Exporting to other countries', months: 12,
  price: '1450 USD/unit (EXW); they say this is higher than comparable local products',
  certs: 'ISO 9001',
  rules: 'Confirm the HS code and whether specialised inspection applies. Used machinery is subject to an age limit on import, generally no more than 10 years.',
  tariffs: 'There is no free-trade preference you can rely on between the US and Vietnam. Cost at the most-favoured-nation rate for now.',
  notes: 'I am the sales director. We sell through distributors in other countries.',
  priceNote: {
    zh: '价格是短板。建议：把卖点换算成钱：耐用多少年、省多少维护费、交期快几天，用总拥有成本说话，而不只是比单价。',
    en: 'price is a weak point. Tip: turn your selling points into money (years of service, lower upkeep, faster delivery) and argue total cost of ownership, not unit price.',
    es: 'el precio es un punto débil. Consejo: convierte tus ventajas en dinero (años de vida, menos mantenimiento, entregas más rápidas) y habla de coste total, no de precio unitario.',
  },
  gapNote: {
    zh: '交付与售后。把交期和售后讲清楚并写进合同，买家最怕“卖完就找不到人”。',
    en: 'Delivery and after-sales. Put lead times and after-sales in the contract; buyers fear nobody will answer once the sale is made.',
    es: 'Entrega y posventa. Pon plazos y posventa en el contrato; los compradores temen que nadie responda tras la venta.',
  },
  nextNote: {
    zh: '本地化：准备一套越南语的产品介绍和报价单，请当地人校对。',
    en: 'Localisation: prepare a product sheet and quotation in Vietnamese, checked by a local.',
    es: 'Localización: prepara la ficha y la oferta en vietnamita, revisadas por alguien local.',
  },
  skill: {
    source: { zh: 'Skill · 越南合规与失败案例', en: 'Skill · Vietnam compliance and failure cases', es: 'Skill · Cumplimiento y fracasos en Vietnam' },
    text: {
      zh: '商标先在越南注册：在本国注册的商标在越南不受保护，越南又是商标抢注的高发地，要“市场未动、商标先行”。',
      en: 'Register your trademark in Vietnam first: a registration at home does not protect it there, and squatting on foreign trademarks is common in Vietnam.',
      es: 'Registra primero tu marca en Vietnam: el registro en tu país no la protege allí, y la apropiación de marcas extranjeras es frecuente en Vietnam.',
    },
  },
};

const EXAMPLE_B2B_ANSWER = {
  zh: [
    '你要靠品质取胜，而不是价格：每台 1450 美元（出厂价）比当地同类贵，所以别只报单价，要把耐用年限、维护费和交期算成钱，让买家看到总成本更低。',
    '最大的短板是交付与售后。采购方最怕出了问题找不到人，你要把交期和售后服务写进合同，打消这个顾虑。',
    '接下来 12 个月，先准备越南语的产品介绍和报价单，请当地人校对；同时尽早在越南注册商标，在本国注册的商标在那里不受保护。',
  ],
  en: [
    'You win on quality, not price: at 1,450 USD a unit (EXW) you sit above comparable local products, so don\'t lead with the unit price. Put years of service, upkeep and delivery time into money and show buyers the lower total cost.',
    'Your biggest gap is delivery and after-sales. Buyers fear being left alone when something goes wrong, so write lead times and after-sales service into the contract.',
    'Over the next 12 months, prepare a product sheet and quotation in Vietnamese and have a local check them. Register your trademark in Vietnam early too: a registration at home does not protect it there.',
  ],
  es: [
    'Ganas por calidad, no por precio: a 1.450 USD la unidad (EXW) estás por encima de los productos locales, así que no empieces por el precio unitario. Traduce años de vida, mantenimiento y plazos a dinero y muestra un coste total menor.',
    'Tu mayor carencia es la entrega y la posventa. A los compradores les preocupa quedarse solos cuando algo falla, así que pon plazos y servicio posventa en el contrato.',
    'En los próximos 12 meses, prepara la ficha y la oferta en vietnamita y que las revise alguien local. Registra pronto tu marca en Vietnam: el registro en tu país no la protege allí.',
  ],
};

const EXAMPLE_ANSWER = {
  zh: [
    '价格是你要先想清楚的地方：每盒 12 欧元（FOB）比马来西亚同类产品贵。可以先推一款价格贴近当地的入门款打开局面，再用主力款赚利润。',
    '最大的短板是渠道。你第一次进马来西亚，没有合作方也没有评价，先选一个渠道做透，再考虑加别的。',
    '接下来 6 个月，用样品和小包装试用攒下第一批评价；先用跨境店和平台官方仓测品，跑出两三个稳定的款，再考虑在当地备货。',
  ],
  en: [
    'Price is the thing to get right: at 12 EUR a box (FOB) you sit above comparable Malaysian products. Open with an entry product priced near local rivals, and let your main line carry the margin.',
    'Your biggest gap is channels. You are new to Malaysia with no partners or ratings yet, so get one channel working well before you add another.',
    'Over the next 6 months, build your first reviews with samples and small trial packs. Test through a cross-border store and the platform\'s warehouse until two or three products sell steadily, then think about local stock.',
  ],
  es: [
    'Lo primero es el precio: a 12 EUR la caja (FOB) estás por encima de los productos malasios. Abre camino con un producto de entrada a precio local y deja que la línea principal dé el margen.',
    'Tu mayor carencia son los canales. Es tu primera vez en Malasia, sin socios ni valoraciones, así que haz funcionar un canal antes de sumar otro.',
    'En los próximos 6 meses, consigue las primeras reseñas con muestras y envases de prueba. Prueba con una tienda transfronteriza y el almacén de la plataforma hasta que dos o tres productos se vendan bien, y luego piensa en stock local.',
  ],
};

// The plan's tips for one scorecard dimension (the halal tips when that is what is missing).
function tipsOf(dim, vars) {
  const tips = t(`plan.score.tips.${dim.key}`);
  const list = dim.key === 'compliance' && dim.facts?.halalMissing ? tips.halal : tips[dim.level];
  return (Array.isArray(list) ? list : []).map((s) => fill(s, vars));
}

async function sellerFacts(profile, lang) {
  const { dims, priorities } = assess(profile);
  const vars = profileVars(profile);
  const cat = t(`profile.cat.${profile.category}`);
  const unit = profile.priceUnit ? `/${profile.priceUnit}` : '';
  const basis = profile.priceBasis === 'retail' ? 'local retail price' : profile.priceBasis.toUpperCase();
  const vs = `they say this is ${VS_LOCAL[profile.price]} comparable local products`;
  const price = dims.find((d) => d.key === 'price');
  const priceTip = price.facts.fta && price.level !== 'high' ? t('plan.score.tips.price.fta') : tipsOf(price, vars)[0];
  const sep = lang === 'zh' ? '。建议：' : lang === 'es' ? '. Consejo: ' : '. Tip: ';
  // The biggest gap other than price (price has paragraph 1), and the next one after it.
  const gaps = priorities.filter((d) => d.key !== 'price');
  const [gap, next] = [gaps[0], gaps[1] || gaps[0]];
  const dimName = (d) => t(`plan.score.dims.${d.key}`);
  const nextTip = next === gap ? tipsOf(gap, vars)[1] : tipsOf(next, vars)[0];
  const city = isGba(profile) ? t(`profile.cityOpt.${profile.city}`) : '';
  return {
    product: `${profile.name} — ${cat}${profile.desc ? ` (${profile.desc.slice(0, 160)})` : ''}`,
    from: city ? `${city} (Guangdong–Hong Kong–Macao Greater Bay Area), ${t(`ctx.${profile.origin}`)}` : t(`ctx.${profile.origin}`),
    to: t(`ctx.${profile.market}`),
    language: LOCAL_LANG[profile.market][lang] || LOCAL_LANG[profile.market].en,
    mode: profile.mode === 'b2b' ? 'selling to businesses (To B)' : 'selling to consumers (To C)',
    experience: t(`profile.exp.${profile.experience}`).title, months: profile.months,
    price: profile.priceAmount ? `${profile.priceAmount} ${profile.priceCurrency}${unit} (${basis}); ${vs}` : `not given; ${vs}`,
    certs: profile.certs.map((c) => t(`profile.cert.${c}`)).join(', ') || 'none',
    rules: t(`plan.compliance.${profile.market}.${profile.category}`),
    tariffs: tariffNote(profile),
    notes: profile.extra ? profile.extra.replace(/\s+/g, ' ').slice(0, 300) : 'none',
    shipping: city ? await gbaShipping(profile).catch(() => '') : '',
    priceNote: `${PRICE_VERDICT[price.level][lang] || PRICE_VERDICT[price.level].en}${priceTip ? `${sep}${priceTip}` : ''}`,
    gapNote: `${dimName(gap)}${lang === 'zh' ? '。' : '. '}${tipsOf(gap, vars)[0] || ''}`,
    nextNote: `${dimName(next)}${lang === 'zh' ? '：' : ': '}${nextTip || ''}`,
    nextTip: nextTip || '',
    skill: await skillNote(profile, lang).catch(() => null),
  };
}

const CITY_ZH = {
  shenzhen: '深圳', guangzhou: '广州', dongguan: '东莞', foshan: '佛山', huizhou: '惠州', zhongshan: '中山',
  zhuhai: '珠海', jiangmen: '江门', zhaoqing: '肇庆', hongkong: '香港', macao: '澳门',
};
// A Greater Bay Area seller: a sea route from their own city's port when js/data/gba.js has one
// (its `from` names the city), else the first sea route listed for this market, named by its port.
async function gbaShipping(profile) {
  const { GBA_ROUTES } = await import('./data/gba.js');
  const lang = getState().lang;
  const pick = (o) => (o && typeof o === 'object' ? o[lang] || o.en || o.zh : o || '');
  const cityZh = CITY_ZH[profile.city] || '';
  const sea = GBA_ROUTES.filter((r) => r.market === profile.market && r.mode === 'sea');
  const own = cityZh && sea.find((r) => (r.from?.zh || '').includes(cityZh));
  const route = own || sea[0];
  if (!route) return '';
  const where = own ? 'from their city' : 'nearest listed Bay Area sea route';
  return `${where}: by sea, ${pick(route.from)} → ${pick(route.to)}, about ${pick(route.days)} ${pick(route.unit) || t('gba.days')}`;
}

// → { system, shots, message, skill } for localChat (skill: the field note used, to cite under the text).
export async function takeMessages(profile) {
  const lang = getState().lang;
  const b2b = profile.mode === 'b2b';
  const answers = b2b ? EXAMPLE_B2B_ANSWER : EXAMPLE_ANSWER;
  const facts = await sellerFacts(profile, lang);
  return {
    system: SYSTEM(lang),
    shots: [
      { role: 'user', content: factSheet(b2b ? EXAMPLE_B2B : EXAMPLE_B2C, lang) },
      { role: 'assistant', content: (answers[lang] || answers.en).join('\n\n') },
    ],
    message: factSheet(facts, lang),
    skill: facts.skill,
    closing: { months: profile.months, next: facts.nextTip, skill: facts.skill?.text || '' },
  };
}

// Small models sometimes write one long paragraph, or stop after two, which drops the next steps
// and the field note. One paragraph is split at sentence ends; a missing third is written from the
// same notes, word for word, so nothing in it is made up. A note the model already used (a run of
// its words found in the text) is not repeated.
export function completeTake(paras, closing) {
  const lang = getState().lang;
  let out = paras;
  if (out.length === 1) {
    const parts = sentences(out[0], lang).map((x) => x.trim()).filter(Boolean);
    const join = (list) => list.join(lang === 'zh' ? '' : ' ');
    if (parts.length >= 3) {
      const size = Math.ceil(parts.length / 3);
      out = [join(parts.slice(0, size)), join(parts.slice(size, 2 * size)), join(parts.slice(2 * size))].filter(Boolean);
    } else if (parts.length === 2) out = parts;
  }
  if (out.length > 2 || !out.length || !closing) return out;
  const said = out.join('').replace(/\s+/g, '').toLowerCase();
  const width = lang === 'zh' ? 8 : 18;
  const used = (text) => {
    const flat = String(text || '').replace(/\s+/g, '').toLowerCase();
    for (let i = 0; i + width <= flat.length; i += 1) if (said.includes(flat.slice(i, i + width))) return true;
    return false;
  };
  const parts = [closing.next, closing.skill].filter((x) => x && !used(x));
  if (!parts.length) return out;
  const lead = { zh: `接下来 ${closing.months} 个月：`, en: `Over the next ${closing.months} months: `, es: `En los próximos ${closing.months} meses: ` }[lang] || '';
  return [...out, `${lead}${parts.join(lang === 'zh' ? '' : ' ')}`];
}

/* ───────── After writing: drop what a small model gets wrong ─────────
   Sentences that speak as the seller ("作为 AMD 总裁，我来了"), that copy a long stretch of the
   seller's notes, or that copy a fact-sheet label. Returns the paragraphs that are left. */
const AS_SELLER = {
  zh: /作为[^，。,]{0,24}[，,]?\s*我|我是|我们是|我们公司|本公司|我来了|我司/,
  en: /\b(I am|I'm|I've|we are|we're|our company|my company|As (the|a|an) [^,.]{1,40}, I)\b/i,
  es: /\b(soy|somos|nuestra empresa|mi empresa|Como [^,.]{1,40}, (yo|me))\b/i,
};
const LABELS = /Seller facts|Advisor notes|field note|nota de campo|实战经验|Local language|Entry rules \(checked\)|Weakest areas|Seller's own notes|Certificates held|Paragraph \d|Párrafo \d|第 ?\d ?段|背景信息|事实清单/i;

function sentences(text, lang) {
  // A dot between digits ("1.450", "3.5") is part of a number, not the end of a sentence.
  return lang === 'zh' ? text.match(/[^。！？!?]+[。！？!?]?/g) || [] : text.match(/(?:[^.!?]|\.(?=\d))+[.!?]*\s*/g) || [];
}

// given: this seller's fact sheet. A sentence with a figure that is not in it (a price copied from
// the worked example, an invented share or count) is dropped.
export function cleanTake(paras, profile, given = '') {
  const lang = getState().lang;
  const asSeller = AS_SELLER[lang] || AS_SELLER.en;
  // In Spanish a dot groups thousands ("18.000 EUR"): read it as 18000, as the fact sheet has it.
  const grouped = (x) => (lang === 'es' ? x.replace(/(\d)\.(?=\d{3}\b)/g, '$1') : x);
  const notes = (profile.extra || '').replace(/\s+/g, '');
  // A run of 10 characters from the notes (spaces ignored) means the sentence is copying them.
  const copies = (s) => {
    const flat = s.replace(/\s+/g, '');
    for (let i = 0; i + 10 <= notes.length; i += 2) if (flat.includes(notes.slice(i, i + 10))) return true;
    return false;
  };
  return paras
    .map((p) => sentences(p.replace(/\s*[(（]Skill ·[^)）]*[)）]/g, ''), lang).filter((s) => !asSeller.test(s) && !LABELS.test(s) && !copies(s)
      && !(given && checkFigures(grouped(s), grouped(given)).length)).join('').trim())
    .filter((p) => p.length > (lang === 'zh' ? 8 : 20));
}

