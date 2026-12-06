// Inline single-question AI bar, placed where a question naturally comes up
// (market overview, each playbook step). The answer appears in place and can
// be carried over into the full advisor conversation.
import { Chat, mountChat } from './chat.js';
import { icons } from './icons.js';
import { t } from './i18n.js';
import { el } from './ui.js';

export function createQuickAsk(host, { label, placeholder, prefill = '', topic, onContinue }) {
  host.replaceChildren();
  const chat = new Chat('quick');

  const form = el('form', 'quick__form');
  form.autocomplete = 'off';
  const icon = el('span', 'quick__icon');
  icon.innerHTML = icons.sparkle;
  const tag = el('span', 'quick__label', label);
  const input = el('input', 'quick__input');
  input.type = 'text';
  input.enterKeyHint = 'send';
  input.placeholder = placeholder || '';
  input.value = prefill;
  input.setAttribute('aria-label', label || placeholder || t('hero.send'));
  const send = el('button', 'quick__send');
  send.type = 'submit';
  send.setAttribute('aria-label', t('hero.send'));
  form.append(icon, ...(label ? [tag] : []), input, send);

  const body = el('div', 'quick__body');
  body.hidden = true;
  const scroller = el('div', 'chat chat--inline');
  scroller.setAttribute('role', 'log');
  scroller.setAttribute('aria-live', 'polite');
  const foot = el('div', 'quick__foot');
  const more = el('button', 'link');
  more.type = 'button';
  more.innerHTML = `<span></span>${icons.arrowRight}`;
  more.firstChild.textContent = t('advisor.continue');
  foot.append(more);
  body.append(scroller, foot);
  host.append(form, body);

  mountChat(scroller, chat);

  const paint = () => {
    send.innerHTML = chat.busy ? icons.stop : icons.arrowUp;
    send.setAttribute('aria-label', t(chat.busy ? 'advisor.stop' : 'hero.send'));
    const answered = chat.messages.some((m) => m.role === 'assistant' && m.status === 'done' && m.content);
    foot.hidden = chat.busy || !answered;
  };
  chat.on((type) => { if (type === 'change') paint(); });
  paint();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (chat.busy) { chat.stop(); return; }
    const value = input.value.trim();
    if (!value) { input.focus(); return; }
    input.value = '';
    body.hidden = false;
    chat.reset();
    chat.send(value, { topic });
  });

  more.addEventListener('click', () => {
    onContinue?.(chat.messages);
    chat.reset();
    body.hidden = true;
  });

  // Opened under a step low on the screen: bring the bar into view (smooth, or instant with reduced motion).
  return { focus: () => { input.focus({ preventScroll: true }); host.scrollIntoView({ block: 'nearest' }); }, destroy: () => chat.stop() };
}
