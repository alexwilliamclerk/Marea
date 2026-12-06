// 从大湾区出发 / From the Greater Bay Area (粤港澳大湾区): for sellers in one of its 9 + 2 cities, the
// plan adds how goods get from there to Vietnam or Malaysia (sea, road, rail, air, with typical
// transit times), the public services in the Bay Area that help with going overseas, Bay Area
// companies that already sell in this market (同路人) and a Zhihu search for this route.
// The home page shows a short version for everyone (mountHomeGba). Facts: js/data/gba.js, each
// with its source; checked on GBA_META.checkedOn.
import { getState, subscribe } from './store.js';
import { t } from './i18n.js';
import { el } from './ui.js';
import { icons } from './icons.js';
import { isGba } from './planstore.js';
import { zhihuSearchUrl } from './zhihuapi.js';

const tg = (key, vars) => t(`gba.${key}`, vars);
const pick = (o) => (o && typeof o === 'object' ? o[getState().lang] || o.zh || o.en || '' : o || '');
const CITY_ZH = {
  shenzhen: '深圳', guangzhou: '广州', dongguan: '东莞', foshan: '佛山', huizhou: '惠州', zhongshan: '中山',
  zhuhai: '珠海', jiangmen: '江门', zhaoqing: '肇庆', hongkong: '香港', macao: '澳门',
};
const MARKET_ZH = { vn: '越南', my: '马来西亚' };
const MODES = ['sea', 'truck', 'rail', 'air'];

let DATA = null;
export const loadGba = () => (DATA ||= import('./data/gba.js'));

const cityName = (city) => t(`profile.cityOpt.${city}`);
const forCity = (item, city) => !item.cities?.length || item.cities.includes(city);
const forMarket = (item, market) => !item.markets?.length || item.markets.includes(market);

function sourceLink(src, cls = 'gba-src') {
  if (!src?.url) return null;
  const a = el('a', cls);
  a.href = src.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = [pick(src.publisher), src.date].filter(Boolean).join(' · ');
  return a;
}

function routeCard(route) {
  const card = el('article', `gba-route gba-route--${route.mode}`);
  const top = el('div', 'gba-route__top');
  const icon = el('span', 'gba-route__icon');
  icon.innerHTML = icons[`gba_${route.mode}`] || '';
  top.append(icon, el('span', 'gba-route__mode', tg(`mode.${route.mode}`)));
  const path = el('p', 'gba-route__path');
  path.append(el('span', '', pick(route.from)), el('span', 'gba-route__to', '→'), el('span', '', pick(route.to)));
  const days = el('p', 'gba-route__days');
  days.append(el('strong', '', pick(route.days)), el('span', '', pick(route.unit) || tg('days')));
  card.append(top, days, path);
  if (route.note) card.append(el('p', 'gba-route__note', pick(route.note)));
  const src = sourceLink(route.source);
  if (src) card.append(src);
  return card;
}

function programRow(prog) {
  const li = el('li', 'gba-prog');
  const head = el('div', 'gba-prog__head');
  const name = el('a', 'gba-prog__name');
  name.href = prog.url;
  name.target = '_blank';
  name.rel = 'noopener noreferrer';
  name.append(el('span', '', pick(prog.name)));
  const arrow = el('span', 'gba-prog__arrow');
  arrow.innerHTML = icons.arrowRight;
  name.append(arrow);
  head.append(name, el('span', 'gba-prog__where', pick(prog.where)));
  li.append(head, el('p', 'gba-prog__what', pick(prog.what)));
  li.append(...[sourceLink(prog.source), sourceLink(prog.source2)].filter(Boolean));
  return li;
}

function figureTile(fig) {
  const tile = el('div', 'gba-fig');
  tile.append(el('strong', '', pick(fig.value)), el('span', '', pick(fig.label)));
  const src = sourceLink(fig.source);
  if (src) tile.append(src);
  return tile;
}

// A Bay Area company in this market: what it did and one checked figure, with the source.
function companyRow(c) {
  const li = el('li', 'gba-co');
  const head = el('div', 'gba-co__head');
  head.append(el('strong', '', pick(c.company)), el('span', 'gba-co__where', `${cityName(c.city)} → ${t(`ctx.${c.market}`)}`));
  li.append(head, el('p', 'gba-co__what', pick(c.what)));
  if (c.figure) {
    const fig = el('p', 'gba-co__fig');
    fig.append(el('strong', '', pick(c.figure.value)), el('span', '', pick(c.figure.label)));
    li.append(fig);
    const figSrc = c.figure.source && sourceLink(c.figure.source);
    if (figSrc) li.append(figSrc);
  }
  // A second source for a later development (e.g. a 2026 update to a 2025 report).
  li.append(...[c.source, c.source2, c.source3].map((x) => sourceLink(x)).filter(Boolean));
  return li;
}

// Bay Area companies among the peer stories (js/data/peers.js `hq`), this market first.
async function bayPeers(market) {
  const { loadPeers } = await import('./peers.js');
  const { PEERS } = await loadPeers();
  return PEERS.filter((p) => p.hq?.city).sort((a, b) => (b.market === market) - (a.market === market));
}

function peerChips(peers) {
  const box = el('div', 'gba-peers');
  box.append(el('p', 'gba-peers__label', tg('peersLabel')));
  const list = el('div', 'gba-peers__list');
  for (const p of peers) {
    const a = el('a', 'gba-peer');
    a.href = `peers.html?gba=1#peer-${p.id}`;
    a.append(el('strong', '', p.company), el('span', '', `${cityName(p.hq.city)} → ${t(`ctx.${p.market}`)}`));
    list.append(a);
  }
  box.append(list);
  return box;
}

