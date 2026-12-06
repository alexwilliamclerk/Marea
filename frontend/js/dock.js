// On-page dock: a capsule floating at the right edge of wide screens (≥ 1100 px) with one button
// per section of the page — an icon, a short name under it, the full name on hover — and the
// section in view filled in. Sections are the elements in <main> with data-toc="<locale key>",
// static or drawn later by a page script. Fewer than two: no dock. Phones use the top bar's menu.
import { subscribe } from './store.js';
import { t } from './i18n.js';
import { el } from './ui.js';
import { icons } from './icons.js';

// Section key → icon. Keys not listed get a plain dot.
const ICON = {
  'nav.markets': 'globe', 'rail.tocGba': 'gba_sea', 'nav.playbook': 'route', 'rail.tocPeers': 'people', 'rail.tocAdvisor': 'chat',
  'plan.toc.score': 'gauge', 'plan.toc.gba': 'gba_sea', 'plan.toc.peers': 'people', 'plan.toc.zhihu': 'quote',
  'plan.toc.where': 'map', 'plan.toc.stages': 'flag', 'plan.toc.leads': 'contact',
  'profile.group.product': 'box', 'profile.group.route': 'route', 'profile.group.stage': 'flag',
  'profile.group.compete': 'gauge', 'profile.group.extra': 'note',
  'peers.tocClosest': 'people', 'peers.tocZhihu': 'quote', 'peers.tocAll': 'grid',
  'regions.toc.map': 'map', 'regions.toc.policies': 'doc',
};
const wide = window.matchMedia('(min-width: 1100px)');

export function mountDock() {
  if (document.getElementById('dock')) return;
  const main = document.querySelector('main');
  if (!main) return;
  const dock = el('nav', 'dock');
  dock.id = 'dock';
  dock.hidden = true;
  document.body.append(dock);

  let nodes = [];
  let buttons = [];

  function render() {
    nodes = [...main.querySelectorAll('[data-toc]')].filter((n) => n.id && !n.hidden);
    const short = t('dock.short');
    dock.setAttribute('aria-label', t('dock.label'));
    buttons = nodes.map((node) => {
      const key = node.dataset.toc;
      const full = t(key);
      const a = el('a', 'dock__item');
      a.href = `#${node.id}`;
      a.title = full;
      a.setAttribute('aria-label', full);
      const icon = el('span', 'dock__icon');
      icon.innerHTML = icons[ICON[key]] || icons.dot;
      a.append(icon, el('span', 'dock__text', (short && typeof short === 'object' && short[key]) || full));
      return a;
    });
    dock.replaceChildren(...buttons);
    dock.hidden = nodes.length < 2;
    document.documentElement.classList.toggle('has-dock', !dock.hidden);
    spy();
  }

  // The section whose top has passed 35% of the screen is the one being read.
  let ticking = false;
  function spy() {
    ticking = false;
    if (!nodes.length) return;
    const line = window.innerHeight * 0.35;
    let current = -1;
    nodes.forEach((node, i) => { if (node.getBoundingClientRect().top <= line) current = i; });
    // The first section is already in view on a short page head (profile, plan).
    if (current === -1 && nodes[0].getBoundingClientRect().top < window.innerHeight * 0.75) current = 0;
    // At the very bottom the last section may be too short to reach the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = nodes.length - 1;
    buttons.forEach((a, i) => {
      a.classList.toggle('is-active', i === current);
      if (i === current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (ticking || !wide.matches) return;
    ticking = true;
    requestAnimationFrame(spy);
  }, { passive: true });
  window.addEventListener('load', () => requestAnimationFrame(spy));
  wide.addEventListener('change', () => requestAnimationFrame(spy));

  // Sections drawn or shown later (plan page, home page) join the dock.
  let pending = 0;
  new MutationObserver(() => {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      const now = [...main.querySelectorAll('[data-toc]')].filter((n) => n.id && !n.hidden);
      if (now.length !== nodes.length || now.some((n, i) => n !== nodes[i])) render();
    });
  }).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });

  subscribe((state, changed) => { if (changed.includes('lang')) render(); });
  render();
}
