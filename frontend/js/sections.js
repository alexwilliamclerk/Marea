// Content sections that react to language / market / model: hero, markets,
// playbook and the feature strip.
import { getState, subscribe } from './store.js';
import { t, ctxVars } from './i18n.js';
import { icons } from './icons.js';
import { $, el, swap } from './ui.js';
import { createQuickAsk } from './quickask.js';

const comboKey = () => { const { market, mode } = getState(); return `${market}_${mode}`; };

/* ───────── Hero ───────── */

export function mountHero({ advisor }) {
  const form = $('#hero-ask');
  const input = form.querySelector('input');
  const chips = $('#hero-chips');

  const render = () => {
    input.placeholder = t('hero.placeholder', ctxVars());
    chips.replaceChildren(...t(`prompts.${comboKey()}`).map((prompt) => {
      const chip = el('button', 'chip', prompt);
      chip.type = 'button';
      chip.addEventListener('click', () => advisor.ask(prompt));
      return chip;
    }));
    swap(chips);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) { input.focus(); return; }
    input.value = '';
    input.blur();
    advisor.ask(value);
  });

  render();
  subscribe(render);
}

/* ───────── Markets ───────── */

export function mountMarkets({ advisor }) {
  const intro = $('#market-intro');
  const facts = $('#market-facts');
  const quick = $('#market-quick');

  let quickApi = null;   // the inline ask bar; stopped before it is replaced
  const render = (state, changed = ['market', 'mode', 'lang']) => {
    const { market, mode } = getState();
    const data = t(`markets.${market}`);

    if (changed.includes('market') || changed.includes('lang')) {
      $('#market-name').textContent = data.name;
      // The local-language name is only shown when it differs from the one above.
      $('#market-local').textContent = data.local !== data.name ? data.local : '';
      $('#market-blurb').textContent = data.blurb;
      swap(intro);
      quickApi?.destroy();
      quickApi = createQuickAsk(quick, {
        label: t('markets.quickTitle', ctxVars()),
        placeholder: t('markets.quickPlaceholder'),
        onContinue: advisor.adopt,
      });
    }

    facts.replaceChildren(...data.facts[mode].map(([k, v]) => {
      const row = el('div');
      row.append(el('dt', '', k), el('dd', '', v));
      return row;
    }));
    swap(facts);
  };

  render();
  subscribe((state, changed) => {
    if (changed.some((k) => k === 'market' || k === 'mode' || k === 'lang')) render(state, changed);
  });
}

/* ───────── Playbook ───────── */

export function mountPlaybook({ advisor }) {
  const list = $('#steps');

  let quicks = [];   // inline ask bars opened under the steps; stopped when the steps are redrawn
  const render = () => {
    quicks.forEach((q) => q.destroy());
    quicks = [];
    const { mode } = getState();
    const vars = ctxVars();
    const steps = t(`playbook.${mode}`);
    const notes = t(`playbook.notes.${comboKey()}`);

    list.replaceChildren(...steps.map((step, i) => {
      const item = el('li', 'step');
      const main = el('div', 'step__main');

      const note = el('p', 'step__note');
      note.append(el('span', 'tag', t('playbook.localTag', vars)), el('span', '', notes[i]));

      const ask = el('button', 'link step__ask');
      ask.type = 'button';
      ask.setAttribute('aria-expanded', 'false');
      ask.innerHTML = `<span></span>${icons.arrowRight}`;
      ask.firstChild.textContent = t('playbook.ask');

      // The inline AI bar is created on demand, pre-filled with a question about this step.
      const slot = el('div', 'step__quick');
      slot.hidden = true;
      let quick = null;
      ask.addEventListener('click', () => {
        const open = slot.hidden;
        slot.hidden = !open;
        ask.setAttribute('aria-expanded', String(open));
        if (open && !quick) {
          quick = createQuickAsk(slot, {
            prefill: t('playbook.askTemplate', { ...vars, step: step.title }),
            topic: i,
            onContinue: advisor.adopt,
          });
          quicks.push(quick);
        }
        if (open) quick.focus();
      });

      const head = el('div', 'step__head');
      head.append(el('h3', 'step__title', step.title), ask);
      main.append(head, el('p', 'step__desc', step.desc), note, slot);
      item.append(el('span', 'step__n', String(i + 1).padStart(2, '0')), main);
      // Steps settle in one after another when the route changes.
      item.classList.add('is-swapping');
      item.style.animationDelay = `${i * 70}ms`;
      return item;
    }));
  };

  render();
  subscribe((state, changed) => {
    if (changed.some((k) => k === 'market' || k === 'mode' || k === 'lang')) render();
  });
}

/* ───────── Feature strip ───────── */

export function mountFeatures() {
  const host = $('#features');
  const render = () => {
    host.replaceChildren(...t('features.items').map((item, i) => {
      const node = el('article', 'feature');
      node.append(el('span', 'feature__n', String(i + 1).padStart(2, '0')), el('h3', '', item.title), el('p', '', item.text));
      return node;
    }));
  };
  render();
  subscribe((state, changed) => { if (changed.includes('lang')) render(); });
}
