// marea 前端 /api/chat 契约 + 后端 Agent 契约的组稿层。
// 无 LLM 依赖：回答由知识包 + 规则引擎拼装；接入大模型时只需替换 composeAnswer。
import { analyze, composeBrief, matchRoute, SKILLS } from './rules.js';
import { runSkill } from './rules.js';
import { meta, myCases, vnRegionPolicy, vnCompliance } from './knowledge.js';

const LANG_NOTE = {
  zh: '',
  en: '(Demo build replies in Chinese — plug in an LLM to localize.) ',
  es: '(La demo responde en chino; conecte un LLM para localizar.) ',
};

const INTENTS = [
  { id: 'compliance', test: /合规|红线|法律|条例|牌照|许可|认证|注意事项|踩坑|体检/ },
  { id: 'cases', test: /案例|谁做过|对标|榜样|参考谁|同行|标杆|成功例子|失败/ },
  { id: 'policy', test: /地方政策|哪个省|地区政策|自贸区|绿色通道|经济特区|ifc/ },
  { id: 'shouldGo', test: /该不该|要不要|值得|机会|趋势|现在去|适不适合|能不能去/ },
  { id: 'where', test: /去哪|哪里|选址|区域|省市|北还|南还|落哪个/ },
  { id: 'cost', test: /花多少|成本|多少钱|工资|租金|地价|电价|报价|预算|费用/ },
  { id: 'risk', test: /风险|出事|罚款|补税|审查/ },
];

function section(result, intent) {
  const q = result.fourQuestions;
  const line = (e) => `· ${e.indicator}：${e.value}${e.caliber ? `（${e.caliber}）` : ''}`;
  switch (intent) {
    case 'shouldGo': return [
      `${result.route.label} —— ${result.route.verdict}`, '',
      '【该不该去】' + q.shouldGo.verdict, '',
      q.shouldGo.points.map(line).join('\n'),
    ].join('\n');
    case 'where': {
      const land = q.where.land.slice(0, 5).map((l) =>
        `· ${l.province}：紧张度 ${l.score}/5，入住率 ${l.occupancy}${l.rentYoY ? `，租金同比 ${l.rentYoY}` : ''} → ${l.advice}`);
      const rp = q.where.regionPolicy.slice(0, 2).flatMap((r) => [`· ${r.region}：${r.oneLine}`, ...r.policies.slice(0, 2).map((p) => `  - ${p.where}：${p.policy.slice(0, 60)}…`)]);
      return [`【去哪】${q.where.region}。${q.where.why}`, '', ...land, '', '地方政策：', ...rp].join('\n');
    }
    case 'cost': return [
      '【花多少】' + q.cost.verdict, '',
      q.cost.points.map(line).join('\n'), '',
      '提醒：工业用地租金是 50 年租期一次性总价，不是年租。',
    ].join('\n');
    case 'risk': return [
      '【会不会出事】' + q.risk.verdict, '',
      q.risk.points.map((r) => `· ${r.time}｜${r.event}：${r.change}`).join('\n'), '',
      '「通过日」与「生效日」普遍相隔 3–15 个月，排方案时以生效日为准。',
    ].join('\n');
    default: return composeBrief(result);
  }
}

/* ───────── 意图 → 技能（马来西亚与合规类直接跑技能 runner） ───────── */
function intentToSkill(intent) {
  return { compliance: 'compliance_check', cases: null, policy: null }[intent] ?? null;
}

function malaysiaAnswer(message) {
  const hay = message.toLowerCase();
  // 案例/对标 → 按行业挑案例
  if (/案例|谁做过|对标|同行|标杆|参考谁|成功/.test(hay)) {
    const r = runSkill('case_benchmark', { product: message });
    return { text: r.sections.map((s) => `【${s.title}】\n${s.items.join('\n')}`).join('\n\n'), sources: r.sources };
  }
  // 州/落点 → 州对比
  if (/州|落点|雪兰莪|槟城|柔佛|霹雳|巴生谷|哪里建|仓放/.test(hay)) {
    return {
      text: ['【各州落点怎么选】', ...myCases.states.map((s) => `· ${s.state}：适合${s.fit}。${s.note}`)].join('\n'),
      sources: [{ title: '《马来西亚出海案例调研报告·完整版》2026Q4 · 各州营商环境对比', url: '' }],
    };
  }
  // 清真/合规/门槛 → 清真详解 + 清单
  if (/清真|halal|认证|合规|门槛|税|雇佣|主体|ssm/.test(hay)) {
    return {
      text: ['【三道硬门槛 + 合规速查】',
        ...myCases.checklist.map((c) => `· ${c.item}：${c.detail}`), '',
        '清真认证实操：JAKIM（MYeHALAL 线上申请），本土申请费仅 20 林吉特、15–30 个工作日；前置条件为 SSM 注册 + PBT 执照 + 卫生部注册 + 已运营 3 个月；全流程实耗 3–6 个月——认证费本身低，真成本在供应链改造（明胶/乳化剂/香精溯源，原料成本上浮 10–30%）。'].join('\n'),
      sources: [{ title: '《马来西亚出海案例调研报告·完整版》2026Q4 · 合规清单/清真实操', url: '' }],
    };
  }
  // 平台/物流/直播 → 运营规则
  if (/shopee|tiktok|lazada|平台|物流|海外仓|直播|账期/.test(hay)) {
    return {
      text: ['【平台与履约】', ...myCases.rules.map((r) => `· ${r.item}：${r.detail}`)].join('\n'),
      sources: [{ title: '《马来西亚出海案例调研报告·完整版》2026Q4 · 平台与基建专题', url: '' }],
    };
  }
  // 默认：市场速览 + 按行业对案例
  const r = runSkill('market_snapshot', { market: 'my' });
  const cases = runSkill('case_benchmark', { product: message });
  const text = [
    r.summary, '',
    r.sections[0].items.slice(0, 5).join('\n'), '',
    `同赛道样本：${cases.summary}`, '',
    '——数据截止 2026-11（引 Ipsos、墨腾创投、公司年报）；想深入哪块（案例/州落点/清真合规/平台运营）直接问。',
  ].join('\n');
  return { text, sources: r.sources };
}

