// Demo plan generator: turns a product profile into a staged plan using the templates in the
// locale files (plan.tasks, plan.compliance, plan.origin). It stands in for the AI until the
// backend returns plans of the same shape:
//
//   { summary: [paragraph, …],
//     phases: [{ title, desc, note, window: [fromWeek, toWeek], focus, skim,
//                tasks: [{ id, title, detail, tag }] }] }
//
// Task ids are stable across languages, so ticked items survive a language switch.
import { t } from './i18n.js';
import { getState } from './store.js';

const SHARE = [0.2, 0.3, 0.25, 0.25];   // how the timeline is split across the four stages
// Which stage answers "what do you want solved first".
const FOCUS_PHASE = {
  b2b: { compliance: 0, buyers: 1, pricing: 3, logistics: 3 },
  b2c: { compliance: 0, pricing: 1, logistics: 2, buyers: 3 },
};

const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));

// Everything a template sentence may refer to, in the current language.
// The tariff note for this origin and market. A seller in Hong Kong also gets the ASEAN–Hong Kong
// FTA (goods of Hong Kong origin); a seller in Macao is told Macao-origin goods have no such
// preference. Goods made on the Mainland keep the China note either way.
export function tariffNote(profile, market = profile.market) {
  const base = t(`plan.origin.${profile.origin}_${market}`);
  const extra = profile.origin === 'cn' && ({ hongkong: 'plan.origin.hk', macao: 'plan.origin.mo' })[profile.city];
  return extra ? `${base} ${t(extra)}` : base;
}

export function profileVars(profile) {
  const certs = profile.certs.map((c) => t(`profile.cert.${c}`)).join(t('profile.listSep'));
  return {
    product: profile.name,
    category: t(`profile.cat.${profile.category}`),
    origin: t(`ctx.${profile.origin}`),
    market: t(`ctx.${profile.market}`),
    mode: t(`ctx.${profile.mode}`),
    months: profile.months,
    certs,
    ...t(`plan.local.${profile.market}`),
  };
}

function windows(months) {
  const total = Math.round(months * 4.34);
  let from = 1;
  let acc = 0;
  return SHARE.map((share, i) => {
    acc += share;
    const to = i === SHARE.length - 1 ? total : Math.max(from, Math.round(total * acc));
    const span = [from, to];
    from = to + 1;
    return span;
  });
}

export function buildPlan(profile) {
  const { market, mode, origin, category, experience, focus, certs } = profile;
  const vars = profileVars(profile);
  const steps = t(`playbook.${mode}`);
  const notes = t(`playbook.notes.${market}_${mode}`);
  const base = t(`plan.tasks.${mode}`);
  const spans = windows(profile.months);
  const certsStage = 1;                        // buyer pack (To B) / listing (To C)
  const certsTask = mode === 'b2b' ? 1 : 0;
  const glue = getState().lang === 'zh' ? '' : ' ';   // Chinese sentences join without a space

  const phases = steps.map((step, i) => {
    const tasks = base[i].map((task, j) => {
      let detail = fill(task.detail, vars);
      if (certs.length && i === certsStage && j === certsTask) detail += glue + t('plan.extra.certs', vars);
      return { id: `${mode}.${i}.${j}`, title: fill(task.title, vars), detail, tag: null };
    });
    if (i === 0) {
      if (experience === 'new') {
        const starter = t('plan.extra.starter');
        tasks.unshift({ id: 'x.starter', title: starter.title, detail: starter.detail, tag: 'starter' });
      }
      tasks.push(
        { id: `c.${market}.${category}`, title: t('plan.compliance.title', vars), detail: t(`plan.compliance.${market}.${category}`), tag: 'compliance' },
        { id: `o.${origin}.${market}`, title: t('plan.origin.title'), detail: tariffNote(profile, market), tag: 'origin' },
      );
    }
    return {
      title: step.title,
      desc: step.desc,
      note: notes[i],
      window: spans[i],
      focus: FOCUS_PHASE[mode][focus] === i,
      skim: i === 0 && experience === 'selling',
      tasks,
    };
  });

  const summary = [
    t('plan.summary.intro', vars),
    t(`plan.summary.exp.${experience}`),
    ...(certs.length ? [t('plan.summary.certs', vars)] : []),
    t('plan.summary.timeline', vars),
  ];

  return { summary, phases };
}
