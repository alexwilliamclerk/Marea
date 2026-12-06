import en from './locales/en.js';
import zh from './locales/zh.js';
import es from './locales/es.js';
import { getState } from './store.js';

const dicts = { en, zh, es };
const HTML_LANG = { en: 'en', zh: 'zh-CN', es: 'es' };

const lookup = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));

// t('hero.title') → string, or the raw array / object for structured content.
export function t(key, vars) {
  const value = lookup(dicts[getState().lang], key) ?? lookup(en, key) ?? key;
  return typeof value === 'string' && vars ? fill(value, vars) : value;
}

// Localised names of the current market and model, for {market} / {mode} slots.
export function ctxVars() {
  const { market, mode } = getState();
  return { market: t(`ctx.${market}`), mode: t(`ctx.${mode}`) };
}

export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  // Dictionary strings are authored by us, so the few that carry <em>/<br> are safe to inject.
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

let zhFontLoaded = false;
export function syncDocumentLang() {
  const { lang } = getState();
  document.documentElement.lang = HTML_LANG[lang];
  document.title = t('meta.title');
  if (lang === 'zh' && !zhFontLoaded) {
    // The Chinese display face is only fetched when it is needed.
    zhFontLoaded = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'css/fonts-zh.css';
    document.head.append(link);
  }
}