function policyAnswer() {
  const routes = vnRegionPolicy.routes.map((r) => `· ${r.route}：${r.detail}`);
  const regions = vnRegionPolicy.regions.map((r) => `· ${r.region} → ${r.oneLine}${r.blocker ? `（堵点：${r.blocker}）` : ''}`);
  return {
    text: ['【按行业选地区的路线】', ...routes, '', '【六大区一句话】', ...regions].join('\n'),
    sources: [{ title: '《越南政策全图：按地区与趋势》2026Q4 · 地区×趋势速查矩阵', url: '' }],
  };
}

function complianceAnswer(message) {
  const r = runSkill('compliance_check', { product: message });
  const redlineBlock = r.sections.find((s) => s.key === 'redlines');
  const stageBlocks = r.sections.filter((s) => s.key.startsWith('stage_'));
  const text = [
    `【九条红线】`, ...redlineBlock.items.slice(0, 5), '', '（还有 4 条：生效日表常看、劳动程序合规、不做影子转口、环保按达标运行）', '',
    ...stageBlocks.slice(0, 2).flatMap((s) => [`【${s.title}】`, ...s.items.slice(0, 3), '']),
    '——完整五阶段清单用「合规体检」能力，或直接问我某个阶段。',
  ].join('\n');
  return { text, sources: r.sources };
}

function failureAnswer(message) {
  const r = runSkill('failure_cases', { product: message });
  const caseBlock = r.sections[0];
  return {
    text: [`【${caseBlock.title}】`, ...caseBlock.items.slice(0, 4), '', '每条红线背后都是一个真实败局——「AI 给答案，我们给证据和后果」。'].join('\n'),
    sources: r.sources,
  };
}

function skillsHelp() {
  return {
    text: ['我是出海落地决策助手，能做这几件事（对应分析任务的能力清单）：',
      ...SKILLS.map((s) => `· ${s.id}｜${s.name}（${s.markets.join('/')}）：${s.description}`), '',
      '直接用一句话描述你的处境最有效，例如：「做储能 BMS 的，年营收 8000 万，想去越南」或「我们是做跨境美妆的，想先试马来西亚」。'].join('\n'),
    sources: [],
  };
}

/** Compose the answer text + sources for one chat turn (frontend-direct mode). */
export function composeAnswer({ message = '', context = {} } = {}) {
  const scene = context.scene ?? 'advisor';
  const langNote = LANG_NOTE[context.lang] ?? '';
  const text0 = String(message ?? '');

  if (scene === 'support') {
    return {
      text: `${langNote}你好，这里是 Marea 客服。我可以帮你查越南与马来西亚市场的数据与判断：市场速览、四问落地分析、选址与用地、合规体检、失败案例警示、同行案例对标。把你的产品和处境直接发给我（例如"做储能 BMS 的，年营收 8000 万，想去越南"）。数据截止 ${meta.dataCutoff}，口径以配套底表为准。`,
      sources: [],
    };
  }
  if (scene === 'quick') {
    const ans = answerCore(message, context);
    const first = ans.text.split('\n').filter(Boolean).slice(0, 3).join('；');
    return { text: langNote + first, sources: ans.sources };
  }
  const ans = answerCore(message, context);
  return {
    text: [langNote + ans.text, '', `—— 数据截止 ${meta.dataCutoff}${context.market === 'my' ? '（马来西亚：引 Ipsos/墨腾创投/公司年报）' : `，汇率 ${meta.fxVndPerUsd} 越盾/美元`}；紧张度为产品化评分，不作为投资建议。`].join('\n'),
    sources: ans.sources,
  };
}

function answerCore(message, context = {}) {
  const hay = message.toLowerCase();
  const market = context.market === 'my' ? 'my' : 'vn';

  // 能力询问
  if (/你能做什么|怎么用|有哪些功能|help|能力/.test(hay)) return skillsHelp();

  // 马来西亚：完整回答
  if (market === 'my') return malaysiaAnswer(message);

  // 越南：政策/合规/案例意图
  if (/地方政策|哪个省|地区政策|去哪个区|六大区|自贸区|经济特区|ifc/.test(hay)) return policyAnswer();
  if (/合规|红线|法律|条例|牌照|认证|体检|踩坑/.test(hay)) return complianceAnswer(message);
  if (/失败|败局|翻车|赔|罚单/.test(hay)) return failureAnswer(message);

  // 四问
  const profile = context.profile ?? {};
  const subject = [profile.name, profile.desc, message].filter(Boolean).join(' ');
  const result = analyze({ product: subject });
  const intent = INTENTS.find((i) => i.test.test(hay))?.id;
  return { text: section(result, intent), sources: result.sources };
}

/** Split text into SSE-sized chunks. */
export function chunkText(text, size = 32) {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) chunks.push(text.slice(i, i + size));
  return chunks;
}

export { analyze, matchRoute, SKILLS };
