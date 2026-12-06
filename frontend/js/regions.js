// Entry for regions.html: a market, region by region. Hover a region for its figures,
// click to fly in and see the map inside it. The market follows the same switch as the
// rest of the site (Vietnam / Malaysia); each market's data is loaded on demand.
import { getState, setState, subscribe } from './store.js';
import { t, applyI18n, syncDocumentLang } from './i18n.js';
import { hydrateIcons, icons } from './icons.js';
import { $, el, toast, mountSegments } from './ui.js';
import { mountHeader } from './header.js';
import { mountAuth } from './auth.js';
import { mountSupport } from './support.js';
import { createRegionMap } from './regionmap.js';
import { INDUSTRIES } from './data/industries.js';

// map: geometry · regions: names, industries, notes · stats: figures, units, policy list
const LOADERS = {
  vn: () => Promise.all([import('./data/vn-map.js'), import('./data/vn-regions.js'), import('./data/vn-stats.js')]),
  my: () => Promise.all([import('./data/my-map.js'), import('./data/my-regions.js'), import('./data/my-stats.js')]),
};
const DEFAULT_TYPE = { vn: 'province', my: 'state' };

const LOCALE = { en: 'en-US', zh: 'zh-CN', es: 'es-ES' };
const RAMP = ['#d5e4ef', '#aac8de', '#7aa8c7', '#467fa6', '#1d5b86'];
const NO_DATA = '#e6eaee';
const METRICS = ['grdp', 'growth'];

const lang = () => getState().lang;
const nf = (digits = 0) => new Intl.NumberFormat(LOCALE[lang()], { minimumFractionDigits: digits, maximumFractionDigits: digits });
const digitsFor = (v) => (Math.abs(v) >= 100 ? 0 : 1);

/* ───────── Current market ───────── */
let market = null;        // 'vn' | 'my'
let D = null;             // { map, REGIONS, FORMER_NAMES, STATS, META, POLICIES, KEYS }
let map = null;
let metric = 'grdp';
let current = null;       // colour scale for the metric
let loadToken = 0;

const tm = (key, vars) => t(`regions.${market}.${key}`, vars);   // market-specific copy
const gdpWord = () => tm('gdp');
const nameOf = (key) => (lang() === 'zh' ? D.REGIONS[key].zh : D.REGIONS[key].name);
const formerName = (code) => D.FORMER_NAMES?.[code]?.[lang() === 'zh' ? 1 : 0] || code;
const value = (key, m) => { const v = D.STATS[key]?.[m]; return typeof v === 'number' ? v : null; };
const typeOf = (key) => t(`regions.type.${D.REGIONS[key].type || DEFAULT_TYPE[market]}`);

/* ───────── Formatting ─────────
   Units come from the stats file: Vietnam counts GRDP in trillion VND and per-capita in million
   VND, Malaysia in RM billion and RM. Chinese counts in 万 / 亿, so it rescales some of them. */
const zhTenfold = () => lang() === 'zh' && D.META.gdpUnit === 'myrBn';   // RM bn → 亿令吉
const gdpShown = (v) => (zhTenfold() ? v * 10 : v);
const fmtGrdp = (v) => (v == null ? null : t(`regions.unit.${D.META.gdpUnit}`, { n: nf(digitsFor(gdpShown(v))).format(gdpShown(v)) }));
function fmtUsd(v) {
  if (v == null || !D.META.perUsd) return null;
  const bn = (v * D.META.gdpBase) / D.META.perUsd / 1e9;
  const shown = lang() === 'zh' ? bn * 10 : bn;   // bn USD → 亿美元
  return t('regions.unit.usd', { n: nf(digitsFor(shown)).format(shown) });
}
function fmtPerCapita(v) {
  if (v == null) return null;
  if (D.META.perCapitaUnit === 'myr') return t('regions.unit.myr', { n: nf(0).format(v) });
  if (lang() !== 'zh') return t('regions.unit.vndMn', { n: nf(1).format(v) });
  return v >= 100 ? t('regions.unit.vndYi', { n: nf(2).format(v / 100) }) : t('regions.unit.vndWan', { n: nf(0).format(v * 100) });
}
// Growth is shown to the precision the statistics office publishes (growthDigits, default 2).
const fmtGrowth = (v) => (v == null ? null : `${v > 0 ? '+' : ''}${nf(D.META.growthDigits ?? 2).format(v)}%`);
const fmtMetric = (key, m) => (m === 'grdp' ? fmtGrdp(value(key, 'grdp')) : fmtGrowth(value(key, 'growth')));
const industriesOf = (key) => D.REGIONS[key].industries.map((id) => INDUSTRIES[id]?.[lang()] || id);
const labelVars = () => ({ year: D.META.year, gdp: gdpWord() });

