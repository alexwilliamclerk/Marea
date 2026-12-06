// Offline, zoomable map of a country's regions (Vietnam's provinces, Malaysia's states).
// Overview: the regions, with the main railways, airports and ports on top (each layer can be
// switched off; hovering a marker names it, clicking flies to its region). Click a region and the
// view flies in, the rest dim, and the inside of the region fills in with rivers, roads,
// railways, cities, ports, airports and, where it was merged from older units, their borders.
// All geometry ships with the site (js/data/*-map.js).

const NS = 'http://www.w3.org/2000/svg';
const node = (tag, cls, attrs = {}) => {
  const n = document.createElementNS(NS, tag);
  if (cls) n.setAttribute('class', cls);
  for (const k of Object.keys(attrs)) n.setAttribute(k, attrs[k]);
  return n;
};
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isWide = (s) => /[　-鿿＀-￯]/.test(s);
const textWidth = (s, px) => [...s].reduce((w, ch) => w + (isWide(ch) ? px : px * 0.56), 0);

// Aircraft glyph, centred on 0,0 and about 12 units tall.
const PLANE = 'M0 -6C0.8 -6 1.1 -5 1.1 -3.8V-1.6L6 1.6V3L1.1 1.6V4.2L2.6 5.3V6.2L0 5.5L-2.6 6.2V5.3L-1.1 4.2V1.6L-6 3V1.6L-1.1 -1.6V-3.8C-1.1 -5 -0.8 -6 0 -6Z';

let uid = 0;

/**
 * @param {HTMLElement} host
 * @param {object} data  the exports of a js/data/*-map.js module
 * @param {{ nameOf: (key: string) => string, formerName: (code: string) => string, lang: () => string,
 *           onHover: (key: string | null, point?: { x: number, y: number }) => void,
 *           onMark?: (mark: { kind: 'airport' | 'port', name: string, zh: string, iata?: string, p: string } | null,
 *                     point?: { x: number, y: number }) => void,
 *           onSelect: (key: string | null) => void }} opts
 */
