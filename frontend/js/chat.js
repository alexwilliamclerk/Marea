// One conversation (state + streaming) and its DOM view.
// Used by the advisor console, the inline quick asks and the support widget.
import { streamChat } from './api.js';
import { renderMarkdown } from './markdown.js';
import { icons } from './icons.js';
import { t } from './i18n.js';

let uid = 0;
const nextId = () => ++uid;

export class Chat {
  constructor(scene) {
    this.scene = scene;
    this.messages = [];
    this.busy = false;
    this.subs = new Set();
    this.running = null;
    this.abort = null;
  }

  on(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
  emit(type, msg) { this.subs.forEach((fn) => fn(type, msg)); }

  async send(text, opts = {}) {
    const message = (text || '').trim();
    if (!message) return;
    if (this.busy) { this.stop(); await this.running; }
    this.running = this.run(message, opts);
    await this.running;
  }

  async run(message, { topic } = {}) {
    const history = this.messages
      .filter((m) => m.status === 'done' && m.content && !m.local)
      .map(({ role, content }) => ({ role, content }));
    const user = { id: nextId(), role: 'user', content: message, status: 'done' };
    const bot = { id: nextId(), role: 'assistant', content: '', sources: [], status: 'streaming', ask: { message, topic } };
    this.messages.push(user, bot);
    this.busy = true;
    this.abort = new AbortController();
    this.emit('change');
    try {
      await streamChat({
        scene: this.scene, message, history, topic, signal: this.abort.signal,
        onDelta: (chunk) => { bot.content += chunk; this.emit('delta', bot); },
        onSources: (sources) => { bot.sources = sources; },
        // e.g. "Loading the on-device model 42%", shown until the first words arrive
        onStatus: (text) => { bot.statusText = text; this.emit('delta', bot); },
      });
      bot.status = 'done';
    } catch (err) {
      if (err?.name === 'AbortError') {
        bot.status = 'done';
        bot.stopped = true;
      } else {
        console.error('[marea] chat failed:', err);
        bot.status = 'error';
        // An on-device failure with a known cause says what to do (js/localmodel.js reasonOf).
        // The key, not the text, so a language switch repaints it.
        bot.errorKey = err?.reason && err.reason !== 'other' ? `local.err.${err.reason}` : null;
      }
    } finally {
      this.busy = false;
      this.abort = null;
      this.emit('change');
    }
  }

  stop() { this.abort?.abort(); }

  reset(seed = []) {
    this.stop();
    this.messages = seed.map((m) => ({ id: nextId(), status: 'done', ...m }));
    this.emit('change');
  }

  retry() {
    const last = this.messages.at(-1);
    if (last?.status !== 'error') return;
    this.messages.splice(-2, 2);
    this.send(last.ask.message, { topic: last.ask.topic });
  }

  // Take over a finished exchange from another chat (quick ask → advisor).
  adopt(messages) {
    this.stop();
    this.messages.push(...messages.filter((m) => m.status === 'done' && m.content).map((m) => ({ ...m, id: nextId() })));
    this.emit('change');
  }
}

/* ───────── View ───────── */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function sourceNode(src) {
  const title = typeof src === 'string' ? src : src.title || src.name || src.url || '';
  const url = typeof src === 'object' && /^https?:\/\//.test(src.url || '') ? src.url : null;
  const node = el(url ? 'a' : 'span', 'src', title);
  if (url) { node.href = url; node.target = '_blank'; node.rel = 'noopener noreferrer'; }
  return node;
}

function renderText(msg, node) {
  const target = node.querySelector('.msg__text');
  if (!target) return;
  if (!msg.content && msg.status === 'streaming') {
    target.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    if (msg.statusText) target.append(Object.assign(document.createElement('span'), { className: 'msg__status', textContent: msg.statusText }));
  } else {
    target.replaceChildren(renderMarkdown(msg.content));
  }
}

function renderMessage(msg, node, chat) {
  node.className = `msg msg--${msg.role}${msg.status === 'streaming' ? ' is-streaming' : ''}`;
  if (msg.role === 'user') {
    node.replaceChildren(el('div', 'msg__text', msg.content));
    return;
  }
  const avatar = el('div', 'msg__avatar');
  avatar.innerHTML = icons.sail;
  const body = el('div', 'msg__body');
  body.append(el('div', 'msg__text md'));
  node.replaceChildren(avatar, body);
  renderText(msg, node);

  if (msg.status === 'error') {
    const box = el('div', 'msg__error');
    box.append(el('span', '', t(msg.errorKey || 'advisor.error')));
    const retry = el('button', 'link', t('advisor.retry'));
    retry.type = 'button';
    retry.addEventListener('click', () => chat.retry());
    box.append(retry);
    body.querySelector('.msg__text').replaceWith(box);
    return;
  }
  if (msg.status !== 'done') return;
  if (msg.stopped) body.append(el('p', 'msg__note', t('advisor.stopped')));
  if (msg.sources?.length) {
    const row = el('div', 'msg__sources');
    row.append(el('span', 'msg__sources-label', t('advisor.sources')), ...msg.sources.map(sourceNode));
    body.append(row);
  }
  if (msg.content && !msg.local) {
    const copy = el('button', 'msg__copy');
    copy.type = 'button';
    const paint = (done) => { copy.innerHTML = `${done ? icons.check : icons.copy}<span></span>`; copy.lastChild.textContent = t(done ? 'advisor.copied' : 'advisor.copy'); };
    paint(false);
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(msg.content); paint(true); setTimeout(() => paint(false), 1600); } catch { /* clipboard blocked */ }
    });
    body.append(copy);
  }
}

/**
 * Bind a Chat to a scrollable element.
 * empty(container) may fill a placeholder shown while there are no messages.
 */
export function mountChat(scroller, chat, { empty } = {}) {
  const list = el('div', 'chat__list');
  scroller.append(list);
  const nodes = new Map();
  let frame = 0;

  const pinned = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 96;
  const toBottom = () => { scroller.scrollTop = scroller.scrollHeight; };

  function sync() {
    const stick = pinned();
    const live = new Set(chat.messages.map((m) => m.id));
    for (const [id, node] of nodes) if (!live.has(id)) { node.remove(); nodes.delete(id); }
    list.querySelector('.chat__empty')?.remove();
    if (!chat.messages.length && empty) {
      const box = el('div', 'chat__empty');
      empty(box);
      list.append(box);
    }
    let added = false;
    for (const msg of chat.messages) {
      let node = nodes.get(msg.id);
      if (!node) { node = el('article'); nodes.set(msg.id, node); list.append(node); added = true; }
      renderMessage(msg, node, chat);
    }
    // An empty conversation (the welcome and its suggestions) starts at the top: on a short screen
    // scrolling to the bottom hid the heading.
    if (!chat.messages.length) scroller.scrollTop = 0;
    else if (added || stick) toBottom();
  }

  chat.on((type, msg) => {
    if (type !== 'delta') { sync(); return; }
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const node = nodes.get(msg.id);
      if (!node) return;
      const stick = pinned();
      renderText(msg, node);
      if (stick) toBottom();
    });
  });

  sync();
  return { refresh: sync };
}
