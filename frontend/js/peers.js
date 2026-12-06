// 同路人 / Peer stories: real companies that already went from the US, the EU or China into
// Vietnam or Malaysia, from public reports (js/data/peers.js), matched to the visitor's product.
//
// Used on three pages:
//   - plan.html: the three closest to the saved profile (renderPeerSection)
//   - index.html: three for the market / model / origin picked on the page (mountHomePeers)
//   - peers.html: all of them, with filters (js/peerspage.js)
//
// Every card says what it has in common with the visitor, shows the route and one number, and
// opens to a dated timeline, the hard part, our read of it, the current status and the sources.
import { getState, subscribe } from './store.js';
import { t } from './i18n.js';
import { el } from './ui.js';
import { icons } from './icons.js';
import { GBA_CITIES } from './planstore.js';

// The case data (~350 KB) is loaded only when a page shows peer stories, so it never holds up the
// rest of a page. Everything below works on whatever has loaded; callers await loadPeers() first.
let DATA = null;
let loading = null;
export function loadPeers() {
  loading ||= import('./data/peers.js').then((m) => { DATA = m; return m; });
  return loading;
}
export const peersLoaded = () => DATA;
const all = () => DATA?.PEERS || [];
const tr = (key, vars) => t(`peers.${key}`, vars);
const pick = (v) => (v && typeof v === 'object' ? v[getState().lang] || v.en || '' : v || '');

// Categories close enough that one's route says something about the other's.
const RELATED = {
  electronics: ['home'], home: ['electronics', 'baby'], food: ['baby'], baby: ['food', 'home'],
  beauty: ['medical'], medical: ['beauty'], machinery: ['auto'], auto: ['machinery'], apparel: [], other: [],
};
const B2B_ROUTES = new Set(['distributor', 'agent', 'dealer-network', 'tradefair', 'direct-sales', 'jv']);

// How close a peer is to a seller. `seller` needs market, origin, mode and (optionally) category.
// Returns { score, same: ['market', 'origin', 'category' | 'related', 'mode'] }.
export function matchPeer(peer, seller) {
  let score = 0;
  const same = [];
  if (peer.market === seller.market) { score += 4; same.push('market'); }
  if (peer.origin === seller.origin) { score += 3; same.push('origin'); }
  if (seller.category && peer.category === seller.category) { score += 4; same.push('category'); }
  else if (seller.category && RELATED[seller.category]?.includes(peer.category)) { score += 1.5; same.push('related'); }
  if (peer.mode === seller.mode) { score += 2; same.push('mode'); }
  // Both in the Guangdong–Hong Kong–Macao Greater Bay Area (planstore.js GBA_CITIES).
  if (peer.hq?.city && peer.origin === seller.origin && GBA_CITIES.includes(seller.city)) { score += 1.5; same.push('gba'); }
  if (peer.size !== 'large') score += 0.8;                         // most of our sellers are small
  // Still shown, and still worth reading, but a company that left is not the first thing to show.
  if (peer.outcome === 'exited') score -= 2;
  else if (peer.outcome === 'mixed') score -= 0.5;
  if (seller.mode === 'b2b' && B2B_ROUTES.has(peer.route)) score += 0.4;
  return { score, same };
}

export function rankPeers(seller, list = all()) {
  return list
    .map((peer) => ({ peer, ...matchPeer(peer, seller) }))
    .sort((a, b) => b.score - a.score || (b.peer.year || 0) - (a.peer.year || 0));
}

// The closest few, at most one per company. sameMarket: only companies in the seller's market.
export function closestPeers(seller, n = 3, { sameMarket = false } = {}) {
  const out = [];
  const seen = new Set();
  for (const row of rankPeers(seller)) {
    if (sameMarket && row.peer.market !== seller.market) continue;
    if (seen.has(row.peer.company)) continue;
    seen.add(row.peer.company);
    out.push(row);
    if (out.length === n) break;
  }
  return out;
}

/* ───────── One card ───────── */

const svg = (name) => { const s = el('span', 'peer__icon'); s.innerHTML = icons[name] || ''; return s; };

function sameChips(peer, same) {
  const ul = el('ul', 'peer__same');
  const vars = {
    market: t(`ctx.${peer.market}`),
    origin: t(`ctx.${peer.origin}`),
    cat: t(`profile.cat.${peer.category}`),
    mode: t(`ctx.${peer.mode}`),
    city: peer.hq?.city ? t(`profile.cityOpt.${peer.hq.city}`) : '',
  };
  for (const key of same) {
    const li = el('li');
    li.append(svg('check'), el('span', '', tr(`same.${key}`, vars)));
    ul.append(li);
  }
  return ul;
}

