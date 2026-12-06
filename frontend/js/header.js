// Top bar: the site's pages, language switch, account area, mobile menu. Also starts the on-page
// dock at the right edge (js/dock.js).
import { getState, setState, subscribe, LANGS } from './store.js';
import { t } from './i18n.js';
import { $, el, toast } from './ui.js';
import { openModelSettings } from './llmkeys.js';
import { mountDock } from './dock.js';
import { loadRecord } from './planstore.js';
import { buildPlan } from './plantemplate.js';

// The same six destinations on every page; "Advisor" is a section of the home page.
const PAGES = [
  { key: 'home', href: 'index.html', label: 'nav.home' },
  { key: 'profile', href: 'profile.html', label: 'nav.profile' },
  { key: 'plan', href: 'plan.html', label: 'nav.plan' },
  { key: 'peers', href: 'peers.html', label: 'nav.peers' },
  { key: 'regions', href: 'regions.html', label: 'nav.regions' },
  { key: 'advisor', href: 'index.html#advisor', label: 'nav.advisor' },
];
function currentPage() {
  const file = location.pathname.split('/').pop() || 'index.html';
  return PAGES.find((p) => p.href === file)?.key || 'home';
}

const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => [...w][0] || '').join('').toUpperCase() || '·';

export function mountHeader({ openAuth }) {
  const header = $('#header');
  const nav = $('#nav');
  const menuBtn = $('#menu-btn');
  const account = $('#account');
  const page = currentPage();

  /* Pages: the current one marked; "My plan" shows how many tasks are ticked. */
  let progress = null;
  const paintCount = () => {
    const count = nav.querySelector('.nav__count');
    if (count) count.textContent = progress ? `${progress.done}/${progress.total}` : '';
  };
  const renderNav = () => {
    nav.setAttribute('aria-label', t('rail.pages'));
    nav.replaceChildren(...PAGES.map((p) => {
      const a = el('a');
      // On the home page, "#advisor" scrolls instead of reloading (and losing the conversation).
      a.href = page === 'home' && p.href.startsWith('index.html#') ? p.href.slice('index.html'.length) : p.href;
      a.dataset.key = p.key;
      a.append(el('span', 'nav__text', t(p.label)));
      if (p.key === page) a.setAttribute('aria-current', 'page');
      if (p.key === 'plan') a.append(el('span', 'nav__count'));
      return a;
    }));
    paintCount();
  };
  const loadProgress = async () => {
    try {
      const record = await loadRecord();
      const plan = record?.profile && (record.plan || buildPlan(record.profile));
      const tasks = plan ? plan.phases.flatMap((ph) => ph.tasks) : [];
      progress = plan ? { done: tasks.filter((task) => record.done[task.id]).length, total: tasks.length } : null;
    } catch { progress = null; }
    paintCount();
  };
  renderNav();
  loadProgress();
  // The plan page announces ticks, and the profile page a saved profile, so the count moves at once.
  window.addEventListener('marea:progress', (e) => { progress = e.detail; paintCount(); });
  window.addEventListener('marea:profile', loadProgress);
  mountDock();

  /* Centre the links on the page when there is room for equal space on both sides (the wider of the
     wordmark and the buttons); otherwise they take the room between the two (css/layout.css). */
  const inner = header.querySelector('.header__inner');
  const brand = header.querySelector('.brand');
  const actions = header.querySelector('.header__actions');
  let fitFrame = 0;
  const fitNav = () => {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(() => {
      const links = nav.querySelectorAll('a');
      if (!links.length || getComputedStyle(nav).position === 'absolute') { header.classList.remove('header--centred'); return; }   // phone menu
      const linksW = links[links.length - 1].getBoundingClientRect().right - links[0].getBoundingClientRect().left;
      const gap = parseFloat(getComputedStyle(inner).columnGap) || 0;
      const side = Math.max(brand.getBoundingClientRect().width, actions.getBoundingClientRect().width);
      header.classList.toggle('header--centred', linksW + 2 * side + 2 * gap <= inner.clientWidth);
    });
  };
  if ('ResizeObserver' in window) new ResizeObserver(fitNav).observe(inner);
  window.addEventListener('resize', fitNav);
  document.fonts?.ready.then(fitNav);

  /* Frosted bar once the page has moved */
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Language */
  const langButtons = [...$('#lang').querySelectorAll('button')];
  langButtons.forEach((btn) => btn.addEventListener('click', () => {
    if (LANGS.includes(btn.dataset.lang)) setState({ lang: btn.dataset.lang });
  }));
  const paintLang = () => langButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === getState().lang)));

  /* Account */
  let menu = null;
  const closeMenu = () => { menu?.remove(); menu = null; account.querySelector('.avatar')?.setAttribute('aria-expanded', 'false'); };
  const renderAccount = () => {
    closeMenu();
    const { user } = getState();
    if (!user) {
      const login = el('button', 'account__login', t('nav.login'));
      login.type = 'button';
      login.addEventListener('click', () => openAuth('login'));
      const start = el('button', 'btn btn--primary btn--sm', t('nav.start'));
      start.type = 'button';
      start.addEventListener('click', () => openAuth('register'));
      account.replaceChildren(login, start);
      return;
    }
    const avatar = el('button', 'avatar', initials(user.name));
    avatar.type = 'button';
    avatar.setAttribute('aria-haspopup', 'menu');
    avatar.setAttribute('aria-expanded', 'false');
    avatar.setAttribute('aria-label', user.name);
    avatar.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menu) { closeMenu(); return; }
      menu = el('div', 'menu');
      menu.setAttribute('role', 'menu');
      const who = el('div', 'menu__who');
      who.append(el('strong', '', user.name), el('span', '', user.company ? `${user.company} · ${user.email}` : user.email));
      const out = el('button', 'menu__item menu__item--out', t('nav.logout'));
      out.type = 'button';
      out.setAttribute('role', 'menuitem');
      out.addEventListener('click', () => { setState({ user: null, token: null }); toast(t('toast.bye')); });
      const links = [['profile.html', 'nav.profile'], ['plan.html', 'nav.plan']].map(([href, key]) => {
        const link = el('a', 'menu__item', t(key));
        link.href = href;
        link.setAttribute('role', 'menuitem');
        return link;
      });
      const model = el('button', 'menu__item', t('llm.menu'));
      model.type = 'button';
      model.setAttribute('role', 'menuitem');
      model.addEventListener('click', () => { closeMenu(); openModelSettings(); });
      menu.append(who, ...links, model, out);
      account.append(menu);
      avatar.setAttribute('aria-expanded', 'true');
    });
    account.replaceChildren(avatar);
  };
  // A tap outside closes either menu; Escape closes them and, for the page menu, returns focus to its button.
  document.addEventListener('click', (e) => {
    if (menu && !menu.contains(e.target)) closeMenu();
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeMenu();
    if (nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* Mobile menu */
  function setMenu(open, { focus = false } = {}) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open && focus) nav.querySelector('a')?.focus({ preventScroll: true });
  }
  // From the keyboard (detail 0) focus moves into the menu; a tap leaves it where it is.
  menuBtn.addEventListener('click', (e) => setMenu(!nav.classList.contains('is-open'), { focus: e.detail === 0 }));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  /* On the home page, "Advisor" lights up while its section is in view */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const link = nav.querySelector(`a[href="#${entry.target.id}"]`);
        link?.classList.toggle('is-active', entry.isIntersecting);
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    nav.querySelectorAll('a[href^="#"]').forEach((a) => { const target = $(a.getAttribute('href')); if (target) io.observe(target); });
  }

  paintLang();
  renderAccount();
  fitNav();
  subscribe((state, changed) => {
    if (changed.includes('lang')) { paintLang(); renderAccount(); renderNav(); }
    if (changed.includes('user')) { renderAccount(); loadProgress(); }
    if (changed.includes('lang') || changed.includes('user')) fitNav();
  });
}
