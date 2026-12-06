// Zhihu (知乎) through Marea's backend. The page asks the backend, never Zhihu directly.
// Credentials, either of:
//   - the backend's own Access Secret for Zhihu's open platform (developer.zhihu.com), in
//     config.env ZHIHU_ACCESS_SECRET; or
//   - the visitor's own Zhihu / 看山 token (for example the hackathon one from the official group),
//     typed into the model dialog (js/llmkeys.js). It is kept in this browser only (localStorage)
//     and sent only to Marea's backend, in the X-Zhihu-Token header, which uses it for that request
//     and never stores or logs it.
// Without either, `zhihuLive()` is false and the pages show the curated, offline picks instead
// (js/data/zhihu-picks.js).
import { config } from './config.js';

const TOKEN_KEY = 'marea:zhihu-token:v1';
export const zhihuToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } };
// The header for Marea's backend; empty without a token.
export const zhihuHeaders = () => { const token = zhihuToken(); return token ? { 'X-Zhihu-Token': token } : {}; };

let status = null;
const cache = new Map();
const subs = new Set();
// Called when the token changes, so the Zhihu sections and the model dialog can redraw.
export const onZhihuChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };

// Saves (or, with '', removes) the visitor's token and asks the backend again.
export function setZhihuToken(value) {
  const token = String(value || '').trim();
  try { if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY); } catch { /* private mode */ }
  status = null;
  cache.clear();
  subs.forEach((fn) => fn());
}

// → { enabled, source: 'server' | 'visitor' | null, models }. Asked once per page (and per token).
export function zhihuStatus() {
  if (config.mock) return Promise.resolve({ enabled: false, source: null, models: [] });
  status ||= fetch(`${config.apiBase}/api/zhihu/status`, { cache: 'no-store', headers: zhihuHeaders(), signal: AbortSignal.timeout(2500) })
    .then((r) => (r.ok ? r.json() : { enabled: false }))
    .catch(() => ({ enabled: false }));
  return status;
}
export const zhihuLive = async () => Boolean((await zhihuStatus()).enabled);

// → [{ title, url, type, excerpt, author, badge, votes, comments, date }] (empty on any failure).
export async function zhihuSearch(q, count = 6) {
  const query = String(q || '').trim().slice(0, 100);
  if (query.length < 2 || !(await zhihuLive())) return [];
  const key = `${query}|${count}`;
  if (!cache.has(key)) {
    const url = `${config.apiBase}/api/zhihu/search?${new URLSearchParams({ q: query, count: String(count) })}`;
    cache.set(key, fetch(url, { headers: zhihuHeaders(), signal: AbortSignal.timeout(15000) })
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d) => (Array.isArray(d.items) ? d.items : []))
      .catch(() => []));
  }
  return cache.get(key);
}

// Zhihu's own search page for a query: for "see more on Zhihu" links.
export const zhihuSearchUrl = (q) => `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(q)}`;
