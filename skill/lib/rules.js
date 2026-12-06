// Judgment engine: turns the knowledge packs into structured, citable answers.
// 产品定位：不写"越南很热"的汇总，直接回答四个决定——该不该去 / 去哪 / 花多少 / 会不会出事。
// 每条证据都带口径；引用铁律写在这里，任何输出都必须能通过 docs/内容与工作流规范.md 的自检。
import { meta, records, findRecord, filterRecords, vnCompliance, vnRegionPolicy, myCases } from './knowledge.js';

/* ───────── 引用铁律（口径提示，随证据一起返回） ───────── */
export const IRON_RULES = [
  '所有数值均来自配套底表（数据截止 ' + (meta.dataCutoff ?? '见底表') + '），同一指标可能存在多口径，引用必须带口径和年份',
  'FDI「注册额」是意向、「到位额」才是真金白银，两者不可混用',
  '工业用地租金为「50 年租期一次性总价」，不是年租；现成厂房（RBF）才是月租口径',
];

const DISCLAIMER = '用地紧张度 1–5 为产品化主观评分，不作为投资建议；金额与比率请以底表口径为准。';
const SRC = {
  sheet: (n, t) => ({ title: `《越南经济与土地数据底表》${meta.quarter ?? ''} · ${n} ${t}`, url: '' }),
  compliance: (s) => ({ title: `《越南合规：法律条例与失败案例》2026Q4 · ${s ?? ''}`.trim(), url: '' }),
  regionPolicy: (s) => ({ title: `《越南政策全图：按地区与趋势》2026Q4 · ${s ?? ''}`.trim(), url: '' }),
  my: (s) => ({ title: `《马来西亚出海案例调研报告·完整版》2026Q4 · ${s ?? ''}`.trim(), url: '' }),
};