export function createRegionMap(host, data, { nameOf, formerName, lang, onHover, onMark = () => {}, onSelect }) {
  const { VIEWBOX, PROVINCES, FORMER, ROADS, RAILS, RIVERS, PLACES, PORTS, AIRPORTS } = data;
  const FULL = [VIEWBOX[0], VIEWBOX[1], VIEWBOX[2], VIEWBOX[3]];
  const clipId = `regionmap-clip-${++uid}`;
  const svg = node('svg', 'vnmap', { viewBox: FULL.join(' '), preserveAspectRatio: 'xMidYMid meet', role: 'group' });
  const defs = node('defs');
  const clip = node('clipPath', '', { id: clipId });
  const clipPath = node('path');
  clip.append(clipPath);
  defs.append(clip);

  const land = node('g', 'vnmap__land');
  const detail = node('g', 'vnmap__detail', { 'clip-path': `url(#${clipId})`, 'aria-hidden': 'true' });
  // Stand-ins for regions too small to point at (a capital territory, an island).
  const pinLayer = node('g', 'vnmap__pins', { 'aria-hidden': 'true' });
  const pins = {};
  const hoverLine = node('path', 'vnmap__line vnmap__line--hover', { 'aria-hidden': 'true' });
  const selectLine = node('path', 'vnmap__line vnmap__line--selected', { 'aria-hidden': 'true' });
  const marks = node('g', 'vnmap__marks', { 'aria-hidden': 'true' });
  // Overview layers: main railways, airports, ports (hidden while zoomed in, where the detail
  // view shows them with labels).
  const transport = node('g', 'vnmap__transport', { 'aria-hidden': 'true' });
  const transportMarks = [];
  let layers = { rail: true, airport: true, port: true };

  const innerBorders = node('path', 'vnmap__inner');
  detail.append(
    node('path', 'vnmap__river', { d: RIVERS }),
    node('path', 'vnmap__road vnmap__road--minor', { d: ROADS.minor || '' }),
    node('path', 'vnmap__road vnmap__road--major', { d: ROADS.major || '' }),
    node('path', 'vnmap__rail', { d: RAILS }),
    innerBorders,
  );

  const shapes = {};
  for (const key of Object.keys(PROVINCES)) {
    const p = node('path', 'vnmap__p', { d: PROVINCES[key].d, tabindex: '0', role: 'button' });
    p.dataset.key = key;
    shapes[key] = p;
    land.append(p);
  }
  svg.append(defs, land, hoverLine, transport, pinLayer, detail, selectLine, marks);
  host.append(svg);

  let view = FULL.slice();
  let selected = null;
  let hovered = null;
  let fills = () => '#dbe8f1';
  let raf = 0;

  const setView = (v) => { view = v; svg.setAttribute('viewBox', v.map((n) => +n.toFixed(2)).join(' ')); };
  const size = () => { const r = svg.getBoundingClientRect(); return { w: Math.max(r.width, 1), h: Math.max(r.height, 1) }; };

  // The view box that shows `box` with breathing room, in the element's own aspect ratio.
  function frame(box, pad, minWidth = 0) {
    const { w: cw, h: ch } = size();
    const aspect = cw / ch;
    const bw = (box[2] - box[0]) * pad;
    const bh = (box[3] - box[1]) * pad;
    const w = Math.max(bw, bh * aspect, minWidth);
    const h = w / aspect;
    return [(box[0] + box[2]) / 2 - w / 2, (box[1] + box[3]) / 2 - h / 2, w, h];
  }
  // A tiny territory still gets some of its surroundings in frame.
  const closest = Math.max(VIEWBOX[2], VIEWBOX[3]) * 0.045;
  const target = () => (selected ? frame(PROVINCES[selected].b, 1.42, closest) : frame([0, 0, VIEWBOX[2], VIEWBOX[3]], 1.02));

  function paint() {
    for (const key of Object.keys(shapes)) {
      const p = shapes[key];
      p.style.fill = key === selected ? '' : fills(key);
      p.classList.toggle('is-selected', key === selected);
      p.classList.toggle('is-dim', !!selected && key !== selected);
      p.setAttribute('aria-label', nameOf(key));
      p.setAttribute('aria-pressed', String(key === selected));
    }
    for (const key of Object.keys(pins)) {
      pins[key].style.fill = fills(key);
      pins[key].classList.toggle('is-hover', key === hovered);
    }
    hoverLine.setAttribute('d', hovered && hovered !== selected ? PROVINCES[hovered].d : '');
    selectLine.setAttribute('d', selected ? PROVINCES[selected].d : '');
    clipPath.setAttribute('d', selected ? PROVINCES[selected].d : '');
    innerBorders.setAttribute('d', selected ? PROVINCES[selected].inner : '');
    svg.classList.toggle('is-zoomed', !!selected);
  }

  /* Labels and markers inside the selected province. Sizes are in screen pixels, converted
     to map units with the scale of the view they will be seen in. */
  function drawMarks() {
    marks.replaceChildren();
    marks.classList.remove('is-in');
    if (!selected) return;
    const v = target();
    const k = v[2] / size().w;
    const zh = lang() === 'zh';
    const name = (d) => (zh ? d.zh : d.name);
    const boxes = [];
    const free = (b) => boxes.every((o) => b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]);

    const label = (x, y, text, cls, px, gap) => {
      const w = textWidth(text, px) * k;
      const h = px * 1.25 * k;
      const g = gap * k;
      const options = [
        { x: x + g, y, anchor: 'start', box: [x + g, y - h / 2, x + g + w, y + h / 2] },
        { x: x - g, y, anchor: 'end', box: [x - g - w, y - h / 2, x - g, y + h / 2] },
        { x, y: y - g - h / 2, anchor: 'middle', box: [x - w / 2, y - g - h, x + w / 2, y - g] },
        { x, y: y + g + h / 2, anchor: 'middle', box: [x - w / 2, y + g, x + w / 2, y + g + h] },
        { x: x + g, y: y - h, anchor: 'start', box: [x + g, y - 1.5 * h, x + g + w, y - h / 2] },
        { x: x + g, y: y + h, anchor: 'start', box: [x + g, y + h / 2, x + g + w, y + 1.5 * h] },
        { x: x - g, y: y - h, anchor: 'end', box: [x - g - w, y - 1.5 * h, x - g, y - h / 2] },
        { x: x - g, y: y + h, anchor: 'end', box: [x - g - w, y + h / 2, x - g, y + 1.5 * h] },
      ];
      const inside = (b) => b[0] > v[0] + 4 * k && b[2] < v[0] + v[2] - 4 * k && b[1] > v[1] + 4 * k && b[3] < v[1] + v[3] - 4 * k;
      const pick = options.find((o) => inside(o.box) && free(o.box));
      if (!pick) return;
      boxes.push(pick.box);
      const t = node('text', cls, { x: pick.x, y: pick.y, 'text-anchor': pick.anchor, 'dominant-baseline': 'central', 'font-size': px * k });
      t.textContent = text;
      marks.append(t);
    };
    const reserve = (x, y, r) => boxes.push([x - r * k, y - r * k, x + r * k, y + r * k]);

    const cities = PLACES.filter((d) => d.p === selected);
    const ports = PORTS.filter((d) => d.p === selected);
    const airports = AIRPORTS.filter((d) => d.p === selected);
    for (const d of cities) reserve(d.x, d.y, 5);
    for (const d of ports) reserve(d.x, d.y, 6);
    for (const d of airports) reserve(d.x, d.y, 7);

    for (const d of cities) {
      marks.append(node('circle', 'vnmap__city', { cx: d.x, cy: d.y, r: 3.4 * k }));
      label(d.x, d.y, name(d), 'vnmap__label', 12.5, 8);
    }
    for (const d of ports) {
      const s = 4.6 * k;
      marks.append(node('rect', 'vnmap__port', { x: d.x - s, y: d.y - s, width: 2 * s, height: 2 * s, rx: 1.2 * k, transform: `rotate(45 ${d.x} ${d.y})` }));
      label(d.x, d.y, name(d), 'vnmap__label vnmap__label--minor', 11.5, 10);
    }
    for (const d of airports) {
      marks.append(node('path', 'vnmap__airport', { d: PLANE, transform: `translate(${d.x} ${d.y}) scale(${1.35 * k})` }));
      label(d.x, d.y, `${name(d)} · ${d.iata}`, 'vnmap__label vnmap__label--minor', 11.5, 11);
    }
    for (const d of FORMER.filter((f) => f.p === selected)) {
      label(d.x, d.y, formerName(d.code), 'vnmap__former', 11, 0);
    }
    requestAnimationFrame(() => marks.classList.add('is-in'));
  }

  function drawPins() {
    pinLayer.replaceChildren();
    for (const key of Object.keys(pins)) delete pins[key];
    const k = frame([0, 0, VIEWBOX[2], VIEWBOX[3]], 1.02)[2] / size().w;
    const r = 4.8 * k;
    const spots = [];
    for (const key of Object.keys(PROVINCES)) {
      const b = PROVINCES[key].b;
      if (Math.max(b[2] - b[0], b[3] - b[1]) / k >= 14) continue;
      spots.push({ key, x: PROVINCES[key].c[0], y: PROVINCES[key].c[1] });
    }
    // Neighbouring territories (Kuala Lumpur and Putrajaya) would sit on top of each other:
    // push overlapping dots apart until there is a small gap between them.
    for (let pass = 0; pass < 8; pass++) {
      for (let i = 0; i < spots.length; i++) {
        for (let j = i + 1; j < spots.length; j++) {
          const a = spots[i]; const b = spots[j];
          let dx = b.x - a.x; let dy = b.y - a.y;
          let dist = Math.hypot(dx, dy);
          const need = 2 * r + 2.5 * k;
          if (dist >= need) continue;
          if (dist < 1e-6) { dx = 0; dy = 1; dist = 1; }
          const push = (need - dist) / 2;
          a.x -= (dx / dist) * push; a.y -= (dy / dist) * push;
          b.x += (dx / dist) * push; b.y += (dy / dist) * push;
        }
      }
    }
    for (const s of spots) {
      const pin = node('circle', 'vnmap__p vnmap__pin', { cx: s.x, cy: s.y, r });
      pin.dataset.key = s.key;
      pins[s.key] = pin;
      pinLayer.append(pin);
    }
  }

  // Railways, airports and ports on the overview. Icon sizes are in screen pixels.
  function drawTransport() {
    transport.replaceChildren();
    transportMarks.length = 0;
    const k = frame([0, 0, VIEWBOX[2], VIEWBOX[3]], 1.02)[2] / size().w;
    const rail = node('g', 'vnmap__layer vnmap__layer--rail');
    rail.append(node('path', 'vnmap__trail-casing', { d: RAILS }), node('path', 'vnmap__trail', { d: RAILS }));
    const ports = node('g', 'vnmap__layer vnmap__layer--port');
    const airports = node('g', 'vnmap__layer vnmap__layer--airport');
    const mark = (layer, kind, d, icon) => {
      const g = node('g', 'vnmap__tmark');
      g.dataset.i = String(transportMarks.length);
      transportMarks.push({ kind, ...d });
      g.append(node('circle', 'vnmap__hit', { cx: d.x, cy: d.y, r: 9 * k }), icon);
      layer.append(g);
    };
    for (const d of PORTS) {
      const s = 3.9 * k;
      mark(ports, 'port', d, node('rect', 'vnmap__port', { x: d.x - s, y: d.y - s, width: 2 * s, height: 2 * s, rx: 1 * k, transform: `rotate(45 ${d.x} ${d.y})` }));
    }
    for (const d of AIRPORTS) {
      mark(airports, 'airport', d, node('path', 'vnmap__airport', { d: PLANE, transform: `translate(${d.x} ${d.y}) scale(${1.12 * k})` }));
    }
    transport.append(rail, ports, airports);
    applyLayers();
  }

  function applyLayers() {
    for (const id of Object.keys(layers)) svg.classList.toggle(`hide-${id}`, !layers[id]);
  }

  function fly() {
    cancelAnimationFrame(raf);
    const from = view.slice();
    const to = target();
    if (reducedMotion() || document.hidden) { setView(to); drawMarks(); return; }
    marks.replaceChildren();
    const c0 = [from[0] + from[2] / 2, from[1] + from[3] / 2];
    const c1 = [to[0] + to[2] / 2, to[1] + to[3] / 2];
    // Moving between two close-ups: pull back first, the way a globe viewer does.
    const travel = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]) / Math.max(from[2], to[2]);
    const hop = Math.min(1.1, Math.max(0, travel - 0.6) * 0.5);
    const duration = 900 + Math.min(500, travel * 120);
    const start = performance.now();
    const aspect = to[3] / to[2];
    const step = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const t = ease(raw);
      const w = Math.exp(lerp(Math.log(from[2]), Math.log(to[2]), t)) * (1 + hop * Math.sin(Math.PI * raw));
      const h = w * aspect;
      setView([lerp(c0[0], c1[0], t) - w / 2, lerp(c0[1], c1[1], t) - h / 2, w, h]);
      if (raw < 1) raf = requestAnimationFrame(step); else { setView(to); drawMarks(); }
    };
    raf = requestAnimationFrame(step);
  }

  function select(key, { silent = false } = {}) {
    const next = key && PROVINCES[key] ? key : null;
    if (next === selected) return;
    selected = next;
    hovered = null;
    paint();
    fly();
    if (!silent) onSelect(selected);
  }

  const keyOf = (e) => e.target.closest?.('.vnmap__p')?.dataset.key || null;
  const pointOf = (e) => { const r = host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

  const markOf = (e) => {
    const g = e.target.closest?.('.vnmap__tmark');
    return g && !selected ? transportMarks[Number(g.dataset.i)] : null;
  };
  svg.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const m = markOf(e);
    if (m) {
      if (hovered) { hovered = null; paint(); }
      onHover(null);
      onMark(m, pointOf(e));
      return;
    }
    onMark(null);
    const key = keyOf(e);
    if (key !== hovered) { hovered = key; paint(); }
    onHover(key, pointOf(e));
  });
  svg.addEventListener('pointerleave', () => { if (hovered) { hovered = null; paint(); } onHover(null); onMark(null); });
  svg.addEventListener('click', (e) => {
    // A port or an airport: fly to the region it is in, where it is labelled.
    const m = markOf(e);
    if (m) { onMark(null); select(m.p); return; }
    const key = keyOf(e);
    if (key) select(key); else if (selected) select(null);
  });
  svg.addEventListener('keydown', (e) => {
    const key = keyOf(e);
    if (key && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(key === selected ? null : key); }
    if (e.key === 'Escape' && selected) select(null);
  });
  svg.addEventListener('focusin', (e) => {
    const key = keyOf(e);
    if (!key || !e.target.matches(':focus-visible')) return;
    hovered = key; paint();
    const s = svg.getBoundingClientRect(); const r = host.getBoundingClientRect();
    const c = PROVINCES[key].c;
    onHover(key, { x: s.left - r.left + ((c[0] - view[0]) / view[2]) * s.width, y: s.top - r.top + ((c[1] - view[1]) / view[3]) * s.height });
  });
  svg.addEventListener('focusout', () => { if (hovered) { hovered = null; paint(); } onHover(null); });

  let resizeTimer = 0;
  const observer = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { cancelAnimationFrame(raf); setView(target()); drawPins(); drawTransport(); paint(); drawMarks(); }, 120);
  });
  observer.observe(host);

  drawPins();
  drawTransport();
  paint();
  setView(target());

  return {
    select,
    get selected() { return selected; },
    // Highlight from outside (the ranked list), without a tooltip.
    highlight(key) { hovered = key && PROVINCES[key] ? key : null; paint(); },
    setFills(fn) { fills = fn; paint(); },
    // Which overview layers show: { rail, airport, port } (missing keys keep their value).
    setLayers(next) { layers = { ...layers, ...next }; applyLayers(); },
    get layers() { return { ...layers }; },
    refresh() { paint(); drawMarks(); },
    destroy() { cancelAnimationFrame(raf); clearTimeout(resizeTimer); observer.disconnect(); svg.remove(); },
  };
}
