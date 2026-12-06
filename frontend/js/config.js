// ─────────────────────────────────────────────────────────────
// Backend wiring. This is the only file to touch when the API is ready.
// See README.md for the request / response contract.
// ─────────────────────────────────────────────────────────────
export const config = {
  // true   → no backend needed: sample replies, accounts kept in this browser.
  // false  → every call goes to `apiBase`.
  // 'auto' → use the backend when it answers `apiBase`/health, otherwise run as the demo.
  //          The same files then work on their own and inside the full project (start-all).
  mock: 'auto',

  // Origin of the backend, without a trailing slash. '' means same origin.
  // On this computer (start-all: page on :5173, backend on :8000) it is the local backend; deployed
  // (CloudBase Run, deploy/cloudbase) the backend serves the page itself, so it is the same origin.
  // 127.0.0.1, not localhost: on Windows, Chrome and Edge try IPv6 (::1) first for localhost and wait
  // ~300 ms on every new connection before falling back, because the backend listens on IPv4 only.
  apiBase: ['localhost', '127.0.0.1', '[::1]', ''].includes(window.location.hostname) && window.location.port !== '8000'
    ? 'http://127.0.0.1:8000' : '',

  endpoints: {
    chat: '/api/chat',            // advisor + inline quick asks (RAG knowledge base)
    support: '/api/support/chat', // customer-service bot
    login: '/api/auth/login',
    register: '/api/auth/register',
    // Letter captcha on the sign-up form. '' → drawn and checked in the browser (demo only).
    // Set it (e.g. '/api/auth/captcha') to have the backend issue and check the code.
    captcha: '',
  },

  // Ask the backend for a streamed answer (SSE). Plain JSON responses also work.
  stream: true,
};

// Settled once per page, before any other module reads `config.mock`: those modules import this
// one, so they wait for the check. A backend that is not running fails at once; the timeout only
// matters for one that hangs.
if (config.mock === 'auto') {
  try {
    const res = await fetch(`${config.apiBase}/health`, { cache: 'no-store', signal: AbortSignal.timeout(1200) });
    config.mock = !(res.ok && (await res.json().catch(() => ({}))).status === 'ok');
  } catch {
    config.mock = true;
  }
  if (!config.mock) console.info('[marea] backend found at', config.apiBase);
}