/* ───────── 行业 → 落地路线（结构性规则，季度间稳定） ───────── */
const INDUSTRY_ROUTES = [
  {
    id: 'electronics', label: '电子 / 半导体供应链',
    keywords: ['电子', '半导体', '芯片', '集成电路', '晶圆', '封装', '测试', '元器件', '零部件', '连接器',
      'pcba', 'smt', '3c', '消费电子', '手机', '电脑', '显示器', '面板', '精密', '模具', '结构件'],
    verdict: '最确定的赛道——越南产业升级真实发生，电子出口一枝独秀',
    region: '北方（红河三角洲）', provinces: ['北宁', '太原', '海防', '广宁', '兴安'],
    why: '三星/LG/富士康/立讯的配套缺口集中在北宁、太原、海防、广宁；河内是政治中心、海防是深水港，从深圳到北宁陆运只要 2–3 天。客户是电子品牌的话，答案基本在北纬 21 度以北。',
    policy: ['投资法', '数字技术', '半导体', 'AI'],
    vnRegions: ['north'], myIndustries: ['制造业', '电子'],
  },
  {
    id: 'light-industry', label: '传统轻工（纺织/鞋/家具）',
    keywords: ['纺织', '服装', '成衣', '鞋', '家具', '箱包', '玩具', '木材', '木制品'],
    verdict: '红利期已过——今天进入面对的是饱和市场',
    region: '南方为主，但不建议作为主营赛道新进入',
    provinces: ['胡志明市', '同奈', '西宁'],
    why: '纺织、鞋、木材 2026 年增速只有 1–2%，且面临美国反倾销审查和原产地规则收紧。政策不再倾斜（无特别优惠，仅中小企业 30% 所得税减免），靠成本与订单生存。',
    policy: ['原产地', '反倾销', '中小企业'],
    vnRegions: ['southeast'], myIndustries: ['制造业'],
  },
  {
    id: 'energy', label: '储能 / 光伏 / 数据中心',
    keywords: ['储能', '光伏', '电池', 'bms', '逆变器', '变压器', '电缆', '充电桩', '数据中心', '算力', '云计算', 'server', '电源', '机电', '温控', '精密空调'],
    verdict: '两边都有机会——电力缺口是结构性的（修订版 PDP8 只有约 5% 规划容量投运），但落地卡在并网与审批',
    region: '南北皆可，跟客户走',
    provinces: ['北宁', '海防', '胡志明市', '同奈', '西宁'],
    why: '工贸部已把数据中心、AI 算力、EV 充电、空调用电列为重点新增负载；对储能、光伏、变压器、电缆是订单，对高耗能制造是成本与审批风险。',
    policy: ['投资法', 'PDP', '个人数据', 'AI', '电价'],
    vnRegions: ['north', 'southeast'], myIndustries: ['数字基建', '制造业'],
  },
  {
    id: 'consumer', label: '消费 / 电商 / 零售',
    keywords: ['消费', '电商', '零售', '跨境', '直播', 'shopee', 'tiktok', 'lazada', '食品', '美妆', '饮料', '小家电', '快消', '品牌', '茶饮', '餐饮', '潮玩', '母婴', '宠物'],
    verdict: '内需增长快于制造侧——零售 +13.4%、电商 GMV +19%、Q3 单季 +51.6%',
    region: '南方（胡志明市都市圈）',
    provinces: ['胡志明市', '同奈', '西宁'],
    why: '隆城机场 2026 年 9 月试运行、年底商业运营，航空物流半径会重塑南部布局；Shopee 与 TikTok Shop 双寡头格局基本定型，直播带货主体须登记。',
    policy: ['电商', '直播', 'PDP', '个人数据', '跨境电商'],
    vnRegions: ['southeast'], myIndustries: ['电商零售', '跨境消费', '潮玩零售'],
  },
  {
    id: 'logistics', label: '物流 / 仓储 / 国际货代',
    keywords: ['物流', '仓储', '货代', '运输', '港口', '报关', '国际物流', '海外仓', '快递'],
    verdict: '南北两个枢纽都有结构性机会',
    region: '北方海防（深水港+自贸区）与南方胡志明（隆城机场）',
    provinces: ['海防', '胡志明市', '同奈', '广宁'],
    why: '海防自由贸易区（全国第一个，6,200+ 公顷）优先半导体、数字基础设施、物流；南方看隆城机场航空物流红利。',
    policy: ['投资法', '国际物流'],
    vnRegions: ['north', 'southeast'], myIndustries: ['跨境物流'],
  },
  {
    id: 'agri', label: '农产品 / 食品加工 / 冷链',
    keywords: ['农产品', '果蔬', '水产', '咖啡', '腰果', '冷链', '食品加工', '种植', '养殖', '大米', '水果'],
    verdict: '果蔬是唯一有惊喜的农产品类（11 个月接近 100 亿美元，11 月单月 +30.2%）',
    region: '南部湄公河三角洲（原料）+ 南方加工',
    provinces: ['芹苴', '前江', '胡志明市'],
    why: '湄公河三角洲是全国粮仓+水产，受海水入侵影响，加工与冷链是明确缺口；劳动力成本最低但物流与配套弱。',
    policy: ['特别消费税', '食品'],
    vnRegions: ['mekong', 'highland'], myIndustries: ['跨境消费'],
  },
  {
    id: 'software', label: '软件 / SaaS / 数字服务',
    keywords: ['软件', 'saas', '办公', 'erp', 'crm', '数字化', 'it服务', '人工智能应用', 'ai应用', '游戏'],
    verdict: '越南数字监管成网（AI 报备、电商登记、PDP），合规即门槛也即市场',
    region: '河内/胡志明（总部与研发）+ 岘港 IFC（税优）',
    provinces: ['河内', '胡志明市', '岘港'],
    why: '《人工智能法》要求境外 AI 提供方设法定联系人；PDP 法管数据出境；岘港 IFC 给企业所得税与个税优惠（外籍员工免个税至 2030 年底）。',
    policy: ['AI', 'PDP', '个人数据', '电商', '投资法'],
    vnRegions: ['central', 'north'], myIndustries: ['数字服务'],
  },
];

const DEFAULT_ROUTE = {
  id: 'general', label: '综合制造 / 其他',
  keywords: [],
  verdict: '越南整体处于外资制造业驱动的扩张期，但行业分化极大，须先定位自身赛道',
  region: '视行业而定（电子→北方，消费→南方）',
  provinces: ['北宁', '海防', '胡志明市', '同奈'],
  why: '三条曲线（GDP/IIP/FDI）同向向上，说明是实体扩张；但「越南制造业景气」对电子成立、对轻工不成立，先核对自己的行业。',
  policy: ['投资法', 'VAT'],
  vnRegions: ['north', 'southeast'], myIndustries: ['制造业'],
};

