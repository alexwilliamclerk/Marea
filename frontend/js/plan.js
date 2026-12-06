// Entry for plan.html: the personal go-to-market plan built from the product profile.
// Three states: no profile yet, "drawing up" (right after the profile is saved), and the plan.
import { getState, setState, subscribe } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { $, el, toast } from './ui.js';
import { mountShell } from './shell.js';
import { createQuickAsk } from './quickask.js';
import { loadRecord, setTaskDone, clearProgress, isGba } from './planstore.js';
import { buildPlan, profileVars } from './plantemplate.js';
import { pickRegions } from './regionpicks.js';
import { assess } from './competitiveness.js';
import { INDUSTRIES } from './data/industries.js';
import { currentChoice } from './llmkeys.js';
import { isLocal, checkSupport, isDownloaded, localChat, downloadLabel } from './localmodel.js';
import { takeMessages, cleanTake, completeTake } from './planwriter.js';
import { renderLeads } from './leads.js';
import { renderPeerSection } from './peers.js';
import { renderZhihuSection } from './zhihu.js';
import { renderGbaSection } from './gba.js';

mountShell({ titleKey: 'plan.pageTitle' });

const root = $('#plan-root');
const tp = (key, vars) => t(`plan.${key}`, vars);

let record = null;          // { profile, done, plan? }
let generating = new URLSearchParams(window.location.search).has('new');
let genTimer = 0;
let repaint = () => {};     // refreshes every progress figure of the plan on screen
let pickToken = 0;          // guards the region suggestions against a re-render while they load

function linkWithArrow(tag, text, className = 'link') {
  const node = el(tag, className);
  node.innerHTML = `<span></span>${icons.arrowRight}`;
  node.firstChild.textContent = text;
  if (tag === 'button') node.type = 'button';
  return node;
}

function guestNote() {
  if (getState().user) return null;
  const note = el('p', 'guestnote');
  const login = el('button', 'link', t('nav.login'));
  login.type = 'button';
  login.dataset.auth = 'login';
  note.append(el('span', '', t('profile.guest')), login);
  return note;
}

// Carry a question, or a finished inline exchange, over to the advisor on the home page.
function toAdvisor(key, value) {
  try { sessionStorage.setItem(key, value); } catch { /* private mode */ }
  window.location.href = 'index.html#advisor-app';
}

/* ───────── No profile yet ───────── */

function renderEmpty() {
  const head = el('header', 'plan-head');
  head.append(el('p', 'eyebrow', tp('eyebrow')));
  const box = el('section', 'planempty panel');
  const mark = el('div', 'planempty__mark');
  mark.innerHTML = icons.sail;
  const cta = el('a', 'btn btn--primary btn--lg', tp('emptyCta'));
  cta.href = 'profile.html';
  box.append(mark, el('h1', '', tp('emptyTitle')), el('p', 'section__sub', tp('emptySub')), cta);
  root.replaceChildren(head, box);
}

/* ───────── Drawing up ───────── */

function renderGenerating() {
  const vars = profileVars(record.profile);
  const box = el('section', 'gen panel');
  box.setAttribute('role', 'status');
  const mark = el('div', 'gen__mark');
  mark.innerHTML = icons.sail;
  const list = el('ol', 'gen__steps');
  const items = tp('genSteps').map((text) => {
    const item = el('li', 'gen__step');
    const dot = el('i');
    dot.innerHTML = icons.check;
    item.append(dot, el('span', '', text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m))));
    list.append(item);
    return item;
  });
  box.append(mark, el('h1', '', tp('generating')), list);
  root.replaceChildren(box);

  let i = 0;
  const tick = () => {
    if (i > 0) { items[i - 1].classList.remove('is-active'); items[i - 1].classList.add('is-done'); }
    if (i < items.length) {
      items[i].classList.add('is-active');
      i += 1;
      genTimer = window.setTimeout(tick, 620);
      return;
    }
    genTimer = window.setTimeout(() => {
      generating = false;
      window.history.replaceState(null, '', window.location.pathname);
      renderPlan({ fresh: true });
      window.scrollTo({ top: 0 });
    }, 380);
  };
  tick();
}

