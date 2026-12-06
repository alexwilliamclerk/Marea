// Download sources for the on-device model, picked automatically for wherever the visitor is.
//
// Three kinds of file come from the network the first time the model is used:
//   lib      WebLLM's runtime (one self-contained ES module, ~7 MB)
//   wasm     the compiled GPU program for the chosen model (~6 MB)
//   weights  the model weights (870 MB or 1.7 GB, in ~30 MB shards)
// Each kind has several hosts carrying identical files (checked 2026-11-30). Instead of guessing
// the visitor's country, the page asks every host for a small file at once and keeps the one
// that answers fastest; for weights it also times a 1 MB slice, since that is where the minutes go.
// The choice is remembered, and a model already downloaded keeps coming from the host it came
// from, because the browser caches it under that address.

export const LIB_VERSION = '0.2.89';

export const SOURCES = {
  lib: {
    jsdelivr: `https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@${LIB_VERSION}/lib/index.js`,
    'jsdelivr-gcore': `https://gcore.jsdelivr.net/npm/@mlc-ai/web-llm@${LIB_VERSION}/lib/index.js`,
    'jsdelivr-fastly': `https://fastly.jsdelivr.net/npm/@mlc-ai/web-llm@${LIB_VERSION}/lib/index.js`,
    unpkg: `https://unpkg.com/@mlc-ai/web-llm@${LIB_VERSION}/lib/index.js`,
  },
  // `{path}` is the part after .../binary-mlc-llm-libs/main/ in WebLLM's own address.
  wasm: {
    github: 'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/main/{path}',
    jsdelivr: 'https://cdn.jsdelivr.net/gh/mlc-ai/binary-mlc-llm-libs@main/{path}',
    'jsdelivr-gcore': 'https://gcore.jsdelivr.net/gh/mlc-ai/binary-mlc-llm-libs@main/{path}',
    'jsdelivr-fastly': 'https://fastly.jsdelivr.net/gh/mlc-ai/binary-mlc-llm-libs@main/{path}',
  },
  // Model folders. `{id}` is the WebLLM model id, e.g. Qwen2.5-1.5B-Instruct-q4f16_1-MLC.
  weights: {
    huggingface: 'https://huggingface.co/mlc-ai/{id}/resolve/main/',
    modelscope: 'https://www.modelscope.cn/models/mlc-ai/{id}/resolve/master/',
    'hf-mirror': 'https://hf-mirror.com/mlc-ai/{id}/resolve/main/',
  },
};

const fill = (template, vars) => template.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
export const weightsUrl = (source, id) => fill(SOURCES.weights[source], { id });
export const wasmUrl = (source, original) => {
  const path = original.split('/binary-mlc-llm-libs/main/')[1];
  return path ? fill(SOURCES.wasm[source], { path }) : original;
};

/* ───────── Remembered choice ───────── */

const KEY = 'marea:mirrors:v1';
const WEEK = 7 * 24 * 3600 * 1000;
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
const write = (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ } };

// 'auto' or a weights source name, set from the settings dialog.
export const preferredWeights = () => read().prefer || 'auto';
export function setPreferredWeights(source) {
  const data = read();
  data.prefer = source;
  delete data.weights;   // pick again on the next load
  write(data);
}

/* ───────── Probing ───────── */

async function timed(url, { ms, range } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  const t0 = performance.now();
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store', ...(range ? { headers: { Range: range } } : {}) });
    if (!res.ok) throw new Error(String(res.status));
    const bytes = (await res.arrayBuffer()).byteLength;
    return { ok: true, ms: performance.now() - t0, bytes };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

// Fastest of several addresses for the same small file: the first good answer wins.
function firstToAnswer(entries, ms) {
  return new Promise((resolve) => {
    let left = entries.length;
    for (const [name, url] of entries) {
      fetch(url, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(ms) })
        .then((r) => { if (r.ok) resolve(name); else throw new Error(); })
        .catch(() => { left -= 1; if (!left) resolve(null); });
    }
  });
}

export async function pickLib() {
  const data = read();
  if (data.lib && SOURCES.lib[data.lib] && Date.now() - (data.at || 0) < WEEK) return data.lib;
  const winner = await firstToAnswer(Object.entries(SOURCES.lib), 8000) || 'jsdelivr';
  write({ ...read(), lib: winner, at: Date.now() });
  return winner;
}

export async function pickWasm(original) {
  const data = read();
  if (data.wasm && SOURCES.wasm[data.wasm] && Date.now() - (data.at || 0) < WEEK) return data.wasm;
  const entries = Object.keys(SOURCES.wasm).map((name) => [name, wasmUrl(name, original)]);
  const winner = await firstToAnswer(entries, 8000) || 'github';
  write({ ...read(), wasm: winner, at: Date.now() });
  return winner;
}

// The weights host a model is already cached under, if any.
async function cachedWeights(id) {
  try {
    const cache = await caches.open('webllm/model');
    const urls = (await cache.keys()).map((r) => r.url);
    return Object.keys(SOURCES.weights).find((name) => urls.some((u) => u.startsWith(weightsUrl(name, id)))) || null;
  } catch { return null; }
}

// → { source, why: 'cached' | 'chosen' | 'fastest' | 'fallback' }
export async function pickWeights(id) {
  const cached = await cachedWeights(id);
  if (cached) return { source: cached, why: 'cached' };
  const prefer = preferredWeights();
  if (prefer !== 'auto' && SOURCES.weights[prefer]) return { source: prefer, why: 'chosen' };

  // Every host at once: which answer at all (small file), then how fast a 1 MB slice comes down.
  const names = Object.keys(SOURCES.weights);
  const alive = (await Promise.all(names.map(async (name) => {
    const r = await timed(`${weightsUrl(name, id)}mlc-chat-config.json`, { ms: 6000 });
    return r.ok ? name : null;
  }))).filter(Boolean);
  if (!alive.length) return { source: 'huggingface', why: 'fallback' };
  if (alive.length === 1) return { source: alive[0], why: 'fastest' };
  const speeds = await Promise.all(alive.map(async (name) => {
    const r = await timed(`${weightsUrl(name, id)}params_shard_0.bin`, { ms: 8000, range: 'bytes=0-1048575' });
    return { name, rate: r.ok ? r.bytes / r.ms : 0 };
  }));
  speeds.sort((a, b) => b.rate - a.rate);
  const source = speeds[0].rate > 0 ? speeds[0].name : alive[0];
  write({ ...read(), weights: source, at: Date.now() });
  return { source, why: 'fastest' };
}

// After a failed download: forget the remembered hosts so the next try probes again.
export function forgetPicks() {
  const { prefer } = read();
  write(prefer ? { prefer } : {});
}
