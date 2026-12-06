// "Where to look first": three regions suggested for a product profile, shown on the plan page.
//
// A simple, explainable match over the data the regional overview already has (each region's
// leading industries, its GDP and GDP per head). It is not a market study: the industry lists
// were written from general knowledge. A backend can replace pickRegions() with a real answer
// of the same shape.
const LOADERS = {
  vn: () => Promise.all([import('./data/vn-regions.js'), import('./data/vn-stats.js')]),
  my: () => Promise.all([import('./data/my-regions.js'), import('./data/my-stats.js')]),
};
export const DEFAULT_REGION_TYPE = { vn: 'province', my: 'state' };

// Product category → local industries whose firms are the likely buyers or channels for it.
const RELATED = {
  food: ['retail', 'tourism', 'agri'],
  beauty: ['retail', 'tourism'],
  electronics: ['retail', 'electronics', 'software'],
  machinery: ['machinery', 'electronics', 'automotive', 'semiconductors', 'steel', 'textiles', 'footwear', 'furniture', 'petrochem'],
  apparel: ['retail', 'tourism'],
  home: ['retail', 'furniture'],
  medical: ['medical', 'finance'],
  auto: ['automotive', 'machinery'],
  baby: ['retail'],
  other: ['retail'],
};
// Sold to factories and institutions rather than through shops: the local industry mix matters most.
const INDUSTRIAL = ['machinery', 'auto', 'medical'];
const HUBS = ['retail', 'ports', 'finance'];   // where importers and distributors tend to sit

// Position of each region when sorted by a figure: rank 1 is the largest, share runs 1 … 0.
function standing(keys, valueOf) {
  const sorted = keys.filter((k) => typeof valueOf(k) === 'number').sort((a, b) => valueOf(b) - valueOf(a));
  const out = {};
  sorted.forEach((k, i) => { out[k] = { rank: i + 1, share: sorted.length > 1 ? 1 - i / (sorted.length - 1) : 1 }; });
  return out;
}

/**
 * → [{ key, name, zh, type, industries: [keys worth naming as the reason], rank, wealthRank, total }], best first.
 *   To C:                 market size first, then income per head.
 *   To B, consumer goods: market size and trade hubs (importers and distributors sit in the big centres).
 *   To B, industrial:     regions whose leading industries would buy the product, then size.
 */
export async function pickRegions(profile, count = 3) {
  const [{ REGIONS }, { STATS }] = await LOADERS[profile.market]();
  const keys = Object.keys(REGIONS);
  const size = standing(keys, (k) => STATS[k]?.grdp);
  const wealth = standing(keys, (k) => STATS[k]?.perCapita);
  const related = RELATED[profile.category] || RELATED.other;
  const toConsumers = profile.mode === 'b2c';
  const industrial = INDUSTRIAL.includes(profile.category);
  const total = Object.keys(size).length;

  return keys.map((key) => {
    const region = REGIONS[key];
    const matched = region.industries.filter((i) => related.includes(i));
    const hubs = region.industries.filter((i) => HUBS.includes(i));
    const s = size[key]?.share ?? 0;
    const w = wealth[key]?.share ?? 0;
    let score;
    if (toConsumers) score = 4 * s + 1.5 * w + 0.5 * matched.length;
    else if (industrial) score = 2 * matched.length + 3 * s + 0.5 * hubs.length;
    else score = 3 * s + hubs.length + 0.5 * matched.filter((i) => !HUBS.includes(i)).length;
    return {
      key,
      name: region.name,
      zh: region.zh,
      type: region.type || DEFAULT_REGION_TYPE[profile.market],
      industries: [...new Set(toConsumers ? matched : [...matched, ...hubs])],
      rank: size[key]?.rank ?? null,
      wealthRank: wealth[key]?.rank ?? null,
      total,
      score,
    };
  }).sort((a, b) => b.score - a.score).slice(0, count);
}
