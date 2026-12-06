// All network access goes through this file. Contract documented in README.md.
import { findRefs } from './kb.js';
import { config } from './config.js';
import { getState } from './store.js';
import { mockChat, mockLogin, mockRegister } from './mock.js';
import { loadRecord } from './planstore.js';
import { activeModel, currentChoice, ZHIDA } from './llmkeys.js';
import { zhihuLive, zhihuHeaders } from './zhihuapi.js';
import { zhihuRefs } from './zhihu.js';
import { isLocal, checkSupport, localChat, checkFigures } from './localmodel.js';
import { t } from './i18n.js';

export const isDemo = () => config.mock;

class ApiError extends Error {
  constructor(message, { status, code } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

function headers(extra = {}) {
  const { token } = getState();
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...extra };
}

async function post(path, body) {
  const res = await fetch(config.apiBase + path, { method: 'POST', headers: headers({ Accept: 'application/json' }), body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const code = res.status === 409 ? 'exists' : res.status === 401 || res.status === 403 ? 'invalid' : data.code;
    throw new ApiError(data.message || data.detail || res.statusText, { status: res.status, code });
  }
  return data;
}

/* ───────── Auth ───────── */

// Both resolve to { token, user: { id, name, email, company, origin } }.
export function login(credentials) {
  return config.mock ? mockLogin(credentials) : post(config.endpoints.login, credentials);
}
export function register(profile) {
  return config.mock ? mockRegister(profile) : post(config.endpoints.register, profile);
}

// → { id, image } where image is something an <img> can show (data: URL or https URL).
export async function getCaptcha() {
  const res = await fetch(config.apiBase + config.endpoints.captcha, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new ApiError(`Captcha request failed (${res.status})`, { status: res.status });
  return res.json();
}

/* ───────── Chat ───────── */

// Accepts the common shapes: ours, plain strings, and OpenAI-style deltas.
const textOf = (d) => (typeof d === 'string' ? d
  : d?.delta?.content ?? (typeof d?.delta === 'string' ? d.delta : null)
  ?? d?.choices?.[0]?.delta?.content ?? d?.choices?.[0]?.message?.content
  ?? d?.reply ?? d?.answer ?? d?.content ?? d?.text ?? d?.message ?? '');

const sourcesOf = (d) => (Array.isArray(d?.sources) ? d.sources : Array.isArray(d?.citations) ? d.citations : null);

async function readSSE(res, { onDelta, onSources }) {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  const handle = (block) => {
    const data = block.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).replace(/^ /, '')).join('\n');
    if (!data || data === '[DONE]') return;
    let parsed;
    try { parsed = JSON.parse(data); } catch { onDelta(data); return; }
    const text = textOf(parsed);
    if (text) onDelta(text);
    const sources = sourcesOf(parsed);
    if (sources) onSources(sources);
  };
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
    let cut;
    while ((cut = buffer.indexOf('\n\n')) >= 0) {
      handle(buffer.slice(0, cut));
      buffer = buffer.slice(cut + 2);
    }
  }
  if (buffer.trim()) handle(buffer);
}

async function readText(res, { onDelta }) {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    onDelta(decoder.decode(value, { stream: true }));
  }
}

/**
 * Send one user turn and stream the answer back.
 * scene: 'advisor' | 'quick' | 'support'. topic: optional playbook step index.
 */
let warnedUnsupported = false;

export async function streamChat({ scene, message, history = [], topic, signal, onDelta, onSources = () => {}, onStatus = () => {} }) {
  const { market, mode, origin, lang } = getState();
  // The product profile travels with every advisor question, so answers can be about this
  // product. The support bot does not need it.
  const profile = scene === 'support' ? null : (await loadRecord().catch(() => null))?.profile;
  const context = { scene, market, mode, origin, lang, ...(topic != null ? { topic } : {}), ...(profile ? { profile } : {}) };

  // The advisor answers on the device unless the visitor chose their own API key (js/llmkeys.js).
  // The support bot's three starter questions have exact answers; anything else it is asked goes
  // to the same on-device model as the advisor, briefed on Marea itself.
  // 知乎直答 needs the backend's Zhihu set-up; without it the advisor answers on the device.
  const picked = currentChoice();
  const choice = picked === ZHIDA && !(await zhihuLive()) ? 'local-small' : picked;
  const support = scene === 'support';
  const starter = support && t('support.quick').includes(message.trim());
  if (!starter && isLocal(choice)) {
    if ((await checkSupport()).ok) {
      // The advisor first looks up the team knowledge base and this site's data (js/kb.js).
      const kbRefs = support ? [] : await findRefs({ message, context }).catch((err) => { console.warn('[marea] knowledge search failed:', err); return []; });
      // Plus what people on Zhihu say about it, when the backend has Zhihu set up (js/zhihu.js).
      const zhRefs = support ? [] : await zhihuRefs(message, context, kbRefs.length + 1).catch(() => []);
      const refs = [...kbRefs, ...zhRefs];
      let answer = '';
      const given = await localChat({ choice, context, message, history, signal, onStatus, support, refs,
        onDelta: (d) => { answer += d; onDelta(d); } });
      // Figures the model did not get from its sources are flagged, not silently shown as fact.
      const unsure = support ? [] : checkFigures(answer, `${given}\n${message}`);
      if (unsure.length) onDelta(`\n\n> ${t('local.unsureFigures', { list: unsure.slice(0, 6).join(t('local.listSep')) })}`);
      if (!support) onSources(refs.length ? refs.map((r) => ({ title: `[${r.n}] ${r.title}`, url: r.url })) : [{ title: t('local.source') }]);
      return undefined;
    }
    // No WebGPU here: say so once, with what to do, then fall back to the demo replies or, outside
    // demo mode, the backend's knowledge-base answers (not samples).
    if (!support && !warnedUnsupported) { warnedUnsupported = true; onDelta(`${t(config.mock ? 'local.unsupportedNote' : 'local.unsupportedNoteKb')}\n\n`); }
  }

  if (config.mock) return mockChat({ message, context, signal, onDelta, onSources });
  const llm = choice === picked ? activeModel() : null;

  const path = scene === 'support' ? config.endpoints.support : config.endpoints.chat;
  const res = await fetch(config.apiBase + path, {
    method: 'POST',
    // 知乎直答 with the visitor's own Zhihu token (js/zhihuapi.js): a header for the backend only.
    headers: headers({ Accept: config.stream ? 'text/event-stream, application/json' : 'application/json', ...(llm?.provider === ZHIDA ? zhihuHeaders() : {}) }),
    // The visitor's own model and key, if they set one (js/llmkeys.js). It goes to our backend
    // only, outside `context`, so it is never mistaken for something to show the model.
    body: JSON.stringify({ message, history, context, stream: config.stream, ...(llm ? { llm } : {}) }),
    signal,
  });
  if (!res.ok) throw new ApiError(`Chat request failed (${res.status})`, { status: res.status });

  const type = res.headers.get('content-type') || '';
  if (type.includes('text/event-stream')) return readSSE(res, { onDelta, onSources });
  if (type.includes('application/json')) {
    const data = await res.json();
    onDelta(textOf(data));
    const sources = sourcesOf(data);
    if (sources) onSources(sources);
    return undefined;
  }
  return readText(res, { onDelta });
}