export function matchRoute(text) {
  const hay = String(text ?? '').toLowerCase();
  if (!hay) return DEFAULT_ROUTE;
  let best = null;
  let bestHits = 0;
  for (const route of INDUSTRY_ROUTES) {
    const hits = route.keywords.reduce((n, kw) => n + (hay.includes(kw) ? 1 : 0), 0);
    if (hits > bestHits) { best = route; bestHits = hits; }
  }
  return best ?? DEFAULT_ROUTE;
}

/* ───────── 紧张度 → 行动建议（产品固定映射） ───────── */
export function tightnessAdvice(row) {
  const score = parseInt(String(row['综合紧张度 1–5'] ?? row['综合紧张度 1-5'] ?? ''), 10);
  const name = row['省市'] ?? '';
  const advice = score >= 5 ? '完全没地。只谈现成厂房和周边省，总部/研发可留'
    : score === 4 ? '先锁后谈：先签现成厂房锁定产能，再谈二期土地'
    : score === 3 ? '机会窗口在收窄，6 个月内锁定园区意向地块'
    : score === 2 ? '地不缺，谈的是配套与工人；适合大项目一次性锁大片'
    : '地最多、价最低，可从容选址；招工需提前约 12 个月布局';
  return { province: name, score: Number.isNaN(score) ? null : score, occupancy: row['园区入住率'] ?? '', rentYoY: row['租金同比'] ?? '', newSupply: row['2026–28 新增供应'] ?? '', conclusion: row['结论'] ?? '', advice };
}

/* ───────── 失败案例 / 红线 / 地区政策（新知识包的检索） ───────── */
function matchCaseCategories(text) {
  const hay = String(text ?? '').toLowerCase();
  const hits = [];
  for (const [cat, kws] of Object.entries(vnCompliance.caseCategoryKeywords ?? {})) {
    if (kws.some((kw) => hay.includes(kw))) hits.push(cat);
  }
  return hits.length ? hits : ['环境', '原产地', '全球围堵']; // 通用默认：最有普遍意义的三类
}

export function failureCases(text, limit = 5) {
  const cats = matchCaseCategories(text);
  const rows = vnCompliance.cases.filter((c) => cats.includes(c.category));
  return rows.slice(0, limit).map((c) => ({
    category: c.category, title: c.title, loss: c.loss, fact: c.fact, lesson: c.lesson, source: c.source,
  }));
}

export function redlines() {
  return vnCompliance.redlines.map((r) => ({ n: r.n, rule: r.rule, why: r.why }));
}

export function stagesFor(text, limit = 5) {
  // 优先返回与行业相关的阶段：制造类多看运营，电商类多看数字与运营，其余全给（截断）。
  const hay = String(text ?? '').toLowerCase();
  const order = vnCompliance.stages;
  const digitalBiz = /电商|saas|软件|app|直播|数据|平台/.test(hay);
  const sorted = digitalBiz
    ? [...order].sort((a) => (a.key === 'digital' ? -1 : a.key === 'operation' ? 0 : 1))
    : order;
  return sorted.slice(0, limit).map((s) => ({ key: s.key, stage: s.stage, laws: s.laws }));
}

export function regionPolicyFor(regionKeys, limit = 6) {
  const picked = regionKeys?.length
    ? vnRegionPolicy.regions.filter((r) => regionKeys.includes(r.key))
    : vnRegionPolicy.regions;
  return picked.slice(0, limit).map((r) => ({
    region: r.region, oneLine: r.oneLine, blocker: r.blocker ?? '',
    policies: r.policies.slice(0, 4).map((p) => ({ where: p.where, policy: p.policy })),
  }));
}

export function policyCalendar(limit = 14) {
  return vnRegionPolicy.national.slice(0, limit).map((p) => ({
    policy: p.policy, gist: p.gist, effective: p.effective,
  }));
}

/* ───────── 马来西亚检索 ───────── */
export function matchMyIndustries(text) {
  const route = matchRoute(text);
  return route.myIndustries ?? ['制造业'];
}

