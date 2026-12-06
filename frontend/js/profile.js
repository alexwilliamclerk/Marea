// Entry for profile.html: the product profile form and its live preview.
// Saving hands over to plan.html, which draws up the plan from it.
import { getState, setState, subscribe, MARKETS, MODES, ORIGINS } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { $, el, toast } from './ui.js';
import { mountShell, mountGuestNote } from './shell.js';
import { loadPeers, peersLoaded, closestPeers, matchPeer } from './peers.js';
import { CATEGORIES, CITIES, CERTS, EXPERIENCE, TIMELINES, FOCUS, SELF, CURRENCIES, PRICE_BASIS, blankProfile, loadRecord, saveProfile, cleanAmount } from './planstore.js';
import { assess } from './competitiveness.js';

mountShell({ titleKey: 'profile.pageTitle' });
mountGuestNote($('#guest-note'));

const form = $('#profile-form');
const preview = $('#profile-preview');

let values = blankProfile();
let saved = false;        // a profile already exists for this account / visitor
let pending = false;
const errors = {};        // field → message key

const tp = (key, vars) => t(`profile.${key}`, vars);

/* ───────── Controls ─────────
   Each one paints itself when its value changes, so typing never loses focus. */

function change(key, value) {
  values[key] = value;
  if (key === 'origin') showCity();
  if (errors[key]) { delete errors[key]; paintErrors(); }
  renderPreview();
}

function labelled(key, control, { optional, label: text } = {}) {
  const wrap = el('div', 'field');
  wrap.dataset.field = key;
  const label = el('span', 'field__label', text || tp(key));
  if (optional) label.append(el('em', 'field__opt', tp('optional')));
  control.setAttribute('role', 'group');
  control.setAttribute('aria-label', text || tp(key));
  wrap.append(label, control, el('span', 'field__error'));
  return wrap;
}

function textField(key, { multiline, optional, max, rows = 2, counter = false }) {
  const wrap = el('label', 'field');
  wrap.dataset.field = key;
  const label = el('span', 'field__label', tp(key));
  if (optional) label.append(el('em', 'field__opt', tp('optional')));
  const input = el(multiline ? 'textarea' : 'input');
  if (!multiline) input.type = 'text';
  else input.rows = rows;
  input.name = key;
  input.maxLength = max;
  input.value = values[key];
  input.placeholder = tp(`${key}Ph`);
  const box = el('span', 'field__box');
  box.append(input);
  wrap.append(label, box, el('span', 'field__error'));
  // A running count for the long free-text box, so the limit is never a surprise.
  const count = counter ? el('span', 'field__count') : null;
  const paintCount = () => { if (count) count.textContent = `${input.value.length} / ${max}`; };
  if (count) { wrap.append(count); paintCount(); }
  input.addEventListener('input', () => { change(key, input.value); paintCount(); });
  return wrap;
}

// Sliding switch for a short list of exclusive options.
function seg(key, options, labelOf) {
  const node = el('div', 'seg seg--block');
  node.style.setProperty('--n', options.length);
  const paint = () => {
    node.style.setProperty('--i', options.indexOf(values[key]));
    for (const btn of node.children) btn.setAttribute('aria-pressed', String(btn.value === String(values[key])));
  };
  for (const option of options) {
    const btn = el('button', '', labelOf(option));
    btn.type = 'button';
    btn.value = option;
    btn.addEventListener('click', () => { change(key, option); paint(); });
    node.append(btn);
  }
  paint();
  return node;
}

// Chips: one of many, or several when `multiple`.
function picks(key, options, labelOf, { multiple } = {}) {
  const node = el('div', 'picks');
  const on = (option) => (multiple ? values[key].includes(option) : values[key] === option);
  const paint = () => { for (const btn of node.children) btn.setAttribute('aria-pressed', String(on(btn.value))); };
  for (const option of options) {
    const btn = el('button', 'pick', labelOf(option));
    btn.type = 'button';
    btn.value = option;
    btn.addEventListener('click', () => {
      if (multiple) change(key, on(option) ? values[key].filter((v) => v !== option) : [...values[key], option]);
      else change(key, option);
      paint();
    });
    node.append(btn);
  }
  paint();
  return node;
}

