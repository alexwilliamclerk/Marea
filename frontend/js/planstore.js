// Product profile + plan progress: the option lists, validation, and where they are kept.
//
// Everything is stored in this browser for now (localStorage), one record per account and one
// for a visitor who is not signed in. To move it to the backend, replace the bodies of the four
// async functions at the bottom with fetch calls: the pages only talk to those. README.md
// describes the shapes.
import { getState, MARKETS, MODES, ORIGINS } from './store.js';

export const CATEGORIES = ['food', 'beauty', 'electronics', 'machinery', 'apparel', 'home', 'medical', 'auto', 'baby', 'other'];
export const CERTS = ['halal', 'ce', 'fda', 'iso', 'organic'];
export const EXPERIENCE = ['new', 'exporting', 'selling'];
export const TIMELINES = [3, 6, 12];           // months to a first order
export const FOCUS = ['buyers', 'compliance', 'pricing', 'logistics'];
// Self-assessment behind the competitiveness scorecard (js/competitiveness.js): weakest → strongest.
export const SELF = {
  price: ['premium', 'par', 'value'],          // against comparable local products
  materials: ['native', 'english', 'local'],   // sales materials: home language only / English / the market's language
  supply: ['small', 'steady', 'scale'],
  proof: ['none', 'some', 'brand'],            // overseas references, reviews, brand recognition
  service: ['none', 'remote', 'local'],        // after-sales
};
// The seller's own asking price (optional): amount, currency, unit and price basis.
export const CURRENCIES = ['USD', 'EUR', 'CNY', 'VND', 'MYR'];
export const PRICE_BASIS = ['exw', 'fob', 'cif', 'retail'];
const HOME_CURRENCY = { us: 'USD', eu: 'EUR', cn: 'CNY' };
export const homeCurrency = (origin) => HOME_CURRENCY[origin] || 'USD';
// "12,5" or "1 200" → "12.5" / "1200"; anything that is not a positive amount → ''.
// In Spanish a dot groups thousands: "1.200" → "1200", "1.200,50" → "1200.5".
export function cleanAmount(value) {
  let s = String(value ?? '').replace(/\s/g, '');
  if (getState().lang === 'es' && /^[1-9]\d{0,2}(\.\d{3})+(,\d{1,2})?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');   // 1.200 / 1.200,50
  if (/^\d+[,，]\d{1,2}$/.test(s)) s = s.replace(/[,，]/, '.');   // decimal comma: 12,5
  s = s.replace(/[,，]/g, '');                                     // thousands: 1,200
  const n = Number(s);
  return s && Number.isFinite(n) && n > 0 && n < 1e12 ? String(Math.round(n * 100) / 100) : '';
}
// Guangdong–Hong Kong–Macao Greater Bay Area (粤港澳大湾区): the 9 + 2 cities. A seller from China
// can say which one they ship from; the plan then adds the Bay Area routes and programmes (js/gba.js).
export const GBA_CITIES = ['shenzhen', 'guangzhou', 'dongguan', 'foshan', 'huizhou', 'zhongshan', 'zhuhai', 'jiangmen', 'zhaoqing', 'hongkong', 'macao'];
export const CITIES = [...GBA_CITIES, 'other'];
export const isGba = (profile) => profile?.origin === 'cn' && GBA_CITIES.includes(profile.city);
const SELF_DEFAULT = { price: 'par', materials: 'english', supply: 'steady', proof: 'none', service: 'remote' };

export function blankProfile() {
  const { origin, market, mode } = getState();
  return { name: '', category: null, desc: '', certs: [], origin, market, mode, experience: 'new', months: 6, focus: 'buyers', ...SELF_DEFAULT, priceAmount: '', priceCurrency: homeCurrency(origin), priceUnit: '', priceBasis: 'exw', extra: '', city: '' };
}

// A stored or received profile, checked field by field. Returns null if it cannot be used.
export function normaliseProfile(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 80) : '';
  if (!name || !CATEGORIES.includes(raw.category)) return null;
  const base = blankProfile();
  const pick = (value, options, fallback) => (options.includes(value) ? value : fallback);
  return {
    name,
    category: raw.category,
    desc: typeof raw.desc === 'string' ? raw.desc.trim().slice(0, 280) : '',
    // Anything else the seller wants the advisor to know, in their own words.
    extra: typeof raw.extra === 'string' ? raw.extra.trim().slice(0, 600) : '',
    priceAmount: cleanAmount(raw.priceAmount),
    priceCurrency: pick(raw.priceCurrency, CURRENCIES, homeCurrency(pick(raw.origin, ORIGINS, base.origin))),
    priceUnit: typeof raw.priceUnit === 'string' ? raw.priceUnit.trim().slice(0, 20) : '',
    priceBasis: pick(raw.priceBasis, PRICE_BASIS, 'exw'),
    certs: Array.isArray(raw.certs) ? CERTS.filter((c) => raw.certs.includes(c)) : [],
    origin: pick(raw.origin, ORIGINS, base.origin),
    // Only for sellers from China: a Greater Bay Area city, 'other', or '' (not said).
    city: pick(raw.origin, ORIGINS, base.origin) === 'cn' ? pick(raw.city, CITIES, '') : '',
    market: pick(raw.market, MARKETS, base.market),
    mode: pick(raw.mode, MODES, base.mode),
    experience: pick(raw.experience, EXPERIENCE, 'new'),
    months: pick(Number(raw.months), TIMELINES, 6),
    focus: pick(raw.focus, FOCUS, 'buyers'),
    // Profiles saved before the self-assessment existed get the middle answers.
    ...Object.fromEntries(Object.entries(SELF).map(([key, options]) => [key, pick(raw[key], options, SELF_DEFAULT[key])])),
  };
}

/* ───────── Storage (this browser) ───────── */

const KEY = 'marea:plan:v1';
const GUEST = 'guest';

const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
const write = (all) => { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* private mode */ } };
const owner = () => { const { user } = getState(); return user ? `u:${user.id || user.email}` : GUEST; };

// What a visitor filled in before signing in moves to their account, unless the account already has a record.
function mine() {
  const all = read();
  const key = owner();
  if (key !== GUEST && !all[key] && all[GUEST]) {
    all[key] = all[GUEST];
    delete all[GUEST];
    write(all);
  }
  return { all, key };
}

function update(change) {
  const { all, key } = mine();
  all[key] = change(all[key] || {});
  write(all);
  return all[key];
}

/* ───────── What the pages call ───────── */

// → { profile, done: { [taskId]: true }, plan? } or null when there is no usable profile yet.
// `plan` is only present when a backend supplies a ready-made plan (see README); without it the
// page builds one from the templates in js/plantemplate.js.
export async function loadRecord() {
  const { all, key } = mine();
  const rec = all[key];
  const profile = normaliseProfile(rec?.profile);
  if (!profile) return null;
  return { profile, done: rec.done && typeof rec.done === 'object' ? rec.done : {}, plan: rec.plan || null };
}

export async function saveProfile(raw) {
  const profile = normaliseProfile(raw);
  if (!profile) throw new Error('Incomplete profile');
  update((rec) => ({ ...rec, profile, updatedAt: Date.now() }));
  return profile;
}

export async function setTaskDone(id, done) {
  update((rec) => {
    const next = { ...(rec.done || {}) };
    if (done) next[id] = true; else delete next[id];
    return { ...rec, done: next };
  });
}

export async function clearProgress() {
  update((rec) => ({ ...rec, done: {} }));
}