// Vietnam only: what the unit was merged from in July 2025.
function mergerLine(key) {
  const former = D.REGIONS[key].former;
  if (!former) return '';
  if (former.length === 1) return t('regions.unchanged');
  return t('regions.mergedFrom', { list: former.map(formerName).join(lang() === 'zh' ? '、' : ', ') });
}
const noteOf = (key) => D.REGIONS[key].note?.[lang()] || '';
// Shown where a figure is missing for a known reason (e.g. counted within a neighbour).
const statsNote = (key) => D.REGIONS[key].statsNote?.[lang()] || '';

/* ───────── Colour scale: five quantile classes of one hue ───────── */
function scale(m) {
  const values = D.KEYS.map((k) => value(k, m)).filter((v) => v != null).sort((a, b) => a - b);
  if (values.length < RAMP.length) return { breaks: [], colour: (v) => (v == null ? NO_DATA : RAMP[2]), values };
  const breaks = [...new Set([1, 2, 3, 4].map((i) => values[Math.min(values.length - 1, Math.round((i * values.length) / RAMP.length))]))];
  while (breaks.length < 4) breaks.push(breaks[breaks.length - 1]);
  const colour = (v) => (v == null ? NO_DATA : RAMP[breaks.filter((b) => v >= b).length]);
  return { breaks, colour, values };
}

/* ───────── Page shell ───────── */
syncDocumentLang();
applyI18n();
hydrateIcons();
mountSegments();

const auth = mountAuth();
mountHeader({ openAuth: auth.open });
mountSupport();
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-auth]');
  if (!trigger) return;
  if (getState().user) { toast(t('toast.signedIn')); return; }
  auth.open(trigger.dataset.auth);
});

const atlas = $('#atlas');
const stage = $('#atlas-stage');
const mapHost = $('#atlas-map');
const side = $('#atlas-side');
const tip = $('#atlas-tip');
const legend = $('#atlas-legend');
const keyBox = $('#atlas-key');
const back = $('#atlas-back');
const hint = $('#atlas-hint');
const metricSeg = $('#atlas-metric');
const layerBox = $('#atlas-layers');

// The map starts below the toolbar, however many rows it wraps to. Measured on the overview
// only: zoomed in, the layer chips hide and the bar gets shorter, and moving the map then would
// resize it mid-flight (regionmap re-fits on resize and cuts the fly-in short).
const toolbar = stage.querySelector('.atlas__bar');
function placeMap() {
  if (layerBox.hidden) return;
  mapHost.style.top = `${toolbar.offsetTop + toolbar.offsetHeight + 8}px`;
}
// Deferred a frame: changing the map's size inside this callback would trip the map's own
// observer in the same pass ("ResizeObserver loop" error).
new ResizeObserver(() => requestAnimationFrame(placeMap)).observe(toolbar);
placeMap();