// Cards with a title and a line of explanation.
function cards(key, options, textOf) {
  const node = el('div', 'opts');
  const paint = () => { for (const btn of node.children) btn.setAttribute('aria-pressed', String(btn.value === values[key])); };
  for (const option of options) {
    const { title, desc } = textOf(option);
    const btn = el('button', 'opt');
    btn.type = 'button';
    btn.value = option;
    btn.append(el('strong', '', title), el('span', '', desc));
    btn.addEventListener('click', () => { change(key, option); paint(); });
    node.append(btn);
  }
  paint();
  return node;
}

function group(n, key, ...children) {
  const node = el('section', 'fgroup');
  node.id = `group-${key}`;
  node.dataset.toc = `profile.group.${key}`;
  const head = el('header', 'fgroup__head');
  head.append(el('span', 'fgroup__n', String(n).padStart(2, '0')), el('h2', '', tp(`group.${key}`)));
  const body = el('div', 'fgroup__body');
  body.append(...children);
  node.append(head, body);
  return node;
}

function row(...children) {
  const node = el('div', 'frow');
  node.append(...children);
  return node;
}

// The seller's asking price: amount, currency and unit on one line, the price basis below.
function priceField() {
  const wrap = el('div', 'field pricefield');
  wrap.dataset.field = 'priceAmount';
  const label = el('span', 'field__label', tp('priceTag'));
  label.append(el('em', 'field__opt', tp('optional')));

  const amount = el('input');
  amount.type = 'text';
  amount.inputMode = 'decimal';
  amount.name = 'priceAmount';
  amount.maxLength = 14;
  amount.autocomplete = 'off';
  amount.placeholder = tp('pricePh');
  amount.value = values.priceAmount;
  amount.setAttribute('aria-label', tp('priceTag'));
  amount.addEventListener('input', () => change('priceAmount', amount.value.trim()));
  // Tidied on leaving the box ("1,200" → "1200"); something that is not an amount is flagged.
  amount.addEventListener('blur', () => {
    const typed = amount.value.trim();
    const clean = cleanAmount(typed);
    if (typed && !clean) { errors.priceAmount = 'errPrice'; paintErrors(); return; }
    amount.value = clean;
    change('priceAmount', clean);
  });

  const currency = el('select');
  currency.name = 'priceCurrency';
  currency.setAttribute('aria-label', tp('priceCurrency'));
  for (const code of CURRENCIES) {
    const option = el('option', '', `${code} · ${tp(`currency.${code}`)}`);
    option.value = code;
    currency.append(option);
  }
  currency.value = values.priceCurrency;
  currency.addEventListener('change', () => change('priceCurrency', currency.value));

  const unit = el('input');
  unit.type = 'text';
  unit.name = 'priceUnit';
  unit.maxLength = 20;
  unit.placeholder = tp('priceUnitPh');
  unit.value = values.priceUnit;
  unit.setAttribute('aria-label', tp('priceUnit'));
  unit.addEventListener('input', () => change('priceUnit', unit.value));

  const line = el('div', 'pricefield__line');
  const per = el('span', 'pricefield__per', '/');
  line.append(amount, currency, per, unit);
  const basis = picks('priceBasis', PRICE_BASIS, (b) => tp(`basis.${b}`));
  basis.classList.add('picks--basis');
  basis.setAttribute('aria-label', tp('priceBasis'));
  wrap.append(label, line, basis, el('span', 'field__error'));
  return wrap;
}

/* ───────── Form ───────── */

function paintErrors() {
  for (const wrap of form.querySelectorAll('[data-field]')) {
    const key = errors[wrap.dataset.field];
    wrap.classList.toggle('is-invalid', Boolean(key));
    wrap.querySelector('.field__error').textContent = key ? tp(key) : '';
  }
}

// The Greater Bay Area city only matters for sellers from China.
function showCity() {
  const field = form.querySelector('[data-field="city"]');
  if (field) field.hidden = values.origin !== 'cn';
}

function cityField() {
  const field = labelled('city', picks('city', CITIES, (c) => tp(`cityOpt.${c}`)), { optional: true });
  field.id = 'field-city';
  field.classList.add('field--gba');
  field.insertBefore(el('p', 'field__hint', tp('cityHint')), field.querySelector('.picks'));
  return field;
}

