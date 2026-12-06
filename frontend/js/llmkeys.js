// "Model & API key": who answers the advisor.
//
//   On-device (default): a small open model running in this browser (js/localmodel.js).
//     Free, no key, nothing leaves the device.
//   Your own API key: one of the major providers. The key is kept in this browser
//     (localStorage) and sent only to Marea's own backend (config.apiBase) with each question,
//     as `llm: { provider, model, key }`. The page never calls a provider itself. See README.
import { config } from './config.js';
import { subscribe } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { el, toast } from './ui.js';
import { LOCAL_MODELS, isLocal, checkSupport, loadModel, localStatus, onLocalStatus, downloadLabel, isDownloaded, stepKey } from './localmodel.js';
import { SOURCES, preferredWeights, setPreferredWeights } from './mirrors.js';
import { zhihuStatus, zhihuToken, setZhihuToken, onZhihuChange } from './zhihuapi.js';

export const PROVIDERS = ['openai', 'anthropic', 'google', 'xai', 'deepseek', 'moonshot', 'qwen'];
const LOCALS = Object.keys(LOCAL_MODELS);
// 知乎直答: answered by Zhihu's own engine through Marea's backend, with the backend's Zhihu Access
// Secret (config.env) or the visitor's own Zhihu / 看山 token, typed in here (js/zhihuapi.js keeps it
// in this browser and sends it only to the backend). Needs the backend, so not in demo mode.
export const ZHIDA = 'zhida';
const ZHIDA_MODELS = ['zhida-fast-1p5', 'zhida-thinking-1p5', 'zhida-agent'];
let zhihuOn = false;       // the backend can reach Zhihu: its own secret, or the visitor's token
let zhihuServer = false;   // with its own secret, so the visitor's token is optional
const refreshZhihu = () => zhihuStatus().then((s) => {
  zhihuOn = Boolean(s.enabled);
  zhihuServer = s.source === 'server';
  render();
});
refreshZhihu();
onZhihuChange(refreshZhihu);
// The backend accepts 8–512 visible ASCII characters (backend/app/services/zhihu.py clean_token).
const TOKEN_OK = /^[\x21-\x7e]{8,512}$/;
const DEFAULT_CHOICE = 'local-small';

const KEY = 'marea:llm:v1';
const read = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    const keys = raw.keys && typeof raw.keys === 'object' ? raw.keys : {};
    const ok = LOCALS.includes(raw.active) || raw.active === ZHIDA || (PROVIDERS.includes(raw.active) && keys[raw.active]?.key);
    return { active: ok ? raw.active : DEFAULT_CHOICE, keys };
  } catch { return { active: DEFAULT_CHOICE, keys: {} }; }
};
const write = (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ } };

const subs = new Set();
export const onModelChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };
const changed = () => subs.forEach((fn) => fn());

export const providerName = (id) => (isLocal(id) ? t('llm.localName', { name: LOCAL_MODELS[id].name }) : t(`llm.providers.${id}`));
export const zhidaReady = () => zhihuOn;

// 'local-small' | 'local-large' | a provider id with a saved key.
export const currentChoice = () => read().active;

// What goes to the backend with a chat request: only when the visitor chose their own key.
export function activeModel() {
  const { active, keys } = read();
  if (isLocal(active)) return null;
  if (active === ZHIDA) return { provider: ZHIDA, model: ZHIDA_MODELS.includes(keys[ZHIDA]?.model) ? keys[ZHIDA].model : ZHIDA_MODELS[0] };
  const entry = keys[active];
  return entry?.key ? { provider: active, model: entry.model || '', key: entry.key } : null;
}

// Enough of a key to recognise it, never the whole thing.
const masked = (key) => (key.length > 10 ? `${key.slice(0, 4)}…${key.slice(-4)}` : '••••');

/* ───────── Dialog ───────── */

let dialog = null;
let render = () => {};

function textField(name, { label, optional, value, placeholder, secret, onInput }) {
  const wrap = el('label', 'field');
  wrap.dataset.field = name;
  const head = el('span', 'field__label', label);
  if (optional) head.append(el('em', 'field__opt', t('profile.optional')));
  const box = el('span', 'field__box');
  const input = el('input');
  input.name = name;
  input.type = secret ? 'password' : 'text';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.value = value;
  input.placeholder = placeholder;
  input.addEventListener('input', () => { onInput(input.value); wrap.classList.remove('is-invalid'); wrap.querySelector('.field__error').textContent = ''; });
  box.append(input);
  if (secret) {
    const toggle = el('button', 'field__toggle', t('auth.show'));
    toggle.type = 'button';
    toggle.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      toggle.textContent = t(show ? 'auth.hide' : 'auth.show');
    });
    box.append(toggle);
  }
  wrap.append(head, box, el('span', 'field__error'));
  return wrap;
}