// Overview layers, with the symbol each one draws on the map.
const LAYERS = {
  rail: '<svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M1 6h16" fill="none" stroke="#2c3a4f" stroke-width="1.8" stroke-linecap="round"/></svg>',
  airport: '<svg viewBox="0 0 18 12" aria-hidden="true"><path transform="translate(9 6) scale(.9)" fill="#bf5139" stroke="#fff" stroke-width="1" paint-order="stroke" d="M0 -6C0.8 -6 1.1 -5 1.1 -3.8V-1.6L6 1.6V3L1.1 1.6V4.2L2.6 5.3V6.2L0 5.5L-2.6 6.2V5.3L-1.1 4.2V1.6L-6 3V1.6L-1.1 -1.6V-3.8C-1.1 -5 -0.8 -6 0 -6Z"/></svg>',
  port: '<svg viewBox="0 0 18 12" aria-hidden="true"><rect x="5.5" y="2.5" width="7" height="7" rx="1" transform="rotate(45 9 6)" fill="#1d5b86" stroke="#fff" stroke-width="1.4"/></svg>',
};
const layersOn = { rail: true, airport: true, port: true };
for (const id of Object.keys(LAYERS)) {
  const btn = el('button', 'atlas__layer');
  btn.type = 'button';
  btn.dataset.layer = id;
  btn.addEventListener('click', () => {
    layersOn[id] = !layersOn[id];
    map?.setLayers({ [id]: layersOn[id] });
    renderChrome();
  });
  layerBox.append(btn);
}

for (const id of METRICS) {
  const btn = el('button');
  btn.type = 'button';
  btn.dataset.value = id;
  btn.addEventListener('click', () => { if (!D) return; metric = id; current = scale(metric); renderAll(); });
  metricSeg.append(btn);
}
// Back to the whole country. The panel is rebuilt and the back button hides, so focus goes to the
// region's row in the ranking instead of falling to <body>.
function showAll() {
  const prev = map?.selected;
  if (!prev) return;
  map.select(null);
  side.querySelector(`.rank__row[data-key="${prev}"]`)?.focus({ preventScroll: true });
}
back.addEventListener('click', showAll);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !map?.selected) return;
  // Focus only moves when it was on something the change removes or hides (not on the map).
  const active = document.activeElement;
  if (active === back || side.contains(active)) showAll(); else map.select(null);
});