function routeLine(peer) {
  const row = el('div', 'peer__route');
  const line = el('span', 'peer__line');
  const boat = el('span', 'peer__boat');
  boat.innerHTML = icons.sail;
  line.append(boat);
  // A Bay Area company starts from its city: "深圳 · 中国".
  const from = peer.hq?.city ? `${t(`profile.cityOpt.${peer.hq.city}`)} · ${pick(peer.from)}` : pick(peer.from);
  row.append(el('span', 'peer__end', from), line, el('span', 'peer__end', t(`ctx.${peer.market}`)));
  return row;
}

function detail(peer) {
  const box = el('div', 'peer__detail');
  if (pick(peer.story)) box.append(el('p', 'peer__p peer__story', pick(peer.story)));
  if (peer.steps?.length) {
    const ol = el('ol', 'peer__steps');
    for (const step of peer.steps) {
      const li = el('li');
      li.append(el('b', '', step.year ? String(step.year) : '—'), el('span', '', pick(step.text)));
      ol.append(li);
    }
    box.append(el('p', 'peer__label', tr('steps')), ol);
  }
  if (pick(peer.hard)) box.append(el('p', 'peer__label', tr('hard')), el('p', 'peer__p', pick(peer.hard)));
  if (pick(peer.lesson)) {
    const lesson = el('div', 'peer__lesson');
    lesson.append(el('p', 'peer__label', tr('lesson')), el('p', 'peer__p', pick(peer.lesson)));
    box.append(lesson);
  }
  if (pick(peer.status)) {
    const status = el('p', 'peer__status');
    status.append(el('span', 'peer__label', tr('status')), el('span', '', pick(peer.status)));
    box.append(status);
  }
  const src = el('p', 'peer__sources');
  src.append(el('span', 'peer__label', tr('sources')));
  peer.sources.forEach((s, i) => {
    const a = el('a', '', s.publisher);
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.title = [s.title, s.date].filter(Boolean).join(' · ');
    if (i) src.append(el('span', 'peer__sep', '·'));
    src.append(a);
  });
  box.append(src);
  return box;
}

const phone = window.matchMedia('(max-width: 760px)');

// The full story in a bottom sheet (phones): name, route and number, then the timeline and sources.
function openSheet(peer, same, opener) {
  const dialog = el('dialog', 'peer-sheet');
  dialog.setAttribute('aria-label', peer.company);
  const close = el('button', 'peer-sheet__close');
  close.type = 'button';
  close.setAttribute('aria-label', t('a11y.close'));
  close.innerHTML = icons.close;
  close.addEventListener('click', () => dialog.close());
  const card = peerCard(peer, same, { open: true });
  card.querySelector('.peer__more')?.remove();
  dialog.append(close, card);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });   // tap on the backdrop
  dialog.addEventListener('close', () => { dialog.remove(); opener.focus({ preventScroll: true }); });
  document.body.append(dialog);
  dialog.showModal();
}

let cardSeq = 0;   // the same company can be on a page twice (closest three + full list)

export function peerCard(peer, same = [], { open = false } = {}) {
  const card = el('article', 'peer');
  card.dataset.id = peer.id;

  const top = el('header', 'peer__top');
  top.append(routeLine(peer), el('span', 'peer__year', peer.year ? tr('entered', { year: peer.year }) : ''));

  const name = el('h3', 'peer__name', peer.company);
  const title = el('p', 'peer__title', pick(peer.title));

  const tags = el('ul', 'peer__tags');
  for (const text of [t(`profile.cat.${peer.category}`), tr(`route.${peer.route}`), tr(`size.${peer.size}`)]) tags.append(el('li', '', text));
  if (peer.hq?.city) tags.prepend(el('li', 'peer__gba', t('gba.badge', { city: t(`profile.cityOpt.${peer.hq.city}`) })));
  if (peer.outcome) tags.append(el('li', `peer__outcome peer__outcome--${peer.outcome}`, tr(`outcome.${peer.outcome}`)));

  card.append(top, name, tags, title);

  if (peer.figure) {
    const fig = el('div', 'peer__figure');
    fig.append(el('strong', '', pick(peer.figure.value)), el('span', '', `${pick(peer.figure.label)}${peer.figure.asOf ? ` · ${peer.figure.asOf}` : ''}`));
    card.append(fig);
  }
  if (same.length) card.append(sameChips(peer, same));

  const body = detail(peer);
  body.id = `peer-${peer.id}-${++cardSeq}`;
  body.hidden = !open;
  const more = el('button', 'peer__more');
  more.type = 'button';
  more.setAttribute('aria-controls', body.id);
  const paintMore = () => {
    more.replaceChildren(el('span', '', tr(body.hidden ? 'more' : 'less')), svg('arrowRight'));
    more.setAttribute('aria-expanded', String(!body.hidden));
    card.classList.toggle('is-open', !body.hidden);
  };
  more.addEventListener('click', () => {
    // On a phone the story opens in a sheet over the page, so the swipe row keeps its height.
    if (phone.matches) { openSheet(peer, same, more); return; }
    body.hidden = !body.hidden;
    paintMore();
  });
  paintMore();
  card.append(more, body);
  return card;
}