/* ───────── Competitiveness scorecard ───────── */

const fillIn = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));

// What each score rests on, in words: the seller's own answers, plus what the rules looked at.
function reasonFor(dim, profile) {
  const sep = t('profile.listSep');
  const self = (key) => t(`profile.self.${key}.${profile[key]}`);
  switch (dim.key) {
    case 'price': return dim.facts.fta ? `${self('price')} · ${tp('score.fta')}` : self('price');
    case 'compliance': {
      const held = dim.facts.held.map((c) => t(`profile.cert.${c}`)).join(sep);
      if (dim.facts.halalMissing) return held ? `${tp('score.halalMissing')} · ${tp('score.held', { list: held })}` : tp('score.halalMissing');
      if (held) return tp('score.held', { list: held });
      const others = profile.certs.map((c) => t(`profile.cert.${c}`)).join(sep);
      return others ? tp('score.heldOther', { list: others }) : tp('score.noneHeld');
    }
    case 'local': return self('materials');
    case 'channels': return t(`profile.exp.${profile.experience}`).title;
    case 'delivery': return `${self('supply')}${sep}${self('service')}`;
    default: return self('proof');
  }
}

// What to do about a dimension: three or four concrete actions for its level.
function tipsFor(dim, vars) {
  const tips = tp(`score.tips.${dim.key}`);
  const list = (dim.key === 'compliance' && dim.facts.halalMissing ? tips.halal : tips[dim.level]).map((text) => fillIn(text, vars));
  if (dim.key === 'price' && dim.facts.fta && dim.level !== 'high') list.push(tips.fta);
  return list;
}

function tipList(dim, vars, className) {
  const ul = el('ul', className);
  ul.append(...tipsFor(dim, vars).map((text) => el('li', '', text)));
  return ul;
}

function renderScore(profile, vars) {
  const result = assess(profile);
  const section = el('section', 'score');
  section.id = 'score';
  section.dataset.toc = 'plan.toc.score';

  const head = el('header', 'score__head');
  const titles = el('div');
  titles.append(el('p', 'label', tp('score.label')), el('h2', '', tp('score.title', vars)));
  const adjust = el('a', 'btn btn--ghost btn--sm', tp('score.adjust'));
  adjust.href = 'profile.html#group-compete';
  head.append(titles, adjust);

  // Headline: the overall figure, its level in words, and what it means; at the foot, what the
  // score weighs for this sales model and how it was arrived at.
  const hero = el('div', 'score__hero panel');
  const figure = el('p', 'score__figure');
  figure.append(el('strong', '', String(result.overall)), el('span', '', tp('score.outOf')));
  const basis = el('div', 'score__basis');
  basis.append(el('p', 'score__weight', tp(`score.weighting.${profile.mode}`)), el('p', 'fineprint', tp('score.note')));
  hero.append(
    figure,
    el('p', 'score__level', tp(`score.level.${result.level}`)),
    el('p', 'score__summary', fillIn(tp(`score.summary.${result.level}`), vars)),
    basis,
  );

  // Meter list: name and reason, the bar, the figure with its tier in words. The three weakest
  // have their tips in the cards below, so their rows jump there instead of repeating them.
  const prio = result.priorities.map((d) => d.key);
  const list = el('ol', 'meters panel');
  for (const dim of result.dims) {
    const item = el('li');
    const n = prio.indexOf(dim.key);
    const name = el('div', 'meter__name');
    name.append(el('strong', '', tp(`score.dims.${dim.key}`)), el('span', '', reasonFor(dim, profile)));
    const bar = el('div', 'meter__bar');
    bar.setAttribute('role', 'img');
    bar.setAttribute('aria-label', `${tp(`score.dims.${dim.key}`)}: ${dim.score} / 100`);
    const fill = el('i');
    fill.style.width = `${dim.score}%`;
    bar.append(fill);
    const value = el('div', 'meter__value');
    value.append(el('strong', '', String(dim.score)), el('span', '', tp(`score.tier.${dim.level}`)));
    if (n >= 0) {
      const row = el('a', 'meter__row');
      row.href = `#fix-${n + 1}`;
      const jump = el('span', 'meter__toggle meter__jump', String(n + 1).padStart(2, '0'));
      jump.setAttribute('aria-hidden', 'true');
      row.append(name, bar, value, jump);
      item.append(row);
    } else {
      const details = el('details', 'meter');
      const row = el('summary', 'meter__row');
      const toggle = el('span', 'meter__toggle');
      toggle.innerHTML = icons.plus;
      toggle.setAttribute('aria-hidden', 'true');
      row.append(name, bar, value, toggle);
      const more = el('div', 'meter__more');
      more.append(el('p', 'label', tp('score.more')), tipList(dim, vars, 'meter__tips'));
      details.append(row, more);
      item.append(details);
    }
    list.append(item);
  }

  // The three weakest, each with what to do and a way to ask about it.
  const fix = el('div', 'score__fix');
  fix.append(el('h3', '', tp(result.level === 'high' ? 'score.prioritiesHigh' : 'score.priorities')));
  const cards = el('ol', 'fixes');
  result.priorities.forEach((dim, i) => {
    const card = el('li', 'fix panel');
    card.id = `fix-${i + 1}`;
    const top = el('div', 'fix__top');
    top.append(el('span', 'fix__n', String(i + 1).padStart(2, '0')), el('strong', '', tp(`score.dims.${dim.key}`)), el('span', 'fix__score', `${dim.score}`));
    const ask = linkWithArrow('button', tp('score.ask'), 'link fix__ask');
    ask.addEventListener('click', () => toAdvisor('marea:ask', tp('score.askPrompt', { ...vars, dim: tp(`score.dims.${dim.key}`), score: dim.score })));
    card.append(top, tipList(dim, vars, 'fix__tips'), ask);
    cards.append(card);
  });
  fix.append(cards);

  const grid = el('div', 'score__grid');
  grid.append(hero, list);
  section.append(head, grid, fix);
  return section;
}