async function loadMarket(next) {
  const token = ++loadToken;
  const [mapData, regions, stats] = await LOADERS[next]();
  if (token !== loadToken) return;   // the switch moved on while this was loading
  map?.destroy();
  market = next;
  D = {
    map: mapData,
    REGIONS: regions.REGIONS,
    FORMER_NAMES: regions.FORMER_NAMES,
    STATS: stats.STATS,
    META: stats.STATS_META,
    POLICIES: stats.NATIONAL_POLICIES,
    KEYS: Object.keys(regions.REGIONS),
  };
  current = scale(metric);
  tip.hidden = true;
  // A country wider than it is tall gets the map across the full width, the panel below.
  atlas.classList.toggle('atlas--wide', mapData.VIEWBOX[2] > mapData.VIEWBOX[3] * 1.4);
  map = createRegionMap(mapHost, mapData, {
    nameOf, formerName, lang,
    onHover: showTip,
    onMark: showMarkTip,
    onSelect: (key) => {
      tip.hidden = true; renderSide(); renderChrome();
      // Picked while scrolled down the long ranking: the panel just got much shorter and the map and the
      // region's name ended up above the window. Bring them back.
      if (key && side.getBoundingClientRect().top < 0) atlas.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  });
  map.setLayers(layersOn);
  renderAll();

  // Arriving from the plan page ("see it on the map", ?region=<key>): show the whole country
  // for a moment, then fly to that region.
  const wanted = new URLSearchParams(window.location.search).get('region');
  if (wanted) {
    window.history.replaceState(null, '', window.location.pathname);
    if (D.KEYS.includes(wanted)) window.setTimeout(() => {
      if (token !== loadToken) return;
      // The map starts low on the page (below the fold on short laptop screens): bring it up before flying in.
      if (stage.getBoundingClientRect().bottom > window.innerHeight) atlas.scrollIntoView({ behavior: 'smooth', block: 'start' });
      map.select(wanted);
    }, 700);
  }
}

function renderHead() {
  document.title = tm('pageTitle');
  $('#atlas-eyebrow').textContent = `${t('regions.eyebrow')} · ${tm('country')}`;
  $('#atlas-title').innerHTML = tm('title');   // authored copy, carries <em>
  $('#atlas-sub').textContent = tm('sub');
  $('#atlas-policy-title').textContent = tm('policyTitle');
  stage.setAttribute('aria-label', tm('mapLabel'));
  back.lastElementChild.textContent = tm('back');
}

function renderChrome() {
  metricSeg.style.setProperty('--n', METRICS.length);
  metricSeg.style.setProperty('--i', METRICS.indexOf(metric));
  for (const btn of metricSeg.children) {
    btn.textContent = t(`regions.metric.${btn.dataset.value}`);
    btn.setAttribute('aria-pressed', String(btn.dataset.value === metric));
  }
  const zoomed = !!map.selected;
  layerBox.hidden = zoomed;
  for (const btn of layerBox.children) {
    const id = btn.dataset.layer;
    btn.innerHTML = LAYERS[id];
    btn.append(el('span', '', t(`regions.layers.${id}`)));
    btn.setAttribute('aria-pressed', String(layersOn[id]));
  }
  back.hidden = !zoomed;
  legend.hidden = zoomed;
  keyBox.hidden = !zoomed;
  hint.textContent = t(zoomed ? 'regions.hintZoomed' : 'regions.hint');
  placeMap();   // right away when the labels change, so the first frame already has the right offset
}

function renderLegend() {
  const title = metric === 'grdp'
    ? t('regions.legend.grdp', { ...labelVars(), unit: t(`regions.unitName.${D.META.gdpUnit}`) })
    : t('regions.legend.growth', labelVars());
  const fmt = (v) => (metric === 'grdp' ? nf(digitsFor(gdpShown(v))).format(gdpShown(v)) : `${nf(1).format(v)}%`);
  const row = (colour, text) => {
    const r = el('div', 'atlas__legend-row');
    const sw = el('i');
    sw.style.background = colour;
    r.append(sw, el('span', '', text));
    return r;
  };
  const rows = [];
  const { breaks } = current;
  if (breaks.length) {
    for (let i = RAMP.length - 1; i >= 0; i--) {
      rows.push(row(RAMP[i], i === 0 ? `< ${fmt(breaks[0])}` : i === RAMP.length - 1 ? `≥ ${fmt(breaks[i - 1])}` : `${fmt(breaks[i - 1])} – ${fmt(breaks[i])}`));
    }
  }
  if (D.KEYS.some((k) => value(k, metric) == null)) rows.push(row(NO_DATA, t('regions.noData')));
  legend.replaceChildren(el('div', 'atlas__legend-title', title), ...rows);

  const line = (style) => `<svg viewBox="0 0 22 12" aria-hidden="true"><path d="M1 6h20" fill="none" stroke-linecap="round" style="${style}"/></svg>`;
  const items = [
    ['<svg viewBox="0 0 22 12" aria-hidden="true"><circle cx="11" cy="6" r="3.6" fill="#14233a" stroke="#fff" stroke-width="1.5"/></svg>', 'city'],
    ['<svg viewBox="0 0 22 12" aria-hidden="true"><rect x="7" y="2" width="8" height="8" rx="1.2" transform="rotate(45 11 6)" fill="#1d5b86" stroke="#fff" stroke-width="1.5"/></svg>', 'port'],
    ['<svg viewBox="0 0 22 12" aria-hidden="true"><path transform="translate(11 6) scale(.95)" fill="#bf5139" d="M0 -6C0.8 -6 1.1 -5 1.1 -3.8V-1.6L6 1.6V3L1.1 1.6V4.2L2.6 5.3V6.2L0 5.5L-2.6 6.2V5.3L-1.1 4.2V1.6L-6 3V1.6L-1.1 -1.6V-3.8C-1.1 -5 -0.8 -6 0 -6Z"/></svg>', 'airport'],
    [line('stroke:#8f9bad;stroke-width:1.8'), 'road'],
    [line('stroke:#2c3a4f;stroke-width:1.6'), 'rail'],
    [line('stroke:#7fb4d8;stroke-width:2.4'), 'river'],
    ...(D.map.FORMER.length ? [[line('stroke:#1d5b86;stroke-width:1.2;stroke-dasharray:1 4'), 'former']] : []),
  ];
  keyBox.replaceChildren(...items.map(([svg, id]) => {
    const li = el('li');
    li.innerHTML = svg;
    li.append(el('span', '', t(`regions.key.${id}`)));
    return li;
  }));
}

/* Hover card: the four things asked of the map, at a glance */
function showTip(key, point) {
  if (!key || !point || key === map.selected) { if (!tip.classList.contains('tip--mark')) tip.hidden = true; markRow(null); return; }
  tip.classList.remove('tip--mark');
  const dl = el('dl', 'tip__stats');
  const stat = (label, text) => { const d = el('div'); d.append(el('dt', '', label), el('dd', '', text || t('regions.pending'))); return d; };
  dl.append(stat(t('regions.grdp', labelVars()), fmtGrdp(value(key, 'grdp'))), stat(t('regions.growth', labelVars()), fmtGrowth(value(key, 'growth'))));
  const row = (label, text) => { const r = el('div', 'tip__row'); r.append(el('b', '', label), el('span', '', text)); return r; };
  const name = el('div', 'tip__name', nameOf(key));
  name.append(el('small', '', typeOf(key)));
  tip.replaceChildren(
    name, dl,
    row(t('regions.industries'), industriesOf(key).slice(0, 4).join(' · ')),
    row(t('regions.policy'), noteOf(key) || mergerLine(key)),
    el('div', 'tip__cta', t('regions.tipCta')),
  );
  tip.hidden = false;
  const s = stage.getBoundingClientRect();
  const m = mapHost.getBoundingClientRect();
  const x = point.x + (m.left - s.left);
  const y = point.y + (m.top - s.top);
  const w = tip.offsetWidth; const h = tip.offsetHeight;
  const left = x + 18 + w > s.width - 8 ? x - 18 - w : x + 18;
  const top = Math.min(Math.max(8, y - h / 3), s.height - h - 8);
  tip.style.transform = `translate(${Math.max(8, left)}px, ${Math.max(8, top)}px)`;
  markRow(key);
}
// Hover card for a port or an airport on the overview.
function showMarkTip(mark, point) {
  tip.classList.toggle('tip--mark', Boolean(mark));
  if (!mark || !point) { tip.hidden = true; return; }
  const zh = lang() === 'zh';
  const name = el('div', 'tip__name', zh ? mark.zh : mark.name);
  name.append(el('small', '', t(`regions.key.${mark.kind}`) + (mark.iata ? ` · ${mark.iata}` : '')));
  const other = zh ? mark.name : mark.zh;
  tip.replaceChildren(
    name,
    ...(other && other !== name.firstChild.textContent ? [el('div', 'tip__where', other)] : []),
    el('div', 'tip__where', t('regions.markIn', { region: nameOf(mark.p) })),
    el('div', 'tip__cta', t('regions.markCta')),
  );
  tip.hidden = false;
  const s = stage.getBoundingClientRect();
  const m = mapHost.getBoundingClientRect();
  const x = point.x + (m.left - s.left);
  const y = point.y + (m.top - s.top);
  const w = tip.offsetWidth; const h = tip.offsetHeight;
  const left = x + 16 + w > s.width - 8 ? x - 16 - w : x + 16;
  tip.style.transform = `translate(${Math.max(8, left)}px, ${Math.min(Math.max(8, y - h / 2), s.height - h - 8)}px)`;
}

function markRow(key) {
  side.querySelectorAll('.rank__row.is-hot').forEach((r) => r.classList.remove('is-hot'));
  if (key) side.querySelector(`.rank__row[data-key="${key}"]`)?.classList.add('is-hot');
}

/* Side panel: ranking when nothing is selected, the region when one is */
function renderSide() {
  const key = map.selected;
  side.replaceChildren();
  if (!key) { renderRanking(); return; }

  const former = D.REGIONS[key].former;
  const head = el('div', 'side__eyebrow');
  head.append(el('span', 'label', typeOf(key)));
  if (former) head.append(el('span', 'tag', former.length > 1 ? t('regions.mergedTag', { n: former.length }) : t('regions.unchangedTag')));
  const title = el('h2', 'side__title', nameOf(key));
  title.tabIndex = -1;   // takes focus when the region is picked from the ranking
  side.append(head, title);
  if (lang() === 'zh') side.append(el('p', 'side__native', D.REGIONS[key].name));

  const ranked = D.KEYS.filter((k) => value(k, 'grdp') != null).sort((a, b) => value(b, 'grdp') - value(a, 'grdp'));
  const rank = ranked.indexOf(key);
  const missing = statsNote(key) ? t('regions.noFigure') : t('regions.pending');
  const stats = el('dl', 'stats');
  const stat = (label, text, sub) => {
    const d = el('div');
    const dd = el('dd', text ? '' : 'is-empty', text || missing);
    if (text && sub) dd.append(el('small', '', sub));
    d.append(el('dt', '', label), dd);
    return d;
  };
  stats.append(
    stat(t('regions.grdp', labelVars()), fmtGrdp(value(key, 'grdp')), fmtUsd(value(key, 'grdp'))),
    stat(t('regions.growth', labelVars()), fmtGrowth(value(key, 'growth')), t('regions.growthSub')),
    stat(t('regions.rank'), rank >= 0 ? t('regions.rankOf', { n: rank + 1, total: ranked.length }) : null, t('regions.rankSub', labelVars())),
    stat(t('regions.perCapita', labelVars()), fmtPerCapita(value(key, 'perCapita')), t('regions.perCapitaSub')),
  );
  side.append(stats);
  if (statsNote(key)) side.append(el('p', 'fineprint side__statsnote', statsNote(key)));

  const block = (label, ...nodes) => { const b = el('div', 'side__block'); b.append(el('span', 'label', label), ...nodes); return b; };
  const chips = el('div', 'chips');
  industriesOf(key).forEach((name) => chips.append(el('span', 'chip', name)));
  side.append(block(t('regions.industries'), chips));

  const policy = [mergerLine(key), noteOf(key)].filter(Boolean).map((text) => el('p', '', text));
  if (policy.length) side.append(block(t('regions.policy'), ...policy));

  const actions = el('div', 'side__actions');
  const ask = el('button', 'btn btn--primary');
  ask.type = 'button';
  ask.innerHTML = `${icons.sparkle}<span></span>`;
  ask.lastChild.textContent = t('regions.ask');
  ask.addEventListener('click', () => {
    // Hand the question to the advisor console on the home page.
    try { sessionStorage.setItem('marea:ask', t('regions.askPrompt', { name: nameOf(key), country: tm('country'), mode: t(`ctx.${getState().mode}`) })); } catch { /* private mode */ }
    window.location.href = 'index.html#advisor-app';
  });
  const all = el('button', 'btn btn--ghost', tm('back'));
  all.type = 'button';
  all.addEventListener('click', showAll);
  actions.append(ask, all);
  side.append(actions);
}

function renderRanking() {
  const head = el('div', 'side__eyebrow');
  head.append(el('span', 'label', t('regions.rankingLabel')), el('span', 'tag', tm('units', { n: D.KEYS.length })));
  side.append(head, el('h2', 'side__title', tm('country')), el('p', 'side__lead', t('regions.rankingLead')));

  const order = D.KEYS.slice().sort((a, b) => {
    const va = value(a, metric); const vb = value(b, metric);
    if (va == null || vb == null) return (va == null) - (vb == null) || nameOf(a).localeCompare(nameOf(b), LOCALE[lang()]);
    return vb - va;
  });
  const max = Math.max(...current.values, 1);
  const min = metric === 'growth' ? Math.min(0, ...current.values) : 0;
  const list = el('div', 'rank');
  order.forEach((key, i) => {
    const v = value(key, metric);
    const row = el('button', 'rank__row');
    row.type = 'button';
    row.dataset.key = key;
    const bar = el('span', 'rank__bar');
    const fill = el('i');
    fill.style.width = v == null ? '0' : `${Math.max(2, ((v - min) / (max - min || 1)) * 100)}%`;
    fill.style.background = v == null ? 'transparent' : current.colour(v);
    bar.append(fill);
    row.append(el('span', 'rank__n', v == null ? '–' : String(i + 1)), el('span', 'rank__name', nameOf(key)), bar, el('span', `rank__value${v == null ? ' is-empty' : ''}`, fmtMetric(key, metric) || t(statsNote(key) ? 'regions.noFigure' : 'regions.pending')));
    row.addEventListener('click', () => {
      map.select(key);
      // The row is gone with the ranking; keep focus in the panel, on the region's name.
      side.querySelector('.side__title')?.focus({ preventScroll: true });
      // onSelect has already scrolled if the panel's head went above the window; a second smooth scroll would cancel it.
      if (side.getBoundingClientRect().top >= 0) stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    row.addEventListener('pointerenter', () => map.highlight(key));
    row.addEventListener('pointerleave', () => map.highlight(null));
    // Keyboard focus only: a mouse click on "back" also lands focus here, and must not leave an outline.
    row.addEventListener('focus', () => { if (row.matches(':focus-visible')) map.highlight(key); });
    row.addEventListener('blur', () => map.highlight(null));
    list.append(row);
  });
  side.append(list);
}

// Today in the visitor's own time zone, as YYYY-MM-DD, to compare with the policy dates.
function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const DAY = 86400000;

function renderPolicies() {
  const host = $('#atlas-policies');
  const fmtDate = new Intl.DateTimeFormat(LOCALE[lang()], { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const today = todayIso();
  // A rule dated after today has been announced but is not in force yet. Newest first in each window.
  const byDate = [...D.POLICIES].sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = byDate.filter((p) => p.date > today);
  const inForce = byDate.filter((p) => p.date <= today);

  const item = (p, isUpcoming) => {
    const li = el('li');
    const when = el('div', 'policies__when');
    const time = el('time', '', p.date.length > 7 ? fmtDate.format(new Date(`${p.date}T00:00:00Z`)) : p.date);
    time.dateTime = p.date;
    when.append(time);
    if (isUpcoming && p.date.length > 7) {
      const days = Math.round((Date.parse(`${p.date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / DAY);
      when.append(el('span', 'policies__countdown', t('regions.policyIn', { n: days })));
    }
    const body = el('div');
    body.append(el('h3', '', p.title[lang()]), el('p', '', p.text[lang()]));
    if (p.url) {
      const a = el('a', '', t('regions.source'));
      a.href = p.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      body.lastChild.append(' ', a);
    }
    li.append(when, body);
    return li;
  };

  const window_ = (kind, list) => {
    const box = el('section', `policygroup policygroup--${kind} panel`);
    const head = el('header', 'policygroup__head');
    head.append(el('i', 'policygroup__dot'), el('h3', '', t(`regions.policyGroup.${kind}`)), el('span', 'policygroup__count', t('regions.policyCount', { n: list.length })));
    box.append(head);
    if (list.length) {
      const ol = el('ol', 'policies');
      ol.append(...list.map((p) => item(p, kind === 'upcoming')));
      box.append(ol);
    } else {
      box.append(el('p', 'policygroup__empty', t(`regions.policyNone.${kind}`)));
    }
    return box;
  };
  host.replaceChildren(window_('upcoming', upcoming), window_('inforce', inForce));

  const src = $('#atlas-sources');
  src.replaceChildren(`${t('peers.sources')}${getState().lang === 'zh' ? '：' : ': '}`);
  D.META.sources.forEach((s, i) => {
    const a = el('a', '', s.label);
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    src.append(i ? ' · ' : '', a);
  });
}

function renderAll() {
  renderHead();
  map.setFills((key) => current.colour(value(key, metric)));
  renderChrome();
  renderLegend();
  renderSide();
  renderPolicies();
}

loadMarket(getState().market);
subscribe((state, changed) => {
  if (changed.includes('market')) { loadMarket(state.market); return; }
  if (!changed.includes('lang') || !D) return;
  syncDocumentLang();
  applyI18n();
  tip.hidden = true;
  map.refresh();
  renderAll();
});