/* ───────── The plan page and home page bands ───────── */

function band({ eyebrow, title, lead, rows, link }) {
  const section = el('section', 'peers-band');
  const head = el('header', 'peers-band__head');
  const titles = el('div');
  titles.append(el('p', 'peers-band__eyebrow', eyebrow), el('h2', '', title), el('p', 'peers-band__lead', lead));
  head.append(titles);
  if (link) head.append(link);
  const grid = el('div', 'peers-band__grid');
  for (const row of rows) grid.append(peerCard(row.peer, row.same));
  section.append(head, grid);
  return section;
}

function allLink(n) {
  const a = el('a', 'peers-band__all');
  a.href = 'peers.html';
  a.append(el('span', '', tr('all', { n })), svg('arrowRight'));
  return a;
}

// Plan page (and the top of peers.html): the three closest to the saved profile. Returns the
// section at once, hidden; it fills in and shows itself when the data has loaded.
export function renderPeerSection(profile, { link = true, id = 'peers', toc = 'plan.toc.peers' } = {}) {
  const section = el('section', 'peers-band');
  section.id = id;
  section.dataset.toc = toc;
  section.hidden = true;
  loadPeers().then(() => {
    const rows = closestPeers(profile, 3);
    if (!rows.length) return;
    const filled = band({
      eyebrow: t('nav.peers'),
      title: tr('planTitle'),
      lead: tr('planLead', { n: rows.length, total: all().length }),
      rows,
      link: link ? allLink(all().length) : null,
    });
    section.replaceChildren(...filled.childNodes);
    section.hidden = false;
  }).catch((err) => console.error('[marea] peer stories failed to load:', err));
  return section;
}

// Home page: up to three in the market picked on the page, for its model and origin; redrawn on change.
export function mountHomePeers(node) {
  if (!node) return;
  const wrap = node.closest('section');
  const draw = () => {
    if (!DATA) return;
    const { market, mode, origin } = getState();
    const rows = closestPeers({ market, mode, origin }, 3, { sameMarket: true });
    const section = band({
      eyebrow: t('nav.peers'),
      title: tr('homeTitle', { market: t(`ctx.${market}`) }),
      lead: tr('homeLead', { origin: t(`ctx.${origin}`), market: t(`ctx.${market}`), mode: t(`ctx.${mode}`) }),
      rows,
      link: allLink(all().length),
    });
    node.replaceChildren(...section.childNodes);
    if (wrap) wrap.hidden = !rows.length;
  };
  node.classList.add('peers-band');
  if (wrap) wrap.hidden = true;
  loadPeers().then(draw).catch((err) => console.error('[marea] peer stories failed to load:', err));
  subscribe((state, changed) => {
    if (['market', 'mode', 'origin', 'lang'].some((k) => changed.includes(k))) draw();
  });
}

// Passages for the advisor's knowledge search (js/kb.js), one per case in this market.
export async function peerDocs(market, lang) {
  await loadPeers();
  const p = (v) => (v && typeof v === 'object' ? v[lang] || v.en || '' : v || '');
  return all().filter((peer) => peer.market === market).map((peer) => ({
    title: t('kbref.peer', { company: peer.company }),
    text: [
      `${peer.company}（${p(peer.from)} → ${t(`ctx.${peer.market}`)}，${t(`profile.cat.${peer.category}`)}，${tr(`route.${peer.route}`)}${peer.year ? `，${peer.year}` : ''}）：${p(peer.title)}`,
      p(peer.story),
      peer.figure ? `${p(peer.figure.value)} ${p(peer.figure.label)}${peer.figure.asOf ? `（${peer.figure.asOf}）` : ''}` : '',
      ...(peer.steps || []).map((s) => `${s.year || ''} ${p(s.text)}`),
      p(peer.hard),
      p(peer.status),
    ].filter(Boolean).join(' '),
    extra: `${peer.company} ${peer.category} ${peer.route}`,
    url: peer.sources[0]?.url || '',
    checked: true,
  }));
}
