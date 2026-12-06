// The main AI advisor console.
import { Chat, mountChat } from './chat.js';
import { isDemo } from './api.js';
import { getState, setState, subscribe, ORIGINS } from './store.js';
import { t, ctxVars } from './i18n.js';
import { icons } from './icons.js';
import { $, el } from './ui.js';
import { currentChoice, onModelChange, openModelSettings, providerName } from './llmkeys.js';
import { isLocal, onLocalStatus, checkSupport } from './localmodel.js';

const PRESETS = ['leads', 'outreach', 'pricing', 'compliance', 'negotiate'];

export function mountAdvisor() {
  const chat = new Chat('advisor');
  const panel = $('#advisor-app');
  const scroller = $('#advisor-chat');
  const form = $('#advisor-form');
  const input = $('#advisor-input');
  const send = $('#advisor-send');
  const presets = $('#presets');
  const origin = $('#origin-select');

  /* What is actually answering, said plainly above the chat: the on-device model (page data),
     the backend (knowledge base; also when the on-device model was chosen but this browser has no
     WebGPU), or sample replies (demo mode only). */
  const kb = $('#advisor-kb');
  const badge = $('#demo-badge');
  let localOk = true;
  const paintSource = () => {
    const onDevice = isLocal(currentChoice()) && localOk;
    const sample = !onDevice && isDemo();
    kb.lastChild.textContent = t(sample ? 'advisor.kbSample' : onDevice ? 'advisor.kbLocal' : 'advisor.kb');
    kb.classList.toggle('is-sample', sample);
    badge.hidden = !sample;
  };
  checkSupport().then(({ ok }) => { localOk = ok; paintSource(); });
  onModelChange(paintSource);
  paintSource();

  /* Model chip: shows which model answers, opens the key settings */
  const chip = $('#model-chip');
  const paintChip = (status) => {
    const choice = currentChoice();
    const loading = isLocal(choice) && status?.phase === 'loading' && status.model === choice;
    const label = loading ? t('local.chipLoading', { n: Math.round(status.progress * 100) }) : t('llm.chip', { name: providerName(choice) });
    chip.replaceChildren(el('span', 'modelchip__dot'), el('span', '', label));
    chip.classList.toggle('is-own', !isLocal(choice));
    chip.classList.toggle('is-loading', loading);
    chip.title = t('llm.title');
  };
  chip.addEventListener('click', openModelSettings);
  onModelChange(() => paintChip());
  onLocalStatus(paintChip);
  paintChip();

  const promptsFor = () => { const { market, mode } = getState(); return t(`prompts.${market}_${mode}`); };

  const view = mountChat(scroller, chat, {
    empty(box) {
      const mark = el('div', 'chat__mark');
      mark.innerHTML = icons.sail;
      const chips = el('div', 'chips chips--center');
      chips.append(...promptsFor().map((prompt) => {
        const chip = el('button', 'chip', prompt);
        chip.type = 'button';
        chip.addEventListener('click', () => chat.send(prompt));
        return chip;
      }));
      box.append(mark, el('h3', 'serif', t('advisor.emptyTitle')), el('p', '', t('advisor.emptySub')), el('p', 'chat__ctx', t('advisor.emptyCtx', ctxVars())), chips);
    },
  });

  /* Composer */
  const grow = () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 168)}px`; };
  const paintSend = () => {
    send.innerHTML = chat.busy ? icons.stop : icons.arrowUp;
    send.setAttribute('aria-label', t(chat.busy ? 'advisor.stop' : 'advisor.send'));
    send.classList.toggle('is-stop', chat.busy);
  };
  const submit = () => {
    if (chat.busy) { chat.stop(); return; }
    const value = input.value.trim();
    if (!value) return;
    input.value = '';
    grow();
    chat.send(value);
  };
  input.addEventListener('input', grow);
  input.addEventListener('keydown', (e) => {
    // Enter sends, Shift+Enter breaks the line. Never send while an IME is composing (中文输入).
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); submit(); }
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
  chat.on((type) => { if (type === 'change') paintSend(); });
  paintSend();

  /* Sidebar */
  const renderSide = () => {
    presets.replaceChildren(...PRESETS.map((id) => {
      const btn = el('button', 'preset');
      btn.type = 'button';
      btn.innerHTML = `<span></span>${icons.arrowRight}`;
      btn.firstChild.textContent = t(`advisor.presets.${id}.label`);
      btn.addEventListener('click', () => chat.send(t(`advisor.presets.${id}.prompt`, ctxVars())));
      return btn;
    }));
    origin.replaceChildren(...ORIGINS.map((value) => {
      const opt = el('option', '', t(`ctx.${value}`));
      opt.value = value;
      return opt;
    }));
    origin.value = getState().origin;
  };
  origin.addEventListener('change', () => setState({ origin: origin.value }));
  $('#new-chat').addEventListener('click', () => { chat.reset(); input.focus({ preventScroll: true }); });

  renderSide();
  subscribe((state, changed) => {
    if (changed.includes('lang')) { renderSide(); paintSend(); paintChip(); paintSource(); }
    if (changed.includes('origin')) origin.value = state.origin;
    if (changed.some((k) => k === 'lang' || k === 'market' || k === 'mode')) view.refresh();
  });

  // On a short screen the console can be taller than the window: line up its bottom (the input).
  const reveal = () => panel.scrollIntoView({ behavior: 'smooth', block: panel.offsetHeight > window.innerHeight - 92 ? 'end' : 'center' });

  return {
    // Bring the console into view and ask on the user's behalf (hero bar, chips).
    // Focus follows the question into the conversation (a div: no phone keyboard pops up).
    ask(text, opts) { reveal(); chat.send(text, opts); scroller.focus({ preventScroll: true }); },
    // Continue an inline quick-ask exchange here.
    adopt(messages) { chat.adopt(messages); reveal(); input.focus({ preventScroll: true }); },
    focus() { reveal(); input.focus({ preventScroll: true }); },
  };
}
