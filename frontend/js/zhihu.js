// 知乎上的真实经验 / Real experience on Zhihu: discussions by people who sold into the same
// market, for this seller's category and sales model. Live from Zhihu's open platform through the
// backend (js/zhihuapi.js) when it is configured; otherwise curated picks (js/data/zhihu-picks.js).
// Every card links back to Zhihu; only the title, a short excerpt and the author line are shown.
import { getState } from './store.js';
import { t } from './i18n.js';
import { el } from './ui.js';
import { icons } from './icons.js';
import { zhihuLive, zhihuSearch, zhihuSearchUrl, onZhihuChange } from './zhihuapi.js';
import { config } from './config.js';
import { isGba } from './planstore.js';

const tz = (key, vars) => t(`zhihu.${key}`, vars);
const MARKET_ZH = { vn: '越南', my: '马来西亚' };
// Zhihu is searched in Chinese whatever the page language.
const CAT_ZH = {
  food: '食品', beauty: '美妆', electronics: '电子 家电', machinery: '机械设备', apparel: '服装',
  home: '家居', medical: '医疗器械', auto: '汽配', baby: '母婴', other: '',
};
const GBA_ZH = {
  shenzhen: '深圳', guangzhou: '广州', dongguan: '东莞', foshan: '佛山', huizhou: '惠州', zhongshan: '中山',
  zhuhai: '珠海', jiangmen: '江门', zhaoqing: '肇庆', hongkong: '香港', macao: '澳门',
};
const MODE_ZH = { b2b: '经销商 外贸', b2c: '跨境电商 Shopee' };
const hasHan = (s) => /[一-鿿]/.test(s || '');

// Two searches: this product (when its name is Chinese) and this category; merged, best first.
export function zhihuQueries(profile) {
  const market = MARKET_ZH[profile.market] || '';
  const cat = CAT_ZH[profile.category] || '';
  const product = hasHan(profile.name) ? profile.name.slice(0, 16) : cat;
  const queries = [
    `${market} ${product} ${MODE_ZH[profile.mode] || ''}`.replace(/\s+/g, ' ').trim(),
    `${market} 出海 ${cat} 经验`.replace(/\s+/g, ' ').trim(),
  ];
  // A seller in the Greater Bay Area also gets what people there say about this route.
  if (isGba(profile)) queries.push(`${GBA_ZH[profile.city]} ${market} 出海 ${cat}`.replace(/\s+/g, ' ').trim());
  return queries;
}

async function livePicks(profile) {
  const lists = await Promise.all(zhihuQueries(profile).map((q) => zhihuSearch(q, 6)));
  const here = MARKET_ZH[profile.market];
  const other = MARKET_ZH[profile.market === 'vn' ? 'my' : 'vn'];
  const seen = new Set();
  const out = [];
  for (const item of lists.flat().sort((a, b) => (b.votes || 0) - (a.votes || 0))) {
    const key = item.url.split('?')[0];
    const text = `${item.title} ${item.excerpt}`;
    if (seen.has(key) || (text.includes(other) && !text.includes(here))) continue;   // about the other market
    seen.add(key);
    out.push(item);
  }
  return out.slice(0, 6);
}

