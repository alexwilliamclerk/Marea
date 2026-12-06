// Log in / sign up dialog.
import { login, register, isDemo } from './api.js';
import { getState, setState, subscribe, ORIGINS } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { el, toast } from './ui.js';
import { createCaptcha, CAPTCHA_LENGTH } from './captcha.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function mountAuth() {
  const dialog = el('dialog', 'auth');
  dialog.setAttribute('aria-labelledby', 'auth-title');
  document.body.append(dialog);

  let mode = 'login';
  let pending = false;
  let showPassword = false;
  // Typed values survive a step, a mode or a language switch.
  const values = { name: '', company: '', email: '', password: '', captcha: '', origin: getState().origin };
  // The letter captcha on the sign-up form, rebuilt with the form.
  let captcha = null;

  function field(name, { type = 'text', autocomplete, hint } = {}) {
    const wrap = el('label', 'field');
    wrap.dataset.field = name;
    wrap.append(el('span', 'field__label', t(`auth.${name}`)));
    const box = el('span', 'field__box');
    const input = el('input');
    input.name = name;
    input.type = type === 'password' && showPassword ? 'text' : type;
    input.value = values[name];
    if (autocomplete) input.autocomplete = autocomplete;
    if (hint) input.placeholder = hint;
    input.addEventListener('input', () => { values[name] = input.value; setError(wrap, ''); });
    box.append(input);
    if (type === 'password') {
      const toggle = el('button', 'field__toggle', t(showPassword ? 'auth.hide' : 'auth.show'));
      toggle.type = 'button';
      toggle.addEventListener('click', () => {
        showPassword = !showPassword;
        input.type = showPassword ? 'text' : 'password';
        toggle.textContent = t(showPassword ? 'auth.hide' : 'auth.show');
      });
      box.append(toggle);
    }
    wrap.append(box, el('span', 'field__error'));
    return wrap;
  }

  function setError(wrap, message) {
    wrap.classList.toggle('is-invalid', Boolean(message));
    wrap.querySelector('.field__error').textContent = message;
    wrap.querySelector('input')?.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function captchaField() {
    captcha = createCaptcha();
    values.captcha = '';
    const wrap = el('div', 'field');
    wrap.dataset.field = 'captcha';
    const label = el('label', 'field__label', t('auth.captcha'));
    label.htmlFor = 'auth-captcha';
    const input = el('input');
    input.id = 'auth-captcha';
    input.name = 'captcha';
    input.type = 'text';
    input.maxLength = CAPTCHA_LENGTH;
    input.autocomplete = 'off';
    input.autocapitalize = 'characters';
    input.spellcheck = false;
    input.placeholder = t('auth.captchaHint');
    input.addEventListener('input', () => { values.captcha = input.value; setError(wrap, ''); });
    const box = el('span', 'field__box captcha');
    box.append(input, captcha.node);
    wrap.append(label, box, el('span', 'field__error'));
    return wrap;
  }

  // A new picture and an empty box: after a wrong answer, and after every submitted attempt.
  function renewCaptcha(form) {
    captcha?.refresh();
    values.captcha = '';
    const input = form.querySelector('input[name="captcha"]');
    if (input) input.value = '';
  }

  function originPicker() {
    const wrap = el('div', 'field');
    wrap.append(el('span', 'field__label', t('auth.origin')));
    const seg = el('div', 'seg seg--block');
    seg.setAttribute('role', 'group');
    seg.style.setProperty('--n', ORIGINS.length);
    const paint = () => {
      seg.style.setProperty('--i', ORIGINS.indexOf(values.origin));
      [...seg.children].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === values.origin)));
    };
    for (const value of ORIGINS) {
      const btn = el('button', '', t(`ctx.${value}`));
      btn.type = 'button';
      btn.dataset.value = value;
      btn.addEventListener('click', () => { values.origin = value; paint(); });
      seg.append(btn);
    }
    paint();
    wrap.append(seg);
    return wrap;
  }

  // Sign-up runs as three short steps, one or two questions each, like the big account
  // providers do; signing in is a single step. Typed values are kept across steps.
  const STEPS = ['who', 'login', 'last'];
  let step = 0;

  function link(text, onClick) {
    const btn = el('button', 'auth__link', text);
    btn.type = 'button';
    btn.addEventListener('click', onClick);
    return btn;
  }

  // `opening`: the card pops in only when the dialog opens, not on every step.
  function render({ focus = true, opening = false } = {}) {
    const isRegister = mode === 'register';
    const stepKey = STEPS[step];
    const isLast = !isRegister || step === STEPS.length - 1;
    captcha = null;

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
    if (isRegister) {
      const progress = el('div', 'auth__steps');
      progress.setAttribute('role', 'img');
      progress.setAttribute('aria-label', t('auth.step', { n: step + 1, total: STEPS.length }));
      STEPS.forEach((key, i) => progress.append(el('i', i <= step ? 'is-on' : '')));
      head.append(progress, el('p', 'auth__stepnote', t('auth.step', { n: step + 1, total: STEPS.length })));
    }
    const title = el('h2', 'auth__title', t(isRegister ? `auth.steps.${stepKey}.title` : 'auth.loginTitle'));
    title.id = 'auth-title';
    head.append(title, el('p', 'auth__sub', t(isRegister ? `auth.steps.${stepKey}.sub` : 'auth.loginSub')));

    const form = el('form', 'auth__form');
    form.noValidate = true;
    if (!isRegister) {
      form.append(
        field('email', { type: 'email', autocomplete: 'email' }),
        field('password', { type: 'password', autocomplete: 'current-password' }),
      );
    } else if (stepKey === 'who') {
      form.append(field('name', { autocomplete: 'name' }), field('company', { autocomplete: 'organization' }));
    } else if (stepKey === 'login') {
      form.append(
        field('email', { type: 'email', autocomplete: 'email' }),
        field('password', { type: 'password', autocomplete: 'new-password', hint: t('auth.passwordHint') }),
      );
    } else {
      form.append(originPicker(), captchaField());
    }

    const alert = el('p', 'auth__alert');
    alert.setAttribute('role', 'alert');
    const submit = el('button', 'btn btn--primary', t(!isRegister ? 'auth.submitLogin' : isLast ? 'auth.submitRegister' : 'auth.next'));
    submit.type = 'submit';
    // Left of the main button: the way to the other mode, or one step back.
    const aside = !isRegister
      ? link(t('auth.toRegister'), () => { if (!pending) { mode = 'register'; step = 0; render(); } })
      : step === 0
        ? link(t('auth.toLogin'), () => { if (!pending) { mode = 'login'; render(); } })
        : link(t('auth.back'), () => { if (!pending) { step -= 1; render(); } });
    const actions = el('div', 'auth__actions');
    actions.append(aside, submit);
    form.append(alert, actions);

    const notes = el('div', 'auth__notes');
    if (isRegister && isLast) notes.append(el('p', 'fineprint', t('auth.terms')));
    if (isDemo()) notes.append(el('p', 'fineprint', t('auth.demo')));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (pending) return;
      alert.textContent = '';

      let firstBad = null;
      for (const wrap of form.querySelectorAll('[data-field]')) {
        const name = wrap.dataset.field;
        const value = values[name].trim();
        let message = '';
        if (!value) message = t('auth.errRequired');
        else if (name === 'email' && !EMAIL.test(value)) message = t('auth.errEmail');
        else if (name === 'password' && isRegister && values.password.length < 8) message = t('auth.errPassword');
        else if (name === 'captcha' && captcha.check(value) === false) { message = t('auth.errCaptcha'); renewCaptcha(form); }
        setError(wrap, message);
        if (message && !firstBad) firstBad = wrap;
      }
      if (firstBad) { firstBad.querySelector('input')?.focus(); return; }
      if (!isLast) { step += 1; render(); return; }

      pending = true;
      submit.disabled = true;
      try {
        const payload = isRegister
          ? {
            name: values.name.trim(), company: values.company.trim(), email: values.email.trim(), password: values.password, origin: values.origin,
            ...captcha.payload(values.captcha),   // { captcha: { id, answer } } when the backend checks it
          }
          : { email: values.email.trim(), password: values.password };
        const { token, user } = await (isRegister ? register(payload) : login(payload));
        values.password = '';
        step = 0;
        setState({ user, token, ...(ORIGINS.includes(user.origin) ? { origin: user.origin } : {}) });
        dialog.close();
        // A new account starts with the product profile; that page greets the user itself.
        if (isRegister && !/\/(profile|plan)\.html$/.test(window.location.pathname)) {
          window.location.href = 'profile.html?welcome=1';
          return;
        }
        toast(t('toast.welcome', { name: user.name || user.email }));
      } catch (err) {
        pending = false;
        if (isRegister && err.code === 'exists') {
          // Back to the step with the e-mail address, and say what is wrong there.
          step = 1;
          render();
          const wrap = dialog.querySelector('[data-field="email"]');
          setError(wrap, t('auth.errExists'));
          wrap.querySelector('input').focus();
          return;
        }
        const known = { invalid: 'auth.errWrong', captcha: 'auth.errCaptcha' }[err.code];
        alert.textContent = known ? t(known) : (err.name === 'ApiError' && err.message) || t('auth.errGeneric');
        // A captcha is spent once an attempt has been sent.
        if (isRegister) renewCaptcha(form);
      } finally {
        pending = false;
        submit.disabled = false;
      }
    });

    const card = el('div', `auth__card${opening ? ' is-entering' : ''}`);
    card.append(close, brand, head, form, notes);
    dialog.replaceChildren(card);
    if (focus) dialog.querySelector('form input')?.focus();
  }

  // Click on the dimmed backdrop closes the dialog.
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  subscribe((state, changed) => { if (changed.includes('lang') && dialog.open) render({ focus: false }); });

  return {
    open(next = 'login') {
      mode = next === 'register' ? 'register' : 'login';
      step = 0;
      values.origin = getState().origin;
      const opening = !dialog.open;
      if (opening) dialog.showModal();
      render({ opening });
    },
  };
}
