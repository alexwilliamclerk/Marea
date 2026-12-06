// Demo mode. Lets the whole site run with no backend: replies are assembled
// from the playbook content and streamed like a real answer; accounts live in
// localStorage. Switched off by `mock: false` in config.js.
import { t, ctxVars } from './i18n.js';

const sleep = (ms, signal) => new Promise((resolve, reject) => {
  if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
  const id = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => { clearTimeout(id); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
});

// One line showing the profile reached the advisor (a real backend would use it in its prompt).
function profileLine({ profile }) {
  if (!profile) return [];
  return [t('mock.profile', { product: profile.name, category: t(`profile.cat.${profile.category}`) }), ''];
}

function advisorReply(context) {
  const steps = t(`playbook.${context.mode}`);
  const notes = t(`playbook.notes.${context.market}_${context.mode}`);
  const vars = ctxVars();
  const sep = t('mock.sep');
  const i = Number(context.topic);

  if (context.topic != null && steps[i]) {
    const next = steps[i + 1];
    return [
      ...profileLine(context),
      t('mock.stepIntro', { ...vars, step: steps[i].title }),
      '',
      `- ${steps[i].desc}`,
      `- ${notes[i]}`,
      '',
      next ? t('mock.stepNext', { next: next.title }) : t('mock.stepLast'),
    ].join('\n');
  }
  return [
    ...profileLine(context),
    t('mock.overviewIntro', vars),
    '',
    ...steps.map((s, n) => `${n + 1}. **${s.title}**${sep}${notes[n]}`),
    '',
    t('mock.overviewOutro'),
  ].join('\n');
}

function supportReply(message) {
  const i = t('support.quick').indexOf(message.trim());
  return i >= 0 ? t('mock.support')[i] : t('mock.supportDefault');
}

export async function mockChat({ message, context, signal, onDelta, onSources }) {
  const reply = context.scene === 'support' ? supportReply(message) : advisorReply(context);
  await sleep(650, signal);
  // Stream in small uneven chunks so it reads like a live model.
  const chunks = reply.match(/\s+|[^\s]{1,4}/g) || [];
  for (const chunk of chunks) {
    onDelta(chunk);
    if (chunk.trim()) await sleep(8 + Math.random() * 16, signal);
  }
  if (context.scene !== 'support') onSources([{ title: t('mock.source', ctxVars()) }]);
}

/* ───────── Accounts (browser only) ───────── */

const USERS = 'marea:demo-users';
const readUsers = () => { try { return JSON.parse(localStorage.getItem(USERS) || '{}'); } catch { return {}; } };

// Passwords are never stored: only a salted SHA-256 digest, and only for the demo.
async function digest(email, password) {
  if (!globalThis.crypto?.subtle) return null;
  const data = new TextEncoder().encode(`marea-demo:${email}:${password}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function fail(code) {
  const err = new Error(code);
  err.code = code;
  return err;
}

export async function mockRegister({ name, company, email, password, origin }) {
  await sleep(600);
  const users = readUsers();
  const id = email.trim().toLowerCase();
  if (users[id]) throw fail('exists');
  const user = { id: `demo-${Date.now().toString(36)}`, name: name.trim(), company: company.trim(), email: id, origin };
  users[id] = { user, hash: await digest(id, password) };
  localStorage.setItem(USERS, JSON.stringify(users));
  return { token: `demo.${user.id}`, user };
}

export async function mockLogin({ email, password }) {
  await sleep(600);
  const id = email.trim().toLowerCase();
  const rec = readUsers()[id];
  if (!rec) throw fail('invalid');
  const hash = await digest(id, password);
  if (rec.hash && hash && rec.hash !== hash) throw fail('invalid');
  return { token: `demo.${rec.user.id}`, user: rec.user };
}
