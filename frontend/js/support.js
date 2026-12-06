// Floating customer-service bot (bottom right). Separate endpoint and
// conversation from the sales advisor.
import { Chat, mountChat } from './chat.js';
import { subscribe } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { $, el } from './ui.js';

export function mountSupport() {
  const root = $('#support-root');
  const chat = new Chat('support');
  const greeting = () => [{ role: 'assistant', content: t('support.greeting'), local: true }];
  const untouched = () => chat.messages.every((m) => m.local);

  const fab = el('button', 'support__fab');
  fab.type = 'button';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'support-panel');

  const panel = el('section', 'support__panel');
  panel.id = 'support-panel';
  panel.setAttribute('role', 'dialog');
  panel.hidden = true;

  const head = el('header', 'support__head');
  const avatar = el('span', 'support__avatar');
  avatar.innerHTML = icons.sail;
  const title = el('strong');
  const sub = el('span');
  const who = el('div', 'support__who');
  who.append(title, sub);
  const close = el('button', 'support__close');
  close.type = 'button';
  close.innerHTML = icons.close;
  head.append(avatar, who, close);

  const scroller = el('div', 'chat chat--compact');
  scroller.setAttribute('role', 'log');
  scroller.setAttribute('aria-live', 'polite');
  const quick = el('div', 'support__quick');

  const form = el('form', 'support__form');
  form.autocomplete = 'off';
  const input = el('input');
  input.type = 'text';
  input.enterKeyHint = 'send';
  const send = el('button', 'support__send');
  send.type = 'submit';
  form.append(input, send);

  panel.append(head, scroller, quick, form);
  root.append(panel, fab);
  mountChat(scroller, chat);

  function paint() {
    const open = !panel.hidden;
    fab.innerHTML = open ? icons.close : icons.chat;
    fab.setAttribute('aria-label', t(open ? 'a11y.close' : 'support.open'));
    close.setAttribute('aria-label', t('a11y.close'));
    panel.setAttribute('aria-label', t('support.title'));
    title.textContent = t('support.title');
    sub.textContent = t('support.sub');
    input.placeholder = t('support.placeholder');
    input.setAttribute('aria-label', t('support.placeholder'));
    send.innerHTML = chat.busy ? icons.stop : icons.arrowUp;
    send.setAttribute('aria-label', t(chat.busy ? 'advisor.stop' : 'advisor.send'));
    // Starter questions are offered until the visitor has asked something.
    quick.hidden = !untouched();
    quick.replaceChildren(...t('support.quick').map((q) => {
      const chip = el('button', 'chip', q);
      chip.type = 'button';
      chip.addEventListener('click', () => chat.send(q));
      return chip;
    }));
  }

  function toggle(open) {
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
    paint();
    if (open) { scroller.scrollTop = scroller.scrollHeight; input.focus({ preventScroll: true }); }
  }

  fab.addEventListener('click', () => toggle(panel.hidden));
  close.addEventListener('click', () => { toggle(false); fab.focus(); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { toggle(false); fab.focus(); } });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (chat.busy) { chat.stop(); return; }
    const value = input.value.trim();
    if (!value) return;
    input.value = '';
    chat.send(value);
  });

  chat.on((type) => { if (type === 'change') paint(); });
  chat.reset(greeting());
  subscribe((state, changed) => {
    if (!changed.includes('lang')) return;
    if (untouched()) chat.reset(greeting()); else paint();
  });
  paint();
}
