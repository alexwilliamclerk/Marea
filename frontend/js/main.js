import { getState, subscribe } from './store.js';
import { t, applyI18n, syncDocumentLang } from './i18n.js';
import { hydrateIcons } from './icons.js';
import { mountSea } from './sea.js';
import { mountSegments, mountReveal, toast } from './ui.js';
import { mountHeader } from './header.js';
import { mountHero, mountMarkets, mountPlaybook, mountFeatures } from './sections.js';
import { mountAdvisor } from './advisor.js';
import { mountAuth } from './auth.js';
import { mountSupport } from './support.js';
import { mountHomePeers } from './peers.js';
import { mountHomeGba } from './gba.js';

// Language first, so everything below renders in the right one.
syncDocumentLang();
applyI18n();
hydrateIcons();
subscribe((state, changed) => {
  if (!changed.includes('lang')) return;
  syncDocumentLang();
  applyI18n();
});

mountSea(document.getElementById('sea'));
mountSegments();

const auth = mountAuth();
const advisor = mountAdvisor();

mountHeader({ openAuth: auth.open });
mountHero({ advisor });
mountMarkets({ advisor });
mountPlaybook({ advisor });
mountFeatures();
mountHomePeers(document.getElementById('home-peers'));
mountHomeGba(document.getElementById('home-gba'));
mountSupport();
mountReveal();

// Any element with data-auth="login|register" opens the dialog.
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-auth]');
  if (!trigger) return;
  if (getState().user) { toast(t('toast.signedIn')); advisor.focus(); return; }
  auth.open(trigger.dataset.auth);
});

// A question handed over from the regional overview page ("ask the advisor about this province").
try {
  const handed = sessionStorage.getItem('marea:ask');
  if (handed) {
    sessionStorage.removeItem('marea:ask');
    window.setTimeout(() => advisor.ask(handed), 600);
  }
  // …or a finished inline exchange from the plan page ("continue in the advisor").
  const adopted = sessionStorage.getItem('marea:adopt');
  if (adopted) {
    sessionStorage.removeItem('marea:adopt');
    const messages = JSON.parse(adopted);
    if (Array.isArray(messages)) window.setTimeout(() => advisor.adopt(messages), 600);
  }
} catch { /* private mode, or a malformed hand-over */ }
