// Letter captcha on the sign-up form: four distorted letters to type back.
//
// Without a captcha endpoint (config.endpoints.captcha), the picture is drawn and checked in
// this browser. That is a speed bump, not protection: anything that runs here can be read here.
// For real protection the backend issues the picture and checks the answer (see README).
import { config } from './config.js';
import { getCaptcha } from './api.js';
import { t } from './i18n.js';

export const CAPTCHA_LENGTH = 4;
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';   // no I or O: too easy to misread
const INKS = ['#14233a', '#1d5b86', '#3b4b62', '#bf5139', '#2f6f5e'];
const W = 132;
const H = 48;

const pick = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const between = (min, max) => min + pick(1000) / 1000 * (max - min);

export function randomCode(length = CAPTCHA_LENGTH) {
  return Array.from({ length }, () => LETTERS[pick(LETTERS.length)]).join('');
}

// Case and stray spaces do not matter.
export const sameCode = (code, typed) => String(typed).replace(/\s+/g, '').toUpperCase() === String(code).toUpperCase();

export function drawCode(canvas, code) {
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = W * ratio;
  canvas.height = H * ratio;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = '#f2f6f9';
  ctx.fillRect(0, 0, W, H);

  // Strokes across the picture, under and over the letters.
  const stroke = () => {
    ctx.strokeStyle = INKS[pick(INKS.length)];
    ctx.globalAlpha = between(0.25, 0.5);
    ctx.lineWidth = between(0.8, 1.6);
    ctx.beginPath();
    ctx.moveTo(between(0, W * 0.2), between(4, H - 4));
    ctx.bezierCurveTo(between(W * 0.2, W * 0.5), between(-8, H + 8), between(W * 0.5, W * 0.8), between(-8, H + 8), between(W * 0.8, W), between(4, H - 4));
    ctx.stroke();
  };
  for (let i = 0; i < 3; i += 1) stroke();

  const slot = (W - 20) / code.length;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  [...code].forEach((letter, i) => {
    ctx.save();
    ctx.translate(10 + slot * (i + 0.5) + between(-3, 3), H / 2 + between(-5, 5));
    ctx.rotate(between(-0.42, 0.42));
    ctx.transform(1, 0, between(-0.3, 0.3), 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = INKS[pick(INKS.length)];
    ctx.font = `${pick(2) ? 600 : 700} ${Math.round(between(25, 31))}px ${pick(2) ? '"Inter", sans-serif' : '"Baskervville", serif'}`;
    ctx.fillText(letter, 0, 0);
    ctx.restore();
  });

  for (let i = 0; i < 2; i += 1) stroke();
  for (let i = 0; i < 36; i += 1) {
    ctx.globalAlpha = between(0.2, 0.55);
    ctx.fillStyle = INKS[pick(INKS.length)];
    ctx.beginPath();
    ctx.arc(between(0, W), between(0, H), between(0.5, 1.3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/**
 * One captcha: `node` is the picture (a button; clicking it fetches a new one).
 * check(typed) → true / false when the browser can tell, null when only the backend can.
 * payload(typed) → fields to add to the sign-up request for the backend to check.
 */
export function createCaptcha() {
  const remote = !config.mock && Boolean(config.endpoints.captcha);
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'captcha__img';
  node.title = t('auth.captchaRefresh');
  node.setAttribute('aria-label', t('auth.captchaRefresh'));
  const picture = document.createElement(remote ? 'img' : 'canvas');
  if (remote) picture.alt = '';
  node.append(picture);

  let code = '';   // kept here, never written to the page
  let id = null;

  async function refresh() {
    if (!remote) { code = randomCode(); drawCode(picture, code); return; }
    node.classList.add('is-loading');
    try {
      const data = await getCaptcha();
      id = data.id;
      picture.src = data.image;
    } catch (err) {
      console.error('[marea] captcha failed to load:', err);
      id = null;
      picture.removeAttribute('src');
    } finally {
      node.classList.remove('is-loading');
    }
  }
  node.addEventListener('click', refresh);
  refresh();

  return {
    node,
    refresh,
    check: (typed) => (remote ? null : sameCode(code, typed)),
    payload: (typed) => (remote ? { captcha: { id, answer: String(typed).trim() } } : {}),
  };
}