/* ───────── The advisor's read, written by the on-device model ─────────
   The template summary shows at once. Where the on-device model can run, it rewrites that
   paragraph for this seller: streamed in, then kept (per profile and language) so a later
   visit shows it straight away. A model not yet downloaded is never fetched unasked. */

const TAKE_KEY = 'marea:take:v3';   // v3 (2026-12-05): advisor notes + Skill field note; older answers are dropped
let takeRun = 0;
let takeAbort = null;

const takeId = (profile) => JSON.stringify([profile, getState().lang]);
function cachedTake(id) {
  try { const c = JSON.parse(localStorage.getItem(TAKE_KEY) || 'null'); return c && c.id === id ? c : null; } catch { return null; }
}
function saveTake(id, text, skill) { try { localStorage.setItem(TAKE_KEY, JSON.stringify({ id, text, skill })); } catch { /* private mode */ } }

// Plain paragraphs from the model's text: no markdown, no headings, no list markers.
// Only heading words are stripped ("判断：", "Biggest gap:"), never the start of a real sentence
// such as "你的优势在品质和价格：…".
const HEADING = /^(?:\(?\d\)?\s*)?(?:第\s*[一二三123]\s*段[^:：\n]{0,20}|段落\s*\d|总体判断|判断|现状|定位|价格|最大(?:的)?短板|短板|风险|下一步|接下来|行动建议|建议|Paragraph\s*\d[^:：\n]{0,40}|Judg(?:e)?ment|Assessment|Where you stand|Price|Biggest gap|Gap|Risk|Next steps?|Action|Párrafo\s*\d[^:：\n]{0,40}|Juicio|Situación|Precio|Mayor carencia|Riesgo|Próximos pasos)\s*[:：]\s*/i;
const paragraphs = (text) => text.replace(/\*\*|__|^#+\s*/gm, '').split(/\n+/)
  .map((s) => s.replace(/^\s*(?:[-*•]|\d+[.、)](?!\d))\s*/, '').replace(HEADING, '').trim()).filter(Boolean);