function fieldError(form, name, message) {
  const wrap = form.querySelector(`[data-field="${name}"]`);
  wrap.classList.add('is-invalid');
  wrap.querySelector('.field__error').textContent = message;
  wrap.querySelector('input').focus();
}

function mount() {
  dialog = el('dialog', 'auth llm');
  dialog.setAttribute('aria-labelledby', 'llm-title');
  document.body.append(dialog);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  let chosen = DEFAULT_CHOICE;
  let draft = { key: '', model: '' };
  let stopWatching = () => {};   // the on-device status subscription of the current render

  render = ({ opening = false } = {}) => {
    stopWatching();
    stopWatching = () => {};
    const data = read();
    const local = isLocal(chosen);
    const saved = local ? null : data.keys[chosen];

    const close = el('button', 'auth__close');
    close.type = 'button';
    close.innerHTML = icons.close;
    close.setAttribute('aria-label', t('a11y.close'));
    close.addEventListener('click', () => dialog.close());

    const brand = el('div', 'auth__brand');
    const mark = el('span', 'auth__mark');
    mark.innerHTML = icons.sail;
    brand.append(mark, el('span', 'brand__name', 'Marea'));

    const head = el('header', 'auth__head');
    const title = el('h2', 'auth__title', t('llm.title'));
    title.id = 'llm-title';
    head.append(title, el('p', 'auth__sub', t('llm.sub')));

    const tile = (id, label, note) => {
      const btn = el('button', 'llm__tile');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(chosen === id));
      btn.append(el('strong', '', label));
      if (note) btn.append(el('span', '', note));
      btn.addEventListener('click', () => {
        chosen = id;
        draft = { key: '', model: (!isLocal(id) && read().keys[id]?.model) || '' };
        render();
        const target = isLocal(id) || id === ZHIDA ? dialog.querySelector('.llm__tile[aria-pressed="true"]') : dialog.querySelector('input[name="key"]');
        target?.focus();
      });
      return btn;
    };
    const noteFor = (id) => (data.active === id ? t('llm.inUse') : (!isLocal(id) && data.keys[id]?.key) ? t('llm.saved') : '');

    const localTiles = el('div', 'llm__providers llm__providers--local');
    for (const id of LOCALS) {
      const extra = `${id === DEFAULT_CHOICE ? t('llm.localFast') : t('llm.localBetter')} · ${downloadLabel(id)}`;
      localTiles.append(tile(id, providerName(id), [noteFor(id), extra].filter(Boolean).join(' · ')));
    }
    const keyTiles = el('div', 'llm__providers');
    for (const id of PROVIDERS) keyTiles.append(tile(id, providerName(id), noteFor(id)));

    const groupLocal = el('div', 'field');
    groupLocal.append(el('span', 'field__label', t('llm.groupLocal')), localTiles);
    const zhTiles = el('div', 'llm__providers llm__providers--zhihu');
    const zhNote = config.mock ? t('llm.zhidaOff') : zhihuOn ? (noteFor(ZHIDA) || t('llm.zhidaNote')) : t('llm.zhidaNeedToken');
    const zhTile = tile(ZHIDA, providerName(ZHIDA), zhNote);
    zhTile.disabled = Boolean(config.mock);
    zhTiles.append(zhTile);
    const groupZhihu = el('div', 'field');
    groupZhihu.append(el('span', 'field__label', t('llm.groupZhihu')), zhTiles);
    const groupKey = el('div', 'field');
    groupKey.append(el('span', 'field__label', t('llm.groupKey')), keyTiles);

    const form = el('form', 'auth__form');
    form.noValidate = true;
    form.autocomplete = 'off';
    form.append(groupLocal, groupZhihu, groupKey);

    if (chosen === ZHIDA) {
      // Which Zhihu engine: fast, deep thinking, or the agent that searches and reads more.
      const info = el('div', 'llm__local');
      const seg = el('div', 'seg seg--sm seg--block');
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', t('llm.zhidaModel'));
      seg.style.setProperty('--n', ZHIDA_MODELS.length);
      const current = () => (ZHIDA_MODELS.includes(draft.model) ? draft.model : (read().keys[ZHIDA]?.model || ZHIDA_MODELS[0]));
      const paintSeg = () => {
        seg.style.setProperty('--i', ZHIDA_MODELS.indexOf(current()));
        for (const btn of seg.children) btn.setAttribute('aria-pressed', String(btn.dataset.value === current()));
      };
      for (const value of ZHIDA_MODELS) {
        const btn = el('button', '', t(`llm.zhidaModels.${value}`));
        btn.type = 'button';
        btn.dataset.value = value;
        btn.addEventListener('click', () => { draft.model = value; paintSeg(); });
        seg.append(btn);
      }
      paintSeg();
      const field = el('div', 'llm__source');
      field.append(el('span', 'field__label', t('llm.zhidaModel')), seg);
      // The visitor's own Zhihu / 看山 token: needed unless the backend has its own secret.
      const savedToken = zhihuToken();
      const tokenField = textField('zhtoken', {
        label: t('llm.zhihuToken'), optional: zhihuServer || Boolean(savedToken), value: draft.token || '', secret: true,
        placeholder: savedToken ? t('llm.keyKeep', { key: masked(savedToken) }) : t('llm.zhihuTokenHint'),
        onInput: (v) => { draft.token = v; },
      });
      info.append(el('p', 'llm__about', t('llm.zhidaAbout')), field, tokenField, el('p', 'fineprint', t(zhihuServer ? 'llm.zhihuTokenServer' : 'llm.zhihuTokenNote')));
      form.append(info);
    } else if (local) {
      // Three facts, one status line with its action, and where the files come from.
      const spec = LOCAL_MODELS[chosen];
      const info = el('div', 'llm__local');

      const specs = el('dl', 'llm__specs');
      for (const [label, value] of [[t('llm.specDownload'), downloadLabel(chosen)], [t('llm.specMemory'), `${spec.vramGB} GB`], [t('llm.specBrowser'), 'Chrome · Edge']]) {
        const item = el('div');
        item.append(el('dt', '', label), el('dd', '', value));
        specs.append(item);
      }

      const row = el('div', 'llm__row');
      const status = el('p', 'llm__status');
      const dot = el('i');
      const statusText = el('span');
      status.append(dot, statusText);
      const action = el('button', 'btn btn--ghost btn--sm');
      action.type = 'button';
      action.addEventListener('click', () => { loadModel(chosen).catch((err) => console.error('[marea] on-device model failed to load:', err)); });
      row.append(status, action);
      const bar = el('div', 'llm__bar');
      const fill = el('i');
      bar.append(fill);

      // Download source: automatic, or one fixed mirror.
      const sourceField = el('div', 'llm__source');
      const options = ['auto', ...Object.keys(SOURCES.weights)];
      const seg = el('div', 'seg seg--sm seg--block');
      seg.setAttribute('role', 'group');
      seg.setAttribute('aria-label', t('llm.sourceLabel'));
      seg.style.setProperty('--n', options.length);
      const paintSeg = () => {
        const current = preferredWeights();
        seg.style.setProperty('--i', options.indexOf(current));
        for (const btn of seg.children) btn.setAttribute('aria-pressed', String(btn.dataset.value === current));
      };
      for (const value of options) {
        const btn = el('button', '', t(`llm.sourceShort.${value}`));
        btn.type = 'button';
        btn.dataset.value = value;
        btn.title = value === 'auto' ? t('llm.sourceAutoHint') : t(`llm.sources.${value}`);
        btn.addEventListener('click', () => { setPreferredWeights(value); paintSeg(); });
        seg.append(btn);
      }
      paintSeg();
      sourceField.append(el('span', 'field__label', t('llm.sourceLabel')), seg);

      let downloaded = false;
      let supported = true;
      const paint = (s = localStatus()) => {
        const mine = s.model === chosen;
        const phase = !supported ? 'unsupported'
          : mine && s.phase === 'loading' ? 'loading'
          : mine && s.phase === 'ready' ? 'ready'
          : mine && s.phase === 'error' ? 'error'
          : downloaded ? 'downloaded' : 'missing';
        status.dataset.phase = phase;
        const from = mine && s.source ? t('llm.fromSource', { name: t(`llm.sourceShort.${s.source}`) }) : '';
        // Reading the cache or preparing the GPU programs is not a download: no "from" mirror then.
        const step = phase === 'loading' ? stepKey(s.step, '') : '';
        statusText.textContent = phase === 'loading' ? t(step || 'llm.stLoading', { n: Math.round((s.progress || 0) * 100) }) + (step ? '' : from)
          : phase === 'ready' ? t('llm.stReady') + from
          // A full GPU or disk has its own advice; a failed download keeps the network hint.
          : phase === 'error' ? t(s.reason === 'gpu' || s.reason === 'disk' ? `local.err.${s.reason}` : 'llm.st.error')
          : t(`llm.st.${phase}`);
        bar.hidden = phase !== 'loading';
        fill.style.width = `${Math.round((s.progress || 0) * 100)}%`;
        action.hidden = !['missing', 'error'].includes(phase);
        action.textContent = phase === 'error' ? t('llm.retry') : t('llm.download', { size: downloadLabel(chosen) });
      };
      stopWatching = onLocalStatus(paint);
      Promise.all([checkSupport(), isDownloaded(chosen)]).then(([{ ok }, done]) => { supported = ok; downloaded = done; paint(); });

      info.append(specs, el('p', 'llm__about', t('llm.localAbout')), row, bar, sourceField);
      form.append(info);
      paint();
    } else {
      form.append(
        textField('key', {
          label: t('llm.key'), value: draft.key, secret: true,
          placeholder: saved?.key ? t('llm.keyKeep', { key: masked(saved.key) }) : t('llm.keyHint'),
          onInput: (v) => { draft.key = v; },
        }),
        textField('model', {
          label: t('llm.model'), value: draft.model, placeholder: t('llm.modelHint'),
          onInput: (v) => { draft.model = v; },
        }),
      );
    }

    const alert = el('p', 'auth__alert');
    alert.setAttribute('role', 'alert');
    const actions = el('div', 'auth__actions');
    const submit = el('button', 'btn btn--primary', t(chosen === ZHIDA ? 'llm.useZhida' : local ? 'llm.useLocal' : 'llm.save'));
    submit.type = 'submit';
    if (chosen === ZHIDA && zhihuToken()) {
      const remove = el('button', 'auth__link', t('llm.zhihuTokenRemove'));
      remove.type = 'button';
      remove.addEventListener('click', () => {
        setZhihuToken('');
        draft.token = '';
        toast(t('llm.zhihuTokenRemoved'));
        render();
      });
      actions.append(remove);
    } else if (saved?.key) {
      const remove = el('button', 'auth__link', t('llm.remove'));
      remove.type = 'button';
      remove.addEventListener('click', () => {
        const next = read();
        delete next.keys[chosen];
        if (next.active === chosen) next.active = DEFAULT_CHOICE;
        write(next);
        draft = { key: '', model: '' };
        changed();
        toast(t('llm.removed', { name: providerName(chosen) }));
        render();
      });
      actions.append(remove);
    } else {
      actions.append(el('span'));
    }
    actions.append(submit);
    form.append(alert, actions);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const next = read();
      if (chosen === ZHIDA) {
        const typed = (draft.token || '').trim();
        if (typed && !TOKEN_OK.test(typed)) { fieldError(form, 'zhtoken', t('llm.errZhihuTokenFormat')); return; }
        if (!typed && !zhihuToken() && !zhihuServer) { fieldError(form, 'zhtoken', t('llm.errZhihuToken')); return; }
        if (typed) setZhihuToken(typed);
        next.keys[ZHIDA] = { model: ZHIDA_MODELS.includes(draft.model) ? draft.model : (next.keys[ZHIDA]?.model || ZHIDA_MODELS[0]) };
      } else if (!local) {
        const key = draft.key.trim() || saved?.key || '';
        const model = draft.model.trim();
        if (!key) { fieldError(form, 'key', t('llm.errKey')); return; }
        if (!model) { fieldError(form, 'model', t('llm.errModel')); return; }
        next.keys[chosen] = { key, model };
      }
      next.active = chosen;
      write(next);
      changed();
      toast(t('llm.using', { name: providerName(chosen) }));
      dialog.close();
    });

    const notes = el('div', 'auth__notes');
    notes.append(el('p', 'fineprint', t(local ? 'llm.localPrivacy' : chosen === ZHIDA ? 'llm.zhidaPrivacy' : 'llm.privacy')));
    if (!local && config.mock) notes.append(el('p', 'fineprint', t('llm.demo')));

    const card = el('div', `auth__card llm__card${opening ? ' is-entering' : ''}`);
    card.append(close, brand, head, form, notes);
    dialog.replaceChildren(card);
  };

  // Each opening starts on the choice in use, or on the one asked for (e.g. 知乎 from the Zhihu section).
  dialog.openFresh = (choose) => {
    chosen = choose || read().active;
    draft = { key: '', model: (!isLocal(chosen) && read().keys[chosen]?.model) || '' };
  };

  subscribe((state, changedKeys) => { if (changedKeys.includes('lang') && dialog.open) render(); });
  // Nothing typed into the key box survives closing the dialog.
  dialog.addEventListener('close', () => { draft = { key: '', model: '' }; stopWatching(); stopWatching = () => {}; });
}

// choose: a choice to open on (e.g. ZHIDA). Called as a click handler it gets the event: ignored.
export function openModelSettings(choose) {
  if (!dialog) mount();
  dialog.openFresh(typeof choose === 'string' && (choose === ZHIDA || LOCALS.includes(choose) || PROVIDERS.includes(choose)) ? choose : undefined);
  const opening = !dialog.open;
  if (opening) dialog.showModal();
  render({ opening });
}