export function myCasesFor(text, limit = 4) {
  const inds = matchMyIndustries(text);
  const hay = String(text ?? '').toLowerCase();
  const scored = myCases.cases.map((c) => {
    let s = inds.includes(c.industry) ? 1 : 0;
    if (hay && (c.company + c.actions + c.lesson).toLowerCase().includes(hay.slice(0, 12))) s += 2;
    return { c, s };
  }).sort((a, b) => b.s - a.s);
  return scored.slice(0, limit).map(({ c }) => c);
}

/* ───────── 四问分析（市场准入 / 落地决策） ───────── */
function ev(sheetId, title, record, fields) {
  const indicator = fields.label ?? Object.values(record)[0];
  const valueParts = fields.valueCols.map((c) => record[c]).filter(Boolean);
  return {
    sheet: sheetId, title,
    indicator, value: valueParts.join(' · '),
    caliber: fields.caliberCol ? record[fields.caliberCol] ?? '' : '',
    note: fields.noteCol ? record[fields.noteCol] ?? '' : '',
  };
}

export function analyze(input = {}) {
  const text = [input.product, input.industry, input.query].filter(Boolean).join(' ').trim();
  const route = matchRoute(text);
  const provinces = route.provinces;

  /* 1. 该不该去 —— 三条曲线是否同向 */
  const shouldGo = {
    verdict: '增长在加速，不是放缓：GDP、工业、外资三条曲线同向向上，这一轮是外资制造业驱动的实体扩张',
    points: [
      ev('01', '经济总览', findRecord('01', ['GDP 增速', '2025 全年']), { valueCols: ['数值', '年份 / 口径'], label: 'GDP 增速（2025 全年）' }),
      ev('01', '经济总览', findRecord('01', ['9.01']), { valueCols: ['数值', '年份 / 口径'], label: 'GDP 增速（2026 年 1–9 月）' }),
      ev('01', '经济总览', findRecord('01', ['IIP 工业产出']), { valueCols: ['数值', '年份 / 口径'], label: '工业生产指数（IIP）' }),
      ev('01', '经济总览', findRecord('01', ['FDI 注册额', '503.6']), { valueCols: ['数值', '年份 / 口径'], label: 'FDI 注册额' }),
      ev('01', '经济总览', findRecord('01', ['FDI 到位额', '210.7']), { valueCols: ['数值', '年份 / 口径'], label: 'FDI 到位额' }),
    ].filter(Boolean),
  };

  /* 2. 去哪 —— 行业路线 + 紧张度 + 地方政策 */
  const landRows = provinces
    .map((p) => records('08').find((r) => String(r['省市'] ?? '').includes(p)))
    .filter(Boolean)
    .map(tightnessAdvice);
  const where = {
    region: route.region, provinces, why: route.why,
    land: landRows.length ? landRows : records('08').slice(0, 4).map(tightnessAdvice),
    regionPolicy: regionPolicyFor(route.vnRegions),
  };

  /* 3. 花多少 —— 要素成本 + 用地成本 */
  const costPoints = [
    ev('09', '要素成本', findRecord('09', ['最低工资', '一区']), { valueCols: ['数值', '单位', '口径 / 时间'], label: '最低月工资（一区）' }),
    ev('09', '要素成本', findRecord('09', ['平均收入']), { valueCols: ['数值', '单位', '口径 / 时间'], label: '劳动者平均收入' }),
    ev('09', '要素成本', findRecord('09', ['电价', '零售电价']), { valueCols: ['数值', '单位', '口径 / 时间'], label: '平均零售电价' }),
    ev('09', '要素成本', findRecord('09', ['社保']), { valueCols: ['数值', '单位', '口径 / 时间'], label: '雇主社保综合成本' }),
  ];
  for (const p of provinces.slice(0, 2)) {
    const rent = records('07').find((r) => String(r['地区 / 城市'] ?? '').includes(p) && String(r['指标'] ?? '').includes('租金'));
    if (rent) costPoints.push(ev('07', '土地与园区', rent, { valueCols: ['数值', '环比 / 同比'], label: `${p} 工业用地租金（50 年一次性）`, caliberCol: '口径' }));
  }
  const cost = { verdict: '便宜，但不是全都便宜——工资是最大优势，电是真正瓶颈；工业地租是 50 年一次性总价，不是年租', points: costPoints.filter(Boolean) };

  /* 4. 会不会出事 —— 政策日历 + 按行业匹配的失败案例 + 九条红线 */
  const policyTerms = route.policy;
  const riskRows = policyTerms
    .flatMap((term) => filterRecords('10', term).map((r) => ({ ...r, _term: term })))
    .filter((r, i, arr) => arr.findIndex((x) => x['政策 / 事件'] === r['政策 / 事件']) === i)
    .slice(0, 6);
  const risk = {
    verdict: '合规从知识变成时间表：同一份商业计划，2026 年 6 月递交和 8 月递交，适用的是两部不同的法',
    points: riskRows.map((r) => ({
      time: r['时间'] ?? '', event: r['政策 / 事件'] ?? r['政策/事件'] ?? '', change: r['变了什么'] ?? r['影响'] ?? '', note: r['注意'] ?? '',
    })),
    caseWarnings: failureCases(text, 4),
    redlines: redlines().slice(0, 9),
  };

  const matchedIndustry = filterRecords('02', route.keywords[0] ?? '')[0] ?? null;

  return {
    route: { id: route.id, label: route.label, verdict: route.verdict, industryRow: matchedIndustry },
    fourQuestions: { shouldGo, where, cost, risk },
    caliber: IRON_RULES,
    sources: records('11').filter((r) => {
      const hay = Object.values(r).join(' ');
      return route.keywords.some((kw) => hay.includes(kw)) || /FDI|GDP|园区|租金/.test(hay);
    }).slice(0, 8).map((r) => ({ title: `${r['来源'] ?? ''} ${r['数据 / 结论'] ?? r['数据/结论'] ?? ''}`.trim(), url: r['链接'] ?? '' }))
      .concat([SRC.compliance('失败案例库'), SRC.regionPolicy('地区政策')]),
    disclaimer: DISCLAIMER,
  };
}