// Three paragraphs, as asked: a model that writes more has its middle ones joined.
const threeParas = (paras) => (paras.length > 3 ? [paras[0], paras.slice(1, -1).join(getState().lang === 'zh' ? '' : ' '), paras.at(-1)] : paras);

// Loading the model and writing take the GPU for a while; start once the page has settled and the
// visitor is not scrolling, so the first seconds on the page stay smooth.
function whenIdle(fn) {
  let timer = 0;
  const go = () => { window.removeEventListener('scroll', later); (window.requestIdleCallback || setTimeout)(fn, { timeout: 2000 }); };
  const later = () => { clearTimeout(timer); timer = setTimeout(go, 1200); };
  window.addEventListener('scroll', later, { passive: true });
  later();
}

function mountAiTake(take, body, profile, context, templateParas) {
  const run = ++takeRun;
  takeAbort?.abort();
  takeAbort = null;
  const id = takeId(profile);
  const foot = el('div', 'take__ai');
  const note = el('span');
  const action = el('button', 'link');
  action.type = 'button';
  foot.append(note, action);
  take.append(foot);

  const show = (texts) => body.replaceChildren(...texts.map((s) => el('p', '', s)));
  // Which of the team's Skills the advice drew on: "参考：Skill · 越南合规与失败案例 ·「商标先行」".
  const cite = el('p', 'take__skill');
  cite.hidden = true;
  take.insertBefore(cite, foot);
  const showSkill = (skill) => {
    cite.hidden = !skill;
    cite.textContent = skill ? t('plan.takeSkill', { source: skill.source, title: skill.title }) : '';
  };
  const setFoot = (text, button, onClick) => {
    note.textContent = text;
    action.hidden = !button;
    action.textContent = button || '';
    action.onclick = onClick || null;
  };

  async function write() {
    if (run !== takeRun) return;
    const ctrl = new AbortController();
    takeAbort = ctrl;
    setFoot(t('plan.takeWriting'));
    take.classList.add('is-writing');
    let text = '';
    let frame = 0;
    try {
      const { skill, closing, ...messages } = await takeMessages(profile);
      showSkill(null);
      await localChat({
        choice: currentChoice(), context, signal: ctrl.signal, ...messages, temperature: 0.3, maxTokens: 420,
        onStatus: (s) => { if (s && run === takeRun) note.textContent = s; },
        onDelta: (d) => {
          if (run !== takeRun) return;
          text += d;
          if (frame) return;
          frame = requestAnimationFrame(() => {
            frame = 0;
            if (run !== takeRun) return;
            note.textContent = t('plan.takeWriting');
            show(cleanTake(paragraphs(text), profile, messages.message));
          });
        },
      });
      cancelAnimationFrame(frame);
      if (run !== takeRun) return;
      const out = completeTake(threeParas(cleanTake(paragraphs(text), profile, messages.message)), closing);
      // Too little left after removing what spoke as the seller or copied the notes: keep the template.
      if (out.length < 2 || out.join('').length < (getState().lang === 'zh' ? 60 : 160)) throw new Error('empty');
      show(out);
      showSkill(skill);
      saveTake(id, out.join('\n'), skill);
      setFoot(t('plan.takeAi'), t('plan.takeRedo'), write);
    } catch (err) {
      if (run !== takeRun || err?.name === 'AbortError') return;
      console.error('[marea] on-device summary failed:', err);
      show(templateParas);
      showSkill(null);
      setFoot(t('plan.takeFailed'), t('advisor.retry'), write);
    } finally {
      take.classList.remove('is-writing');
    }
  }

  const cached = cachedTake(id);
  if (cached) { show(cached.text.split('\n')); showSkill(cached.skill); setFoot(t('plan.takeAi'), t('plan.takeRedo'), write); return; }
  const choice = currentChoice();
  if (!isLocal(choice)) { foot.remove(); cite.remove(); return; }   // own API key: the backend will write it
  Promise.all([checkSupport(), isDownloaded(choice)]).then(([{ ok }, downloaded]) => {
    if (run !== takeRun) return;
    if (!ok) { foot.remove(); return; }
    if (downloaded) { setFoot(t('plan.takeWriting')); whenIdle(write); return; }
    setFoot(t('plan.takeTemplate'), t('plan.takeTry', { size: downloadLabel(choice) }), write);
  });
}