function renderForm() {
  const ctx = (v) => t(`ctx.${v}`);
  const submit = el('button', 'btn btn--primary btn--lg', tp(saved ? 'update' : 'submit'));
  submit.type = 'submit';
  submit.disabled = pending;
  const actions = el('div', 'profile__actions');
  actions.append(submit);
  if (saved) {
    const view = el('a', 'link');
    view.href = 'plan.html';
    view.innerHTML = `<span></span>${icons.arrowRight}`;
    view.firstChild.textContent = tp('viewPlan');
    actions.append(view);
  }

  form.replaceChildren(
    group(1, 'product',
      textField('name', { max: 80 }),
      labelled('category', picks('category', CATEGORIES, (c) => tp(`cat.${c}`))),
      textField('desc', { multiline: true, optional: true, max: 280 }),
      labelled('certs', picks('certs', CERTS, (c) => tp(`cert.${c}`), { multiple: true }), { optional: true }),
    ),
    group(2, 'route',
      labelled('origin', seg('origin', ORIGINS, ctx)),
      cityField(),
      row(
        labelled('market', seg('market', MARKETS, ctx)),
        labelled('mode', seg('mode', MODES, ctx)),
      ),
    ),
    group(3, 'stage',
      labelled('experience', cards('experience', EXPERIENCE, (e) => tp(`exp.${e}`))),
      labelled('timeline', seg('months', TIMELINES, (n) => tp('months', { n }))),
      labelled('focus', picks('focus', FOCUS, (f) => tp(`focusOpt.${f}`))),
    ),
    group(4, 'compete',
      el('p', 'fgroup__hint', tp('competeHint')),
      priceField(),
      ...Object.entries(SELF).map(([key, options]) => labelled(key, picks(key, options, (v) => tp(`self.${key}.${v}`)), { label: tp(`self.${key}.label`) })),
    ),
    group(5, 'extra',
      el('p', 'fgroup__hint', tp('extraHint')),
      textField('extra', { multiline: true, optional: true, max: 600, rows: 5, counter: true }),
    ),
    actions,
  );
  showCity();
  paintErrors();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (pending) return;
  delete errors.name;
  delete errors.category;
  if (!values.name.trim()) errors.name = 'errName';
  if (!values.category) errors.category = 'errCategory';
  if (values.priceAmount && !cleanAmount(values.priceAmount)) errors.priceAmount = 'errPrice';
  else delete errors.priceAmount;
  paintErrors();
  const bad = form.querySelector('.is-invalid');
  if (bad) {
    bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    bad.querySelector('input, textarea, button')?.focus({ preventScroll: true });
    return;
  }

  pending = true;
  form.querySelector('[type="submit"]').disabled = true;
  try {
    const profile = await saveProfile(values);
    // The rest of the site follows the profile: same market, model and origin everywhere.
    setState({ market: profile.market, mode: profile.mode, origin: profile.origin });
    window.location.href = 'plan.html?new=1';
  } catch (err) {
    console.error('[marea] profile save failed:', err);
    toast(t('auth.errGeneric'));
    pending = false;
    form.querySelector('[type="submit"]').disabled = false;
  }
});

/* ───────── Preview ───────── */

// "FOB · 12.5 USD / 件"
function priceText(v) {
  const amount = Number(v.priceAmount).toLocaleString(getState().lang === 'zh' ? 'zh-CN' : getState().lang, { maximumFractionDigits: 2 });
  return `${tp(`basis.${v.priceBasis}`)} · ${amount} ${v.priceCurrency}${v.priceUnit.trim() ? ` / ${v.priceUnit.trim()}` : ''}`;
}