/* ───────── 后端 result 形状：{summary, sections, sources, disclaimer} ───────── */
function makeResult(summary, sections, sources) {
  return { summary, sections, sources, disclaimer: DISCLAIMER };
}

/* ═════════ 技能注册表（= 后端 task_type 清单，队友按此接前端下拉框） ═════════ */
export const SKILLS = [
  {
    id: 'market_entry', name: '落地决策四问分析', markets: ['vn'],
    description: '输入产品与处境，输出该不该去/去哪/花多少/会不会出事的四问结构化判断，每条证据带口径与出处',
    input: 'product（产品与处境描述，必填）；origin 可选',
  },
  {
    id: 'site_selection', name: '选址与用地建议', markets: ['vn'],
    description: '按行业给出省份路线图：六大区地方政策 + 分省用地紧张度 1–5 + 行动建议（先锁后谈等）',
    input: 'product 或 industry（用于行业定位）；province 可选（聚焦某省）',
  },
  {
    id: 'compliance_check', name: '合规体检', markets: ['vn'],
    description: '按落地五阶段（准入/土地建设/运营/数字数据/退出）输出法律清单 + 九条红线 + 与行业相关的踩坑点',
    input: 'product 或 industry；stage 可选（entry/land/operation/digital/exit）',
  },
  {
    id: 'failure_cases', name: '失败案例警示', markets: ['vn'],
    description: '七类失败案例库（环境/原产地/股权土地/税务/劳资/品牌/全球围堵）按行业匹配，损失数字做标题——「AI 给答案、我们给证据和后果」',
    input: 'product 或 industry；category 可选（七类之一）',
  },
  {
    id: 'case_benchmark', name: '同行案例对标', markets: ['my'],
    description: '马来西亚 12 个已跑通的中国出海案例（正反两面）按行业匹配：进入模式/本地化动作/成效/启示',
    input: 'product 或 industry',
  },
  {
    id: 'market_snapshot', name: '市场速览', markets: ['vn', 'my'],
    description: '一页看懂市场：核心指标 + 判断（vn 用经济底表，my 用案例报告宏观部分）',
    input: '无必填；market 决定输出哪个市场',
  },
];

export function getSkill(id) {
  return SKILLS.find((s) => s.id === id) ?? null;
}

