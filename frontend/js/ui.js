// Small shared UI pieces: segmented switches, toasts, scroll reveal.
import { getState, setState, subscribe, MARKETS, MODES } from './store.js';
import { t } from './i18n.js';

export const $ = (sel, root = document) => root.querySelector(sel);

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

// Replay the soft "swap" animation when a block's content changes.
export function swap(node) {
  node.classList.remove('is-swapping');
  void node.offsetWidth;
  node.classList.add('is-swapping');
}

/* ───────── Segmented switches bound to the store ───────── */

const SEG_OPTIONS = { market: MARKETS, mode: MODES };

// Every <div class="seg" data-seg="market|mode"> stays in sync with the others.
export function mountSegments(root = document) {
  const segs = [...root.querySelectorAll('[data-seg]')];
  for (const seg of segs) {
    const key = seg.dataset.seg;
    seg.setAttribute('role', 'group');
    for (const value of SEG_OPTIONS[key]) {
      const btn = el('button');
      btn.type = 'button';
      btn.dataset.value = value;
      btn.addEventListener('click', () => setState({ [key]: value }));
      seg.append(btn);
    }
  }
  const render = () => {
    const state = getState();
    for (const seg of segs) {
      const key = seg.dataset.seg;
      const options = SEG_OPTIONS[key];
      seg.style.setProperty('--n', options.length);
      seg.style.setProperty('--i', options.indexOf(state[key]));
      seg.setAttribute('aria-label', t(`ctx.${key}`));
      for (const btn of seg.children) {
        // The switch itself may carry a shorter label than the running text (seg.b2b: "To B").
        const short = t(`seg.${btn.dataset.value}`);
        btn.textContent = short === `seg.${btn.dataset.value}` ? t(`ctx.${btn.dataset.value}`) : short;
        btn.setAttribute('aria-pressed', String(btn.dataset.value === state[key]));
      }
    }
  };
  render();
  subscribe(render);
}

/* ───────── Toasts ───────── */

export function toast(message) {
  const dialog = document.querySelector('dialog[open]');
  let host = $('#toasts');
  if (dialog) {
    host = dialog.querySelector('.toasts');
    if (!host) {
      host = el('div', 'toasts');
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      dialog.append(host);
    }
  }
  const node = el('div', 'toast', message);
  host.append(node);
  setTimeout(() => {
    node.classList.add('is-out');
    node.addEventListener('animationend', () => node.remove(), { once: true });
  }, 3200);
}

/* ───────── Scroll reveal ───────── */

export function mountReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((n) => n.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  items.forEach((n) => io.observe(n));
}
