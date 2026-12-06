// Photographic sea background.
// Photo: "Silhouette of Boats on Sea" by Tom Fisk, Pexels (free to use).
//
// How the scroll reveal works:
//   1. The photo is drawn to a canvas and every ship is painted out with
//      neighbouring water, giving an empty sea (the "plate").
//   2. Each ship is kept as its own small canvas, cut from the original photo
//      with soft edges and laid exactly where it was.
//   3. A pale mist covers everything at the top of the page. Scrolling thins
//      the mist, fades the ships in one at a time and slowly tilts the view
//      down from the water to the full sunset.
// Only opacity and transform change while scrolling, so nothing is repainted.

const PHOTO = {
  large: 'assets/sea/sunset-2560.jpg',
  small: 'assets/sea/sunset-1280.jpg',
  ratio: 2560 / 1703,
};

// Ship bounding boxes in the 1280 × 851 version of the photo: [left, top, right, bottom].
// `clone` is how far sideways (px) to reach for clean water when painting the ship out.
// Listed in painting-out order (a ship must be gone before its water is borrowed);
// `at` is the scroll progress (0–1) at which it appears.
const REF = { w: 1280, h: 851 };
const SHIPS = [
  { box: [176, 310, 266, 386], clone: -96, at: 0.22 },   // far left
  { box: [268, 354, 364, 474], clone: -98, at: 0.62 },   // left, nearest of the group
  { box: [344, 322, 472, 412], clone: 128, at: 0.42 },   // the pair
  { box: [606, 314, 714, 370], clone: 112, at: 0.1 },    // centre, on the horizon
  { box: [598, 350, 742, 454], clone: 150, at: 0.52 },   // centre
  { box: [888, 354, 1038, 410], clone: 152, at: 0.32 },  // right, far
  { box: [868, 402, 1064, 526], clone: 198, at: 0.74 },  // right, the largest
];
const MARGIN = 8;    // extra water around each box (reference px)
const FEATHER = 16;  // soft edge width (reference px)
const FADE = 0.08;   // scroll distance over which one ship fades in