/* ───────── 各技能实现（统一返回后端 result 形状） ───────── */
function runMarketEntry(input) {
  const r = analyze(input);
  const q = r.fourQuestions;
  const sections = [
    { key: 'positioning', title: '定位判断', items: [`${r.route.label} —— ${r.route.verdict}`] },
    { key: 'should_go', title: '一、该不该去', items: [q.shouldGo.verdict, ...q.shouldGo.points.map((e) => `${e.indicator}：${e.value}${e.caliber ? `（${e.caliber}）` : ''}`)] },
    { key: 'where', title: '二、去哪', items: [`${q.where.region}。${q.where.why}`, ...q.where.land.map((l) => `${l.province}：紧张度 ${l.score}/5，入住率 ${l.occupancy}${l.rentYoY ? `，租金同比 ${l.rentYoY}` : ''} → ${l.advice}`), ...q.where.regionPolicy.map((rp) => `${rp.region}：${rp.oneLine}`)] },
    { key: 'cost', title: '三、花多少', items: [q.cost.verdict, ...q.cost.points.map((e) => `${e.indicator}：${e.value}${e.caliber ? `（${e.caliber}）` : ''}`)] },
    { key: 'risk', title: '四、会不会出事', items: [q.risk.verdict, ...q.risk.points.map((p) => `${p.time}｜${p.event}：${p.change}`), '红线：' + q.risk.redlines.map((x) => x.rule).join('；'), ...q.risk.caseWarnings.map((c) => `${c.title}（损失 ${c.loss}）——${c.lesson}`)] },
  ];
  const summary = `【${r.route.label}】${r.route.verdict}。综合判断：${q.shouldGo.verdict.split('：')[0]}；落点${q.where.region}；风险集中在${q.risk.caseWarnings[0]?.category ?? '合规'}类案例所示环节。`;
  return makeResult(summary, sections, r.sources);
}

function runSiteSelection(input) {
  const text = [input.product, input.industry, input.query].filter(Boolean).join(' ');
  const route = matchRoute(text);
  const regionBlocks = regionPolicyFor(route.vnRegions, 3);
  const focus = input.province;
  let landRows = route.provinces
    .map((p) => records('08').find((r) => String(r['省市'] ?? '').includes(p)))
    .filter(Boolean).map(tightnessAdvice);
  if (focus) {
    const one = records('08').filter((r) => String(r['省市'] ?? '').includes(focus)).map(tightnessAdvice);
    if (one.length) landRows = one;
  }
  const sections = [
    { key: 'route', title: `行业路线：${route.label}`, items: [route.why, `推荐落点：${route.provinces.join('、')}`] },
    { key: 'region_policy', title: '地方政策（注册地第一次真正影响审批速度与税负）', items: regionBlocks.flatMap((rp) => [`${rp.region} —— ${rp.oneLine}${rp.blocker ? `（堵点：${rp.blocker}）` : ''}`, ...rp.policies.map((p) => `${p.where}：${p.policy}`)]) },
    { key: 'land', title: '用地紧张度与行动建议', items: landRows.map((l) => `${l.province}：紧张度 ${l.score}/5，入住率 ${l.occupancy}${l.rentYoY ? `，租金同比 ${l.rentYoY}` : ''} → ${l.advice}`) },
    { key: 'rules', title: '用地规则提醒', items: ['工业用地最长 50 年、通常一次性付清——是长租不是买地（50 年一次性总价，不是年租）', '外资不拥有土地所有权，转租/分割受园区与规划限制', '不要用平均数做决策：河内 100%、海防约 55%，同一个「北方平均 65%」指向完全相反的动作'] },
  ];
  const top = landRows[0];
  const summary = `${route.label}建议落点：${route.provinces.slice(0, 3).join('、')}${top ? `；首选动作——${top.province}（紧张度 ${top.score}/5）${top.advice}` : ''}。`;
  return makeResult(summary, sections, [SRC.sheet('03', '六大区域'), SRC.sheet('07', '土地与园区'), SRC.sheet('08', '用地紧张度'), SRC.regionPolicy('地区政策')]);
}

