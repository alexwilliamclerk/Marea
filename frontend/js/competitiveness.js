// Competitiveness scorecard: six dimensions scored 0–100 from the product profile and the
// seller's self-assessment, an overall score weighted by sales model, and the weakest three
// as "what to improve first".
//
// A rule of thumb for the demo, not a market study: the weights and points below are judgement
// calls, written to be easy to explain and to change. A backend can return the same shape
// instead (see README).

export const DIMENSIONS = ['price', 'compliance', 'local', 'channels', 'delivery', 'trust'];

const WEIGHTS = {
  b2b: { price: 0.2, compliance: 0.2, local: 0.15, channels: 0.15, delivery: 0.2, trust: 0.1 },
  b2c: { price: 0.2, compliance: 0.15, local: 0.2, channels: 0.1, delivery: 0.15, trust: 0.2 },
};

// Free-trade preferences a seller from this origin can use in this market (see plan.origin copy).
const HAS_FTA = { cn_vn: true, cn_my: true, eu_vn: true };

// Which certifications count for which category; halal is weighed separately for Malaysia.
const RELEVANT = {
  fda: ['food', 'beauty', 'medical'],
  ce: ['electronics', 'machinery', 'medical', 'baby', 'auto'],
  organic: ['food', 'baby'],
};
const HALAL_MATTERS = ['food', 'beauty', 'medical', 'baby'];

const clamp = (v) => Math.max(5, Math.min(95, Math.round(v)));
export const levelOf = (score) => (score >= 75 ? 'high' : score >= 55 ? 'mid' : 'low');

/**
 * → { overall, level, dims: [{ key, score, level, weight, facts }], priorities: [dim, dim, dim] }
 * `facts` says what each score rests on, for the page to put into words:
 *   price: { fta }       compliance: { held: [cert keys], halalMissing }
 */
export function assess(profile) {
  const { market, mode, category, origin, certs, experience } = profile;
  const ftaUsable = Boolean(HAS_FTA[`${origin}_${market}`]);

  const price = { premium: 45, par: 63, value: 82 }[profile.price] + (ftaUsable ? 8 : 0);

  const halalMatters = market === 'my' && HALAL_MATTERS.includes(category);
  const held = certs.filter((c) => (c === 'halal' ? halalMatters : c === 'iso' ? mode === 'b2b' : RELEVANT[c]?.includes(category)));
  let compliance = 45 + held.filter((c) => c !== 'halal').length * 12 + (held.includes('halal') ? 30 : 0) + (experience === 'selling' ? 10 : 0);
  const halalMissing = halalMatters && !certs.includes('halal');
  if (halalMissing) compliance = Math.min(compliance, 52);

  // English is a working business language in Malaysia, much less so in Vietnam.
  const local = { native: 25, english: market === 'my' ? 70 : 50, local: 90 }[profile.materials];
  const channels = { new: 30, exporting: 58, selling: 85 }[experience];
  const delivery = ({ small: 40, steady: 68, scale: 88 }[profile.supply] + { none: 30, remote: 58, local: 88 }[profile.service]) / 2;
  const trust = { none: 30, some: 65, brand: 88 }[profile.proof] + Math.min(8, certs.length * 4);

  const raw = { price, compliance, local, channels, delivery, trust };
  const weights = WEIGHTS[mode];
  const dims = DIMENSIONS.map((key) => {
    const score = clamp(raw[key]);
    return { key, score, level: levelOf(score), weight: weights[key] };
  });
  dims.find((d) => d.key === 'price').facts = { fta: ftaUsable };
  dims.find((d) => d.key === 'compliance').facts = { held, halalMissing };

  const overall = Math.round(dims.reduce((sum, d) => sum + d.score * d.weight, 0));
  // Weakest first; between equal scores, the one that weighs more for this sales model.
  const priorities = [...dims].sort((a, b) => a.score - b.score || b.weight - a.weight).slice(0, 3);
  return { overall, level: levelOf(overall), dims, priorities };
}