// Mist opacity at the top of the page → once scrolled. The first screen keeps the water visible
// through a light haze; the small hero text is darkened in layout.css to stay readable on it.
const MIST = { top: 0.58, clear: 0.2, until: 0.42 };

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const ease = (v) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// Fade a canvas out towards all four edges.
function feather(ctx, w, h, f) {
  ctx.globalCompositeOperation = 'destination-in';
  for (const [x1, y1, size] of [[w, 0, w], [0, h, h]]) {
    const g = ctx.createLinearGradient(0, 0, x1, y1);
    const stop = Math.min(0.49, f / size);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(stop, '#000');
    g.addColorStop(1 - stop, '#000');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.globalCompositeOperation = 'source-over';
}

// Mean colour of the outer frame of a region: used to match borrowed water to its new surroundings.
function rimColour(ctx, x, y, w, h, t) {
  const sum = [0, 0, 0];
  let n = 0;
  const add = (rx, ry, rw, rh) => {
    const d = ctx.getImageData(Math.round(rx), Math.round(ry), Math.max(1, Math.round(rw)), Math.max(1, Math.round(rh))).data;
    for (let i = 0; i < d.length; i += 4) { sum[0] += d[i]; sum[1] += d[i + 1]; sum[2] += d[i + 2]; n++; }
  };
  add(x, y, w, t); add(x, y + h - t, w, t); add(x, y + t, t, h - 2 * t); add(x + w - t, y + t, t, h - 2 * t);
  return sum.map((v) => v / n);
}

function build(img, root) {
  const k = img.naturalWidth / REF.w;
  const f = FEATHER * k;

  const plate = makeCanvas(img.naturalWidth, img.naturalHeight);
  plate.className = 'sea__plate';
  const pctx = plate.getContext('2d', { willReadFrequently: true });
  pctx.drawImage(img, 0, 0);

  const stage = document.createElement('div');
  stage.className = 'sea__stage';
  stage.append(plate);

  const ships = SHIPS.map((spec) => {
    const x = Math.round(Math.max(0, (spec.box[0] - MARGIN) * k));
    const y = Math.round(Math.max(0, (spec.box[1] - MARGIN) * k));
    const w = Math.round((spec.box[2] - spec.box[0] + 2 * MARGIN) * k);
    const h = Math.round((spec.box[3] - spec.box[1] + 2 * MARGIN) * k);

    // 1. Keep the ship: a soft-edged cut-out from the untouched photo.
    const cut = makeCanvas(w, h);
    const cctx = cut.getContext('2d');
    cctx.drawImage(img, x, y, w, h, 0, 0, w, h);
    feather(cctx, w, h, f);
    cut.className = 'sea__ship';
    cut.style.left = `${(x / plate.width) * 100}%`;
    cut.style.top = `${(y / plate.height) * 100}%`;
    cut.style.width = `${(w / plate.width) * 100}%`;
    cut.style.height = `${(h / plate.height) * 100}%`;
    stage.append(cut);

    // 2. Paint it out of the plate with water from beside it, colour-matched to this spot.
    const sx = Math.round(clamp(x + spec.clone * k, 0, plate.width - w));
    const water = makeCanvas(w, h);
    const wctx = water.getContext('2d', { willReadFrequently: true });
    wctx.drawImage(plate, sx, y, w, h, 0, 0, w, h);
    const rim = Math.max(2, Math.round(4 * k));
    const here = rimColour(pctx, x, y, w, h, rim);
    const there = rimColour(wctx, 0, 0, w, h, rim);
    const gain = here.map((v, i) => (there[i] > 1 ? v / there[i] : 1));
    const data = wctx.getImageData(0, 0, w, h);
    for (let i = 0; i < data.data.length; i += 4) {
      data.data[i] *= gain[0]; data.data[i + 1] *= gain[1]; data.data[i + 2] *= gain[2];
    }
    wctx.putImageData(data, 0, 0);
    feather(wctx, w, h, f);
    pctx.drawImage(water, x, y);

    return { el: cut, cx: (x + w / 2) / plate.width, at: spec.at, o: -1 };
  });

  const mist = document.createElement('div');
  mist.className = 'sea__mist';
  root.replaceChildren(stage, mist);
  return { stage, mist, ships };
}

export async function mountSea(root) {
  const img = new Image();
  img.decoding = 'async';
  // The large file only where the screen can actually show the detail.
  img.src = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 1500 ? PHOTO.large : PHOTO.small;
  try { await img.decode(); } catch { return; } // no photo: the plain pale background stays

  const { stage, mist, ships } = build(img, root);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let geo = null;

  // Size the photo to overfill the viewport and decide how the view travels.
  function layout() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const h = Math.max(H * 1.3, W / PHOTO.ratio);
    const w = h * PHOTO.ratio;
    const portrait = W / H < 0.9;
    const xFor = (focus) => clamp(W / 2 - w * focus, W - w, 0);
    geo = portrait
      // Tall screens pan sideways across the fleet instead.
      ? { x0: xFor(0.26), x1: xFor(0.76), y0: -(h - H) * 0.42, y1: -(h - H) * 0.42 }
      // Wide screens tilt down: mostly water at the top of the page, the whole sunset at the end.
      : { x0: (W - w) / 2, x1: (W - w) / 2, y0: -(h - H), y1: 0 };
    measure();
    stage.style.width = `${w.toFixed(1)}px`;
    stage.style.height = `${h.toFixed(1)}px`;
    for (const s of ships) {
      // While panning sideways a ship should appear as it comes into view, not on a fixed schedule.
      s.when = portrait ? clamp((s.cx - 0.26 - (W / w) * 0.35) / 0.5, 0.04, 0.86) : s.at;
      s.o = -1;
    }
    paint();
  }

  let queued = false;
  // Measured only when the page or the window changes size, not on every scroll frame
  // (reading scrollHeight there forces a layout).
  let max = 0;
  const measure = () => { max = document.documentElement.scrollHeight - window.innerHeight; };
  function paint() {
    queued = false;
    const p = max > 0 ? clamp(window.scrollY / max) : 0;
    const t = still ? 1 : p;
    stage.style.transform = `translate3d(${lerp(geo.x0, geo.x1, t).toFixed(1)}px, ${lerp(geo.y0, geo.y1, t).toFixed(1)}px, 0)`;
    mist.style.opacity = lerp(MIST.top, MIST.clear, ease(p / MIST.until)).toFixed(3);
    for (const s of ships) {
      const o = ease((p - s.when) / FADE);
      if (Math.abs(o - s.o) < 0.002) continue;
      s.o = o;
      s.el.style.opacity = o.toFixed(3);
    }
  }
  function request() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', layout, { passive: true });
  new ResizeObserver(() => { measure(); request(); }).observe(document.body);
  layout();
  requestAnimationFrame(() => stage.classList.add('is-ready'));
}