function runComplianceCheck(input) {
  const text = [input.product, input.industry, input.query].filter(Boolean).join(' ');
  const stages = input.stage
    ? vnCompliance.stages.filter((s) => s.key === String(input.stage).toLowerCase())
    : stagesFor(text);
  const sections = [
    { key: 'redlines', title: '九条红线（从真实失败案例反推）', items: redlines().map((r) => `${r.n}. ${r.rule} —— ${r.why}`) },
    ...stages.map((s) => ({ key: `stage_${s.key}`, title: s.stage, items: s.laws.map((l) => `${l.law}（${l.effective}）：管${l.scope}；踩坑点——${l.pitfall}`) })),
    { key: 'calendar', title: '生效日提醒（通过日 ≠ 生效日，普遍相隔 3–15 个月）', items: ['2027-03-01 环境法修正案 + 跨境电商海关法令', '2027-03-31 《投资法》修正案（特别优惠对赌化）', '2027-07-01 《土地法》修正案', '增值税 8% 优惠 2026-12-31 到期回 10%——报价模型要改'] },
  ];
  const summary = `合规体检完成：${stages.length} 个阶段的法条清单 + 九条红线。最优先三条：${redlines().slice(0, 3).map((r) => r.rule).join('；')}。`;
  return makeResult(summary, sections, [SRC.compliance('法律条例注意清单'), SRC.regionPolicy('全国底盘')]);
}

function runFailureCases(input) {
  const text = [input.product, input.industry, input.query].filter(Boolean).join(' ');
  const rows = input.category
    ? vnCompliance.cases.filter((c) => c.category === input.category)
    : failureCases(text, 8);
  const sections = [
    { key: 'cases', title: '与你行业相关的失败案例（损失数字做标题）', items: rows.map((c) => `${c.title}｜损失 ${c.loss}：${c.fact}。教训——${c.lesson}（${c.source}）`) },
    { key: 'redlines', title: '对应红线', items: redlines().map((r) => `${r.n}. ${r.rule} —— ${r.why}`) },
    { key: 'global', title: '全球围堵环境（决定「越南生产」本身的风险溢价）', items: vnCompliance.cases.filter((c) => c.category === '全球围堵').map((c) => `${c.title}：${c.fact}。教训——${c.lesson}`) },
  ];
  const summary = rows.length
    ? `匹配到 ${rows.length} 条失败案例，最重的一条：${rows[0].title}（损失 ${rows[0].loss}）。每条红线背后都是一个真实踩坑，建议逐条对照自查。`
    : '未匹配到直接相关的失败案例，以下是全类目清单供速查。';
  return makeResult(summary, sections, [SRC.compliance('进入失败案例库')]);
}

function runCaseBenchmark(input) {
  const text = [input.product, input.industry, input.query].filter(Boolean).join(' ');
  const cases = myCasesFor(text, 4);
  const route = matchRoute(text);
  const sections = [
    { key: 'cases', title: '对标案例（马来西亚已跑通的样本）', items: cases.map((c) => `${c.company}（${c.industry} · ${c.entry}）：${c.actions}。成效——${c.results}。启示——${c.lesson}`) },
    { key: 'laws', title: '六条共性规律', items: myCases.laws.map((l) => `${l.n}. ${l.law} —— ${l.gist}`) },
    { key: 'thresholds', title: '三道硬门槛', items: ['本地主体：SSM 执照 + 本地对公账户（本土店物流 1–3 天 vs 跨境店 7–15 天）', '清真合规：食品/涉肤美妆/穆斯林服饰必过 JAKIM 认证；真成本在供应链改造（原料上浮 10–30%）', '马来语 Listing：消费者保护条例要求，违反会被下架'] },
    { key: 'route_my', title: `与你赛道相关的进入路径`, items: [route.label.includes('消费') || route.label.includes('电商') ? myCases.paths[0].path : route.label.includes('软件') || route.label.includes('数字') ? myCases.paths[3].path : myCases.paths[2].path] },
  ];
  const summary = cases.length
    ? `找到 ${cases.length} 个同赛道样本：${cases.map((c) => c.company).join('、')}。马来西亚的用法是「验证场 + 东盟枢纽 + 算力底座」，不是 3400 万人的终点市场。`
    : '暂未找到完全同赛道的样本，以下是通用路径与规律。';
  return makeResult(summary, sections, [SRC.my('深度案例拆解'), SRC.my('共性规律')]);
}