function renderPreview() {
  const name = values.name.trim();
  const title = el('h2', `manifest__name${name ? '' : ' is-empty'}`, name || tp('unnamed'));
  const cat = el('p', `manifest__cat${values.category ? '' : ' is-empty'}`, values.category ? tp(`cat.${values.category}`) : tp('noCategory'));

  const route = el('div', 'route');
  // A Bay Area seller's route starts from their city: "深圳 · 中国".
  const city = values.origin === 'cn' && values.city && values.city !== 'other' ? `${tp(`cityOpt.${values.city}`)} · ` : '';
  const from = el('span', 'route__end', `${city}${t(`ctx.${values.origin}`)}`);
  const to = el('span', 'route__end', t(`ctx.${values.market}`));
  const line = el('span', 'route__line');
  const boat = el('i', 'route__boat');
  boat.innerHTML = icons.sail;
  line.append(boat);
  route.append(from, line, to);

  const rows = el('dl', 'manifest__rows');
  const add = (key, value, empty) => {
    const item = el('div');
    item.append(el('dt', '', tp(`rows.${key}`)), el('dd', empty ? 'is-empty' : '', value));
    rows.append(item);
    return item;
  };
  add('mode', t(`ctx.${values.mode}`));
  add('experience', tp(`exp.${values.experience}`).title);
  add('timeline', tp('months', { n: values.months }));
  add('focus', tp(`focusOpt.${values.focus}`));
  const price = cleanAmount(values.priceAmount);
  add('priceTag', price ? priceText({ ...values, priceAmount: price }) : tp('priceNone'), !price);
  add('certs', values.certs.length ? values.certs.map((c) => tp(`cert.${c}`)).join(tp('listSep')) : tp('none'), !values.certs.length);
  // The scorecard needs a category; until then the row says so.
  if (values.category) {
    const { overall, level } = assess(values);
    add('score', `${tp('scoreValue', { n: overall })} · ${t(`plan.score.level.${level}`)}`);
  } else {
    add('score', tp('noCategory'), true);
  }

  const nodes = [el('p', 'label', tp('preview')), title, cat];
  if (values.desc.trim()) nodes.push(el('p', 'manifest__desc', values.desc.trim()));
  nodes.push(route, rows);
  const peers = peersTeaser();
  if (peers) nodes.push(peers);
  if (values.extra.trim()) {
    const note = el('div', 'manifest__extra');
    note.append(el('p', 'label', tp('rows.extra')), el('p', '', values.extra.trim()));
    nodes.push(note);
  }
  preview.replaceChildren(...nodes);
}

// How many real companies already took a route like this one (js/peers.js), and the closest.
function peersTeaser() {
  const data = peersLoaded();
  if (!data) { loadPeers().then(renderPreview).catch(() => {}); return null; }
  const near = data.PEERS.filter((p) => {
    const { same } = matchPeer(p, values);
    return same.includes('market') && (same.includes('origin') || same.includes('category') || same.includes('related'));
  });
  if (!near.length) return null;
  const [best] = closestPeers(values, 1);
  const a = el('a', 'manifest__peers');
  a.href = 'peers.html';
  const pickLang = (v) => (v && typeof v === 'object' ? v[getState().lang] || v.en || '' : v || '');
  a.append(
    el('span', 'manifest__peers-label', t('nav.peers')),
    el('strong', '', t('peers.teaser', { n: near.length, market: t(`ctx.${values.market}`) })),
    el('span', '', t(best.peer.year ? 'peers.teaserClosest' : 'peers.teaserClosestNoYear', { company: best.peer.company, from: pickLang(best.peer.from), year: best.peer.year })),
  );
  return a;
}

/* ───────── Start ───────── */

async function load() {
  const record = await loadRecord();
  if (record) { values = { ...record.profile }; saved = true; }
  // From the home page's Greater Bay Area band: the seller is in China, so ask for the city.
  if (new URLSearchParams(window.location.search).has('gba') && values.origin !== 'cn') {
    values = { ...values, origin: 'cn', ...(record ? {} : { priceCurrency: 'CNY' }) };
  }
  renderForm();
  renderPreview();
}

subscribe((state, changed) => {
  if (changed.includes('lang')) { renderForm(); renderPreview(); }
  // Signing in or out switches to that account's profile, if it has one.
  if (changed.includes('user')) { saved = false; load(); }
});

load().then(() => {
  // Arriving straight from sign-up.
  const params = new URLSearchParams(window.location.search);
  const { user } = getState();
  if (params.has('welcome') && user) {
    toast(tp('welcome', { name: user.name || user.email }));
    window.history.replaceState(null, '', window.location.pathname);
  }
  // The form is drawn after load, so the browser cannot jump to #group-… by itself.
  const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
  if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  else if (!saved) {
    const first = form.querySelector('input');
    // Only when it is on screen: on a short laptop screen it sits below the fold.
    if (first && first.getBoundingClientRect().bottom <= window.innerHeight) first.focus({ preventScroll: true });
  }
});
