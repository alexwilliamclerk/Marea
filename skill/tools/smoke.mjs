// Temporary smoke test for the rules engine. Run: node tools/smoke.mjs
import { matchRoute, analyze, composeBrief } from '../lib/rules.js';

const cases = [
  '去越南做鞋还行吗',
  '做储能 BMS 的，年营收 8000 万，想去越南',
  '我们是做连接器和精密结构件的',
  '跨境美妆品牌想进越南',
];
for (const c of cases) {
  const r = matchRoute(c);
  console.log(`[route] ${c}  →  ${r.id} (${r.label})`);
}
const a = analyze({ product: '做储能 BMS 的，年营收 8000 万' });
console.log('\nanalyze land rows:', a.fourQuestions.where.land.map((l) => `${l.province}:${l.score}`).join(', '));
console.log('brief head:', composeBrief(a).split('\n')[0]);