function runMarketSnapshot(input) {
  const market = String(input.market ?? 'vn').toLowerCase();
  if (market === 'my') {
    const sections = [
      { key: 'overview', title: '马来西亚市场速览', items: myCases.overview.map((o) => `${o.indicator}：${o.value}（${o.caliber}）`) },
      { key: 'verdict', title: '一句话判断', items: [myCases.meta.tagline, '「先来能否扎下去」的分水岭：本地主体（SSM）、清真合规（Halal）、马来语/英语双语内容能力'] },
    ];
    return makeResult(myCases.meta.tagline, sections, [SRC.my('市场宏观背景')]);
  }
  const key = [
    ['GDP 增速（2026 年 1–9 月）', findRecord('01', ['9.01'])],
    ['IIP 工业产出', findRecord('01', ['IIP 工业产出'])],
    ['FDI 注册额', findRecord('01', ['FDI 注册额', '503.6'])],
    ['FDI 到位额', findRecord('01', ['FDI 到位额', '210.7'])],
    ['电子出口（第一大类）', findRecord('01', ['电子及零部件'])],
    ['零售与消费服务', findRecord('01', ['零售与消费服务'])],
  ].filter(([, r]) => r);
  const north = records('04').find((r) => String(r['指标'] ?? '').includes('红河三角洲 · GRDP'));
  const south = records('04').find((r) => String(r['指标'] ?? '').includes('东南部 · GRDP'));
  const sections = [
    { key: 'macro', title: '经济大盘（数据截止 ' + (meta.dataCutoff ?? '见底表') + '）', items: key.map(([label, r]) => { const vals = Object.entries(r).filter(([k]) => ['数值', '单位', '年份 / 口径'].includes(k)).map(([, v]) => v); return `${label}：${vals.join(' ')}`; }) },
    { key: 'shift', title: '南北再平衡（20 年视角）', items: [`东南部 GRDP 占比：${south?.['2001'] ?? ''}%（2001）→ ${south?.['2025'] ?? ''}%（2025）`, `红河三角洲 GRDP 占比：${north?.['2001'] ?? ''}%（2001）→ ${north?.['2025'] ?? ''}%（2025）——两条曲线在 2019–2025 之间交叉`, '经济重心已从南往北移；南方仍更富，但北方掌握财政与基建分配权'] },
    { key: 'one_line', title: '一句话判断', items: ['增长在加速、产业极度分化、土地北松南紧——「越南机会」要拆到行业和省份才有意义'] },
  ];
  return makeResult('越南市场速览：三条曲线同向向上的外资制造业扩张期。', sections, [SRC.sheet('01', '经济总览'), SRC.sheet('04', '南北双引擎')]);
}

const RUNNERS = {
  market_entry: runMarketEntry,
  site_selection: runSiteSelection,
  compliance_check: runComplianceCheck,
  failure_cases: runFailureCases,
  case_benchmark: runCaseBenchmark,
  market_snapshot: runMarketSnapshot,
};

/** Run one skill by task_type. Unknown ids fall back to market_entry. */
export function runSkill(taskType, input = {}) {
  const skill = getSkill(taskType) ?? getSkill('market_entry');
  const runner = RUNNERS[skill.id];
  return runner(input);
}

/* ───────── 大白话组稿（数字 + 判断，产品语气） ───────── */
const line = (e) => `· ${e.indicator}：${e.value}${e.caliber ? `（${e.caliber}）` : ''}`;

export function composeBrief(result) {
  const { fourQuestions: q } = result;
  const landLines = q.where.land.slice(0, 4).map((l) =>
    `· ${l.province}：紧张度 ${l.score}/5，入住率 ${l.occupancy}${l.rentYoY ? `，租金同比 ${l.rentYoY}` : ''} → ${l.advice}`);
  const riskLines = q.risk.points.slice(0, 4).map((r) => `· ${r.time} ${r.event}：${r.change}`);
  const caseLines = (q.risk.caseWarnings ?? []).slice(0, 3).map((c) => `· ${c.title}｜损失 ${c.loss} → ${c.lesson}`);
  const costLines = q.cost.points.slice(0, 6).map(line);

  return [
    `【定位】${result.route.label} —— ${result.route.verdict}`,
    '',
    '【该不该去】' + q.shouldGo.verdict,
    q.shouldGo.points.map(line).join('\n'),
    '',
    `【去哪】${q.where.region}。${q.where.why}`,
    ...landLines,
    '',
    '【花多少】' + q.cost.verdict,
    ...costLines,
    '',
    '【会不会出事】' + q.risk.verdict,
    ...riskLines,
    ...(caseLines.length ? ['', '真实败局：', ...caseLines] : []),
    '',
    `口径：${result.caliber[2]}；${result.disclaimer}`,
  ].join('\n');
}
