// Tiny global store: language, target market, sales model, seller origin, session.
const KEY = 'marea:state:v1';

export const LANGS = ['en', 'zh', 'es'];
export const MARKETS = ['vn', 'my'];
export const MODES = ['b2b', 'b2c'];
export const ORIGINS = ['us', 'eu', 'cn'];

function defaults() {
  const nav = (navigator.language || 'en').toLowerCase();
  const lang = nav.startsWith('zh') ? 'zh' : nav.startsWith('es') ? 'es' : 'en';
  return {
    lang,
    market: 'vn',
    mode: 'b2b',
    origin: lang === 'zh' ? 'cn' : lang === 'es' ? 'eu' : 'us',
    user: null,
    token: null,
  };
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    const out = {};
    if (LANGS.includes(raw.lang)) out.lang = raw.lang;
    if (MARKETS.includes(raw.market)) out.market = raw.market;
    if (MODES.includes(raw.mode)) out.mode = raw.mode;
    if (ORIGINS.includes(raw.origin)) out.origin = raw.origin;
    if (raw.user && typeof raw.user.email === 'string') { out.user = raw.user; out.token = raw.token || null; }
    return out;
  } catch {
    return {};
  }
}

let state = { ...defaults(), ...load() };
const subs = new Set();

export const getState = () => state;

export function setState(patch) {
  const changed = Object.keys(patch).filter((k) => state[k] !== patch[k]);
  if (!changed.length) return;
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  subs.forEach((fn) => fn(state, changed));
}

// fn(state, changedKeys)
export function subscribe(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}