function zhihuLink(query) {
  const a = el('a', 'gba-zhihu');
  a.href = zhihuSearchUrl(query);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.append(el('span', 'zh-logo', '知乎'), el('span', '', tg('zhihu', { q: query })));
  return a;
}

function head({ title, lead }) {
  const header = el('header', 'gba-band__head');
  const eyebrow = el('p', 'gba-band__eyebrow');
  eyebrow.append(el('span', 'gba-mark', 'GBA'), el('span', '', tg('eyebrow')));
  header.append(eyebrow, el('h2', '', title), el('p', 'gba-band__lead', lead));
  return header;
}

// Plan page: the whole section, for a seller who said which Bay Area city they ship from.
export function renderGbaSection(profile) {
  if (!isGba(profile)) return null;
  const section = el('section', 'gba-band');
  section.id = 'gba';
  section.dataset.toc = 'plan.toc.gba';
  section.hidden = true;
  const { city, market } = profile;
  (async () => {
    const { GBA_META, GBA_HUBS, GBA_ROUTES, GBA_PROGRAMS, GBA_FIGURES, GBA_COMPANIES = [] } = await loadGba();
    const routes = GBA_ROUTES.filter((r) => r.market === market && forCity(r, city))
      .sort((a, b) => MODES.indexOf(a.mode) - MODES.indexOf(b.mode));
    const programs = GBA_PROGRAMS.filter((p) => forCity(p, city) && forMarket(p, market));
    const figures = GBA_FIGURES.filter((f) => forMarket(f, market) && forCity(f, city)).slice(0, 3);
    const peers = await bayPeers(market).catch(() => []);

    const nodes = [head({
      title: tg('title', { city: cityName(city), market: t(`ctx.${market}`) }),
      lead: tg('lead', { market: t(`ctx.${market}`) }),
    })];
    if (figures.length) {
      const figs = el('div', 'gba-figs');
      figs.append(...figures.map(figureTile));
      nodes.push(figs);
    }
    if (routes.length) {
      const hub = GBA_HUBS[city] || GBA_HUBS.default;
      const sub = el('div', 'gba-sub');
      sub.append(el('h3', '', tg('routesTitle')), el('p', '', tg('hub', { city: cityName(city), hub: pick(hub) })));
      const grid = el('div', 'gba-routes');
      grid.append(...routes.map(routeCard));
      nodes.push(sub, grid);
    }
    if (programs.length) {
      const sub = el('div', 'gba-sub');
      sub.append(el('h3', '', tg('programsTitle')), el('p', '', tg('programsLead')));
      const list = el('ul', 'gba-progs');
      list.append(...programs.map(programRow));
      nodes.push(sub, list);
    }
    const companies = GBA_COMPANIES.filter((c) => c.market === market);
    if (companies.length) {
      const sub = el('div', 'gba-sub');
      sub.append(el('h3', '', tg('companiesTitle', { market: t(`ctx.${market}`) })), el('p', '', tg('companiesLead')));
      const list = el('ul', 'gba-cos');
      list.append(...companies.map(companyRow));
      nodes.push(sub, list);
    }
    if (peers.length) nodes.push(peerChips(peers));
    const foot = el('div', 'gba-band__foot');
    foot.append(zhihuLink(`${CITY_ZH[city]} ${MARKET_ZH[market]} 出海`));
    nodes.push(foot);
    section.replaceChildren(...nodes);
    section.hidden = false;
  })().catch((err) => console.warn('[marea] Greater Bay Area section failed:', err));
  return section;
}

// Home page: the Bay Area at a glance for the market picked on the page, and a way into the
// profile's city question. Redrawn when the market or language changes.
export function mountHomeGba(node) {
  if (!node) return;
  const draw = async () => {
    const { GBA_ROUTES, GBA_FIGURES } = await loadGba();
    const { market } = getState();
    const cards = GBA_ROUTES.filter((x) => x.market === market && x.headline).slice(0, 4).map(routeCard);
    const figs = GBA_FIGURES.filter((f) => forMarket(f, market) && f.home).slice(0, 2).map(figureTile);
    const cta = el('a', 'btn btn--primary gba-cta');
    // ?gba=1: the profile switches the origin to China, so the city question shows (js/profile.js).
    cta.href = 'profile.html?gba=1#field-city';
    cta.textContent = tg('homeCta');
    const side = el('div', 'gba-home__side');
    side.append(...figs, cta);
    const grid = el('div', 'gba-routes gba-routes--home');
    grid.append(...cards);
    const body = el('div', 'gba-home');
    body.append(grid, side);
    node.replaceChildren(
      head({ title: tg('homeTitle', { market: t(`ctx.${market}`) }), lead: tg('homeLead', { market: t(`ctx.${market}`) }) }),
      body,
    );
    if (wrap) wrap.hidden = !cards.length;
  };
  // Hidden (and out of the sidebar's table of contents) until it has something to show.
  const wrap = node.closest('section');
  if (wrap) wrap.hidden = true;
  node.classList.add('gba-band');
  draw().catch((err) => console.warn('[marea] Greater Bay Area band failed:', err));
  subscribe((state, changed) => {
    if (changed.includes('market') || changed.includes('lang')) draw().catch(() => {});
  });
}
