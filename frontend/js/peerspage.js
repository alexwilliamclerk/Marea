// peers.html: every peer story, with filters. With a saved product profile the page opens on the
// visitor's market, puts the three closest on top and sorts the rest by how close they are.
import { getState, subscribe, MARKETS, MODES, ORIGINS } from './store.js';
import { t } from './i18n.js';
import { el } from './ui.js';
import { mountShell } from './shell.js';
import { loadRecord, CATEGORIES } from './planstore.js';
import { loadPeers, peerCard, rankPeers, renderPeerSection, matchPeer } from './peers.js';
import { renderZhihuSection } from './zhihu.js';

mountShell({ titleKey: 'peers.pageTitle' });

const tr = (key, vars) => t(`peers.${key}`, vars);
const ALL = 'all';
// ?gba=1 (from the plan's Greater Bay Area section): only companies from the Bay Area.
const filters = { market: getState().market, origin: ALL, mode: ALL, category: ALL, gba: new URLSearchParams(location.search).has('gba') };
let profile = null;
let data = null;      // { PEERS, PEERS_META }
let count = null;     // the "N stories" line, announced on change

const top = document.getElementById('peers-top');
const bar = document.getElementById('peers-filters');
const grid = document.getElementById('peers-grid');

// A row of pills sized to their labels ("Estados Unidos" is much longer than "China"), so it can
// wrap on a phone. A click only re-marks the pills and redraws the cards, so keyboard focus stays.
function seg(key, options) {
  const box = el('div', 'pills');
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', tr(`filter.${key}`));
  for (const value of [ALL, ...options]) {
    const btn = el('button', '', value === ALL ? tr(`filter.allBy.${key}`) : t(`ctx.${value}`));
    btn.type = 'button';
    btn.dataset.value = value;
    btn.setAttribute('aria-pressed', String(filters[key] === value));
    btn.addEventListener('click', () => {
      filters[key] = value;
      box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === value)));
      drawGrid();
    });
    box.append(btn);
  }
  return box;
}

function categorySelect() {
  const label = el('label', 'peers-filters__select');
  label.append(el('span', '', tr('filter.category')));
  const select = el('select');
  const present = CATEGORIES.filter((c) => data.PEERS.some((p) => p.category === c));
  for (const value of [ALL, ...present]) {
    const opt = el('option', '', value === ALL ? tr('filter.all') : t(`profile.cat.${value}`));
    opt.value = value;
    opt.selected = filters.category === value;
    select.append(opt);
  }
  select.addEventListener('change', () => { filters.category = select.value; drawGrid(); });
  label.append(select);
  return label;
}

// A switch for Greater Bay Area (粤港澳大湾区) companies only.
function gbaToggle() {
  const btn = el('button', 'peers-filters__gba', tr('filter.gba'));
  btn.type = 'button';
  btn.setAttribute('aria-pressed', String(filters.gba));
  btn.addEventListener('click', () => {
    filters.gba = !filters.gba;
    btn.setAttribute('aria-pressed', String(filters.gba));
    drawGrid();
  });
  return btn;
}

function list() {
  const keep = (p) => ['market', 'origin', 'mode', 'category'].every((k) => filters[k] === ALL || p[k] === filters[k])
    && (!filters.gba || Boolean(p.hq?.city));
  return profile
    ? rankPeers(profile, data.PEERS).filter((r) => keep(r.peer))
    : data.PEERS.filter(keep).sort((a, b) => (b.year || 0) - (a.year || 0)).map((peer) => ({ peer, same: [] }));
}

function emptyNode() {
  const box = el('div', 'peers-empty panel');
  const reset = el('button', 'btn btn--ghost btn--sm', tr('clear'));
  reset.type = 'button';
  reset.addEventListener('click', () => { Object.assign(filters, { origin: ALL, mode: ALL, category: ALL, gba: false }); draw(); });
  const ask = el('a', 'link', t('nav.advisor'));
  ask.href = 'index.html#advisor';
  const actions = el('div', 'peers-empty__actions');
  actions.append(reset, ask);
  box.append(el('p', '', tr('empty')), actions);
  return box;
}

function drawBar() {
  count = el('span', 'peers-filters__count');
  count.setAttribute('role', 'status');
  bar.replaceChildren(seg('market', MARKETS), seg('origin', ORIGINS), seg('mode', MODES), categorySelect(), gbaToggle(), count);
}

function drawGrid() {
  const rows = list();
  count.textContent = tr('count', { n: rows.length });
  grid.replaceChildren(...(rows.length
    ? rows.map((r) => peerCard(r.peer, profile ? matchPeer(r.peer, profile).same : []))
    : [emptyNode()]));
}

// peers.html#peer-<id> (from the plan's Greater Bay Area section): scroll to that story, opened.
function showLinked() {
  const id = decodeURIComponent(window.location.hash.replace(/^#peer-/, ''));
  if (!id || id === window.location.hash) return;
  const card = [...grid.querySelectorAll('.peer')].find((c) => c.dataset.id === id);
  if (!card) return;
  const more = card.querySelector('.peer__more');
  if (more?.getAttribute('aria-expanded') === 'false' && !window.matchMedia('(max-width: 760px)').matches) more.click();
  card.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function draw() {
  if (!data) return;
  document.getElementById('peers-sub').textContent = tr('sub', { n: data.PEERS.length, date: data.PEERS_META.checkedOn });
  drawBar();
  drawGrid();
}

function drawTop() {
  top.replaceChildren();
  if (profile) top.append(renderPeerSection(profile, { link: false, id: 'peers-closest', toc: 'peers.tocClosest' }));
  // What people on Zhihu say about this market (and, with a profile, this category and model).
  const { market, mode } = getState();
  top.append(renderZhihuSection(profile || { market, mode, name: '', category: '' }, { id: 'peers-zhihu', toc: 'peers.tocZhihu' }));
}

async function load() {
  const [record, loaded] = await Promise.all([loadRecord().catch(() => null), loadPeers()]);
  data = loaded;
  profile = record?.profile || null;
  // Opened from the Bay Area section: every market, so all the Bay Area companies show.
  if (filters.gba) filters.market = ALL;
  else if (profile) filters.market = profile.market;
  drawTop();
  draw();
  showLinked();
}

subscribe((state, changed) => {
  if (changed.includes('user')) load();
  else if (changed.includes('lang')) { drawTop(); draw(); }
});

load().catch((err) => console.error('[marea] peer stories failed to load:', err));