/* ───────── The plan ───────── */

function renderPlan({ fresh = false } = {}) {
  const { profile } = record;
  const vars = profileVars(profile);
  const plan = record.plan || buildPlan(profile);
  const allTasks = plan.phases.flatMap((phase) => phase.tasks);
  const isDone = (task) => Boolean(record.done[task.id]);

  /* Head */
  const head = el('header', 'plan-head plan-head--row');
  const titles = el('div', 'plan-head__titles');
  const eyebrowRow = el('div', 'plan-head__eyebrow');
  eyebrowRow.append(el('p', 'eyebrow', tp('eyebrow')));
  // The product name is the visitor's own text: it goes in as text, never as markup.
  const h1 = el('h1');
  h1.append(tp('titleLead', vars), el('em', '', tp('titleEm', vars)));
  const chips = el('ul', 'plan-head__chips');
  for (const text of [vars.category, vars.mode, t('profile.months', { n: profile.months }), t(`profile.exp.${profile.experience}`).title]) {
    chips.append(el('li', 'tag', text));
  }
  titles.append(eyebrowRow, h1, chips);
  const actions = el('div', 'plan-head__actions');
  const edit = el('a', 'btn btn--ghost btn--sm', tp('edit'));
  edit.href = 'profile.html';
  actions.append(edit);
  head.append(titles, actions);

  /* Voyage: the route from origin to market, the boat as far along as the ticked tasks */
  const voyage = el('section', 'voyage panel');
  const route = el('div', 'route route--lg');
  const line = el('span', 'route__line');
  const boat = el('i', 'route__boat');
  boat.innerHTML = icons.sail;
  line.append(el('b', 'route__done'), boat);
  // A Greater Bay Area seller sails from their city: "深圳 · 中国".
  const from = isGba(profile) ? `${t(`profile.cityOpt.${profile.city}`)} · ${vars.origin}` : vars.origin;
  route.append(el('span', 'route__end', from), line, el('span', 'route__end', vars.market));
  const voyageFoot = el('div', 'voyage__foot');
  const count = el('span', 'voyage__count');
  const reset = el('button', 'voyage__reset', tp('reset'));
  reset.type = 'button';
  reset.addEventListener('click', async () => {
    await clearProgress();
    record.done = {};
    renderPlan();
    toast(tp('resetDone'));
  });
  voyageFoot.append(el('span', 'label', tp('voyage')), count, reset);
  voyage.append(route, voyageFoot);

  /* Where to look first: three regions matched to the profile, each opening on the map */
  const where = el('section', 'where');
  where.id = 'where';
  where.dataset.toc = 'plan.toc.where';
  const whereHead = el('header', 'where__head');
  whereHead.append(el('p', 'label', tp('regions.label')), el('h2', '', tp('regions.title')), el('p', 'where__lead', tp(`regions.lead.${profile.mode}`)));
  const whereList = el('ol', 'where__list');
  where.append(whereHead, whereList);
  const token = ++pickToken;
  const regionPick = pickRegions(profile);
  regionPick.then((regions) => {
    if (token !== pickToken) return;
    const { lang } = getState();
    const gdp = t(`regions.${profile.market}.gdp`);
    whereList.replaceChildren(...regions.map((region, i) => {
      const card = el('a', 'where__card panel');
      card.href = `regions.html?region=${encodeURIComponent(region.key)}`;
      // The map page follows the site-wide market: make sure it opens on this profile's.
      card.addEventListener('click', () => setState({ market: profile.market }));
      const top = el('div', 'where__top');
      top.append(el('span', 'where__n', String(i + 1).padStart(2, '0')), el('span', 'tag', t(`regions.type.${region.type}`)));
      const reasons = el('ul', 'where__why');
      if (region.industries.length) {
        const names = region.industries.slice(0, 3).map((key) => INDUSTRIES[key]?.[lang] || INDUSTRIES[key]?.en || key);
        reasons.append(el('li', '', tp('regions.industries', { list: names.join(t('profile.listSep')) })));
      }
      if (region.rank) reasons.append(el('li', '', tp('regions.size', { gdp, n: region.rank, total: region.total })));
      if (profile.mode === 'b2c' && region.wealthRank) reasons.append(el('li', '', tp('regions.wealth', { gdp, n: region.wealthRank })));
      card.append(top, el('h3', 'where__name', lang === 'zh' ? region.zh : region.name), reasons, linkWithArrow('span', tp('regions.open'), 'link where__open'));
      const item = el('li');
      item.append(card);
      return item;
    }));
  }).catch((err) => {
    console.error('[marea] region suggestions failed:', err);
    if (token === pickToken) where.remove();
  });

  /* Aside: the advisor's read and a jump list of the stages */
  const aside = el('aside', 'plan__aside panel');
  const take = el('div', 'take');
  const takeBody = el('div', 'take__body');
  takeBody.append(...plan.summary.map((text) => el('p', '', text)));
  take.append(el('p', 'label', tp('take')), takeBody);
  const { market, mode, origin } = profile;
  mountAiTake(take, takeBody, profile, { scene: 'advisor', market, mode, origin, lang: getState().lang, profile }, plan.summary);
  const nav = el('nav', 'phasenav');
  nav.setAttribute('aria-label', tp('phasesNav'));
  nav.append(el('p', 'label', tp('phasesNav')));
  const navCounts = [];
  plan.phases.forEach((phase, i) => {
    const link = el('a', 'phasenav__item');
    link.href = `#stage-${i + 1}`;
    const n = el('span', 'phasenav__count');
    navCounts.push(n);
    link.append(el('i', '', String(i + 1).padStart(2, '0')), el('span', 'phasenav__title', phase.title), n);
    nav.append(link);
  });
  aside.append(take, nav);

  /* Stages */
  const list = el('div', 'plan__phases');
  const phaseCounts = [];
  const phaseNodes = [];
  plan.phases.forEach((phase, i) => {
    const card = el('section', 'phase panel');
    card.id = `stage-${i + 1}`;
    if (fresh) { card.classList.add('is-swapping'); card.style.animationDelay = `${120 + i * 90}ms`; }

    const top = el('header', 'phase__head');
    const tags = el('div', 'phase__tags');
    tags.append(el('span', 'phase__window', tp('weeks', { a: phase.window[0], b: phase.window[1] })));
    if (phase.focus) tags.append(el('span', 'tag tag--warm', tp('focusTag')));
    if (phase.skim) tags.append(el('span', 'tag', tp('skimTag')));
    const pc = el('span', 'phase__count');
    phaseCounts.push(pc);
    const titleRow = el('div', 'phase__title');
    titleRow.append(el('h2', '', phase.title), pc);
    const main = el('div');
    main.append(titleRow, tags, el('p', 'phase__desc', phase.desc));
    top.append(el('span', 'phase__n', String(i + 1).padStart(2, '0')), main);

    const note = el('p', 'phase__note');
    note.append(el('span', 'tag', t('playbook.localTag', vars)), el('span', '', phase.note));

    const tasks = el('ul', 'tasks');
    for (const task of phase.tasks) {
      const item = el('li', 'task');
      item.classList.toggle('is-done', isDone(task));
      const box = el('input', 'task__check');
      box.type = 'checkbox';
      box.id = `task-${task.id.replace(/\W/g, '-')}`;
      box.checked = isDone(task);
      const body = el('div', 'task__body');
      const label = el('label', 'task__title', task.title);
      label.htmlFor = box.id;
      const titleLine = el('div', 'task__line');
      titleLine.append(label);
      if (task.tag) titleLine.append(el('span', `tag tag--${task.tag}`, tp(`tag.${task.tag}`)));

      // Inline AI bar, created on demand and pre-filled with a question about this task.
      const ask = linkWithArrow('button', tp('ask'), 'link task__ask');
      ask.setAttribute('aria-expanded', 'false');
      const slot = el('div', 'step__quick');
      slot.hidden = true;
      let quick = null;
      ask.addEventListener('click', () => {
        const open = slot.hidden;
        slot.hidden = !open;
        ask.setAttribute('aria-expanded', String(open));
        if (open && !quick) {
          quick = createQuickAsk(slot, {
            prefill: tp('askTemplate', { ...vars, task: task.title }),
            topic: i,
            onContinue: (messages) => toAdvisor('marea:adopt', JSON.stringify(messages.map(({ role, content, sources, status }) => ({ role, content, sources, status })))),
          });
        }
        if (open) quick.focus();
      });

      body.append(titleLine, el('p', 'task__detail', task.detail), ask, slot);
      item.append(box, body);
      tasks.append(item);

      box.addEventListener('change', async () => {
        const wasComplete = allTasks.every(isDone);
        if (box.checked) record.done[task.id] = true; else delete record.done[task.id];
        item.classList.toggle('is-done', box.checked);
        repaint();
        // Decided before the save, so quick successive ticks greet the finish only once.
        if (!wasComplete && allTasks.every(isDone)) toast(tp('allDone'));
        await setTaskDone(task.id, box.checked);
      });
    }

    card.append(top, note, tasks);
    phaseNodes.push(card);
    list.append(card);
  });

  repaint = () => {
    const done = allTasks.filter(isDone).length;
    const share = allTasks.length ? done / allTasks.length : 0;
    line.style.setProperty('--p', share.toFixed(3));
    count.textContent = tp('progress', { done, total: allTasks.length });
    plan.phases.forEach((phase, i) => {
      const d = phase.tasks.filter(isDone).length;
      const text = `${d}/${phase.tasks.length}`;
      phaseCounts[i].textContent = text;
      navCounts[i].textContent = text;
      const complete = d === phase.tasks.length;
      phaseNodes[i].classList.toggle('is-complete', complete);
      navCounts[i].parentNode.classList.toggle('is-complete', complete);
    });
    reset.hidden = done === 0;
    // The plan count in the top bar (js/header.js).
    window.dispatchEvent(new CustomEvent('marea:progress', { detail: { done, total: allTasks.length } }));
  };
  repaint();

  /* What next */
  const next = el('section', 'plannext');
  const regions = linkWithArrow('a', tp('next.regions', vars), 'plannext__card panel');
  regions.href = 'regions.html';
  const advisor = linkWithArrow('button', tp('next.advisor'), 'plannext__card panel');
  advisor.addEventListener('click', () => toAdvisor('marea:ask', tp('next.advisorPrompt', vars)));
  next.append(regions, advisor);

  const grid = el('div', 'plan');
  grid.append(aside, list);
  // The stages open with a heading, like the score, region and lead sections around them.
  const stages = el('section', 'stages');
  stages.id = 'stages';
  stages.dataset.toc = 'plan.toc.stages';
  const stagesHead = el('header', 'where__head');
  stagesHead.append(el('p', 'label', tp('stagesLabel')), el('h2', '', tp('stagesTitle', { months: profile.months })));
  stages.append(stagesHead, grid);
  // After the advice: public partner and trade-fair leads matched to this profile (js/leads.js).
  const leads = renderLeads(profile, regionPick.then((rs) => rs.map((r) => r.key)).catch(() => []));
  // Real companies that took a route like this one (js/peers.js), right after the score.
  const nodes = [head, guestNote(), voyage, renderScore(profile, vars), renderGbaSection(profile), renderPeerSection(profile), renderZhihuSection(profile), where, stages, leads, next].filter(Boolean);
  root.replaceChildren(...nodes);
}

/* ───────── Start ───────── */

function render() {
  window.clearTimeout(genTimer);
  if (!record) { generating = false; renderEmpty(); return; }
  if (generating) { renderGenerating(); return; }
  renderPlan();
}

async function load() {
  record = await loadRecord();
  render();
}

subscribe((state, changed) => {
  if (changed.includes('user')) load();          // another account, another plan
  else if (changed.includes('lang')) render();
});

load();
