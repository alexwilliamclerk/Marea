// Start-up shared by the profile and plan pages: language, top bar, sign-in dialog, support bot.
import { getState, subscribe } from './store.js';
import { t, applyI18n, syncDocumentLang } from './i18n.js';
import { hydrateIcons } from './icons.js';
import { toast } from './ui.js';
import { mountHeader } from './header.js';
import { mountAuth } from './auth.js';
import { mountSupport } from './support.js';

// titleKey: the page's own <title>, kept in step with the language.
export function mountShell({ titleKey }) {
  const paint = () => {
    syncDocumentLang();
    applyI18n();
    document.title = t(titleKey);
  };
  paint();
  hydrateIcons();
  subscribe((state, changed) => { if (changed.includes('lang')) paint(); });

  const auth = mountAuth();
  mountHeader({ openAuth: auth.open });
  mountSupport();

  // Any element with data-auth="login|register" opens the dialog.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-auth]');
    if (!trigger) return;
    if (getState().user) { toast(t('toast.signedIn')); return; }
    auth.open(trigger.dataset.auth);
  });

  return { auth };
}

// A slim notice for visitors who are not signed in; hidden for everyone else.
export function mountGuestNote(node) {
  const paint = () => { node.hidden = Boolean(getState().user); };
  paint();
  subscribe((state, changed) => { if (changed.includes('user')) paint(); });
}