async function offlinePicks(profile) {
  const { ZHIHU_PICKS } = await import('./data/zhihu-picks.js');
  const lang = getState().lang;
  const pick = (o) => o?.[lang] || o?.zh || '';
  // This market only; then the same model, the same category, and real discussions before topic pages.
  const score = (p) => (p.mode === profile.mode ? 3 : p.mode === 'any' ? 1.5 : 0)
    + (p.categories.includes(profile.category) ? 3 : p.categories.length ? 0 : 0.5)
    + (p.kind === 'topic' ? -1 : 0) + (p.markets.length === 1 ? 0.3 : 0);
  return ZHIHU_PICKS.filter((p) => p.markets.includes(profile.market))
    .map((p, i) => ({ p, i, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, 6)
    .map(({ p }) => ({ ...p, author: pick(p.byline), excerpt: pick(p.summary) }));
}

function card(item) {
  const a = el('a', 'zh-card');
  a.href = item.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  const top = el('div', 'zh-card__top');
  const kind = tz(`kind.${item.type || item.kind}`);
  top.append(el('span', 'zh-card__kind', kind.startsWith('zhihu.') ? tz('kind.other') : kind), el('span', 'zh-card__date', item.date || ''));
  const meta = el('p', 'zh-card__meta');
  meta.append(el('strong', '', item.author || tz('anon')));
  if (item.badge) meta.append(el('span', 'zh-card__badge', item.badge));
  if (item.votes) meta.append(el('span', 'zh-card__votes', tz('votes', { n: item.votes.toLocaleString() })));
  const go = el('span', 'zh-card__go');
  go.append(el('span', '', tz('open')));
  const arrow = el('span', 'zh-card__arrow');
  arrow.innerHTML = icons.arrowRight;
  go.append(arrow);
  a.append(top, el('h3', 'zh-card__title', item.title), el('p', 'zh-card__excerpt', item.excerpt || ''), meta, go);
  return a;
}

// The section, returned at once and hidden; it fills in and shows itself when results arrive.
export function renderZhihuSection(profile, { id = 'zhihu', toc = 'plan.toc.zhihu' } = {}) {
  const section = el('section', 'zh-band');
  section.id = id;
  section.dataset.toc = toc;
  section.hidden = true;
  let run = 0;
  const fill = () => (async () => {
    const mine = ++run;
    const live = await zhihuLive();
    let items = live ? await livePicks(profile) : [];
    const fromLive = items.length > 0;
    if (!fromLive) items = await offlinePicks(profile);
    if (mine !== run || !items.length) return;

    const head = el('header', 'zh-band__head');
    const titles = el('div');
    const eyebrow = el('p', 'zh-band__eyebrow');
    eyebrow.append(el('span', 'zh-logo', '知乎'), el('span', '', tz('eyebrow')));
    titles.append(eyebrow, el('h2', '', tz('title', { market: t(`ctx.${profile.market}`) })), el('p', 'zh-band__lead', tz(fromLive ? 'leadLive' : 'leadOffline')));
    const more = el('a', 'zh-band__more');
    more.href = zhihuSearchUrl(zhihuQueries(profile)[0]);
    more.target = '_blank';
    more.rel = 'noopener noreferrer';
    more.textContent = tz('more');
    head.append(titles, more);

    const grid = el('div', 'zh-band__grid');
    grid.append(...items.map(card));
    const foot = el('div', 'zh-band__foot');
    // Offline picks while a backend runs: the visitor can switch to live search with their own token.
    if (!fromLive && !live && !config.mock) {
      const use = el('button', 'link zh-band__token', tz('useToken'));
      use.type = 'button';
      use.addEventListener('click', async () => {
        const { openModelSettings, ZHIDA } = await import('./llmkeys.js');
        openModelSettings(ZHIDA);
      });
      foot.append(use);
    }
    section.replaceChildren(head, grid, ...(foot.childElementCount ? [foot] : []));
    section.hidden = false;
  })().catch((err) => console.warn('[marea] Zhihu section failed:', err));
  fill();
  // A token saved or removed in the model dialog: search again (or go back to the offline picks).
  const stop = onZhihuChange(() => { if (section.isConnected) fill(); else stop(); });
  return section;
}

// Passages for the advisor's on-device answers: what Zhihu says about this question (live only).
export async function zhihuRefs(message, context, start = 1) {
  if (!(await zhihuLive())) return [];
  const market = MARKET_ZH[context.market] || '';
  const items = await zhihuSearch(`${market} ${message}`.slice(0, 100), 3);
  return items.slice(0, 2).map((item, i) => ({
    n: start + i, title: `知乎 · ${item.title}`, text: `${item.title}：${item.excerpt}`, url: item.url, checked: false,
  }));
}
