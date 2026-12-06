// MCP (Model Context Protocol) server over stdio — lets local agent hosts
// (Claude Desktop, Cursor, ZCode…) mount this skill as callable tools.
// Zero dependencies: implements the newline-delimited JSON-RPC 2.0 subset MCP uses.
//
// Claude Desktop / Cursor config:
// { "mcpServers": { "marea-vietnam": { "command": "node", "args": ["<abs>/marea-skill/mcp-stdio.js"] } } }
import { createInterface } from 'node:readline';
import { analyze, matchRoute, runSkill, SKILLS, IRON_RULES } from './lib/rules.js';
import { meta, sheet, records, search } from './lib/knowledge.js';

const SERVER_INFO = { name: 'marea-vietnam-trade-skill', version: `1.0.0+${meta.quarter ?? 'dev'}` };

const TOOLS = [
  {
    name: 'get_market_meta',
    description: '数据元信息：数据截止日、汇率、口径铁律、可用数据域。任何分析前先调用。',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ ...meta, ironRules: IRON_RULES, domains: Object.keys(sheet_map()) }),
  },
  {
    name: 'search_trade_data',
    description: '跨 11 张越南外贸数据表做关键词搜索（空格分词 AND），如 "FDI 注册"、"海防 租金"。',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: '关键词，如：FDI 注册' } }, required: ['query'] },
    run: ({ query }) => ({ query, hits: search(query, { limit: 20 }) }),
  },
  {
    name: 'get_data_domain',
    description: '读取一个数据域的记录：overview(01 经济总览)/industries(02)/regions(03)/engines(04 南北)/provinces(05)/investment(06)/land(07 土地)/tightness(08 紧张度)/costs(09)/policy(10 政策日历)/sources(11)。',
    inputSchema: { type: 'object', properties: { domain: { type: 'string', enum: ['overview', 'industries', 'regions', 'engines', 'provinces', 'investment', 'land', 'tightness', 'costs', 'policy', 'sources'] }, q: { type: 'string', description: '可选过滤词' } }, required: ['domain'] },
    run: ({ domain, q }) => {
      const pack = sheet(domain);
      const rows = q ? pack.records.filter((r) => Object.values(r).join(' ').toLowerCase().includes(String(q).toLowerCase())) : pack.records;
      return { domain, title: pack.title, notes: pack.notes, records: rows };
    },
  },
  {
    name: 'analyze_product_market',
    description: '产品市场出口分析（核心工具）：输入产品与处境，返回四问结构化判断——该不该去/去哪/花多少/会不会出事，每条证据带口径与来源。',
    inputSchema: {
      type: 'object',
      properties: {
        product: { type: 'string', description: '产品与处境，如：做储能 BMS 的，年营收 8000 万，想去越南' },
        origin: { type: 'string', enum: ['cn', 'us', 'eu'], description: '卖家所在地' },
      },
      required: ['product'],
    },
    run: ({ product, origin }) => analyze({ product, origin }),
  },
  {
    name: 'compliance_check',
    description: '越南合规体检：按落地五阶段（准入/土地建设/运营/数字数据/退出）给法律清单与踩坑点，外加九条红线。',
    inputSchema: {
      type: 'object',
      properties: {
        industry: { type: 'string', description: '行业或产品描述，用于排序相关阶段' },
        stage: { type: 'string', enum: ['entry', 'land', 'operation', 'digital', 'exit'], description: '只看某个阶段（可选）' },
      },
    },
    run: ({ industry, stage }) => {
      const result = runSkill('compliance_check', { industry, stage });
      return result;
    },
  },
  {
    name: 'search_failure_cases',
    description: '越南进入失败案例库：七类（环境/原产地/股权土地/税务/劳资/品牌/全球围堵）真实败局，损失数字做标题。',
    inputSchema: {
      type: 'object',
      properties: {
        industry: { type: 'string', description: '行业描述，按其匹配最相关的案例类目' },
        category: { type: 'string', enum: ['环境', '原产地', '股权土地', '税务', '劳资', '品牌', '全球围堵'] },
      },
    },
    run: ({ industry, category }) => {
      const result = runSkill('failure_cases', { industry, category });
      return result;
    },
  },
  {
    name: 'benchmark_malaysia_cases',
    description: '马来西亚出海案例对标：12 个已跑通的中国企业样本（正反两面），按行业匹配进入模式/动作/成效/启示。',
    inputSchema: { type: 'object', properties: { industry: { type: 'string', description: '行业描述' } } },
    run: ({ industry }) => runSkill('case_benchmark', { industry }),
  },
  {
    name: 'get_land_tightness',
    description: '各省用地紧张度 1–5 分、入住率、租金方向与行动建议（先锁后谈等）。评分为主观产品分，不作为投资建议。',
    inputSchema: { type: 'object', properties: { province: { type: 'string', description: '可选，省/市名，如：海防' } } },
    run: ({ province }) => {
      const rows = records('08')
        .filter((r) => !province || String(r['省市'] ?? '').includes(province))
        .map((r) => {
          const score = parseInt(String(r['综合紧张度 1–5'] ?? ''), 10);
          return { province: r['省市'], score: Number.isNaN(score) ? null : score, occupancy: r['园区入住率'], conclusion: r['结论'] };
        });
      return { rows, note: '紧张度为产品化主观评分，不作为投资建议' };
    },
  },
];

// Domain alias map shared with the tool schema above (kept local to avoid importing server.js).
function sheet_map() {
  return { overview: '01', industries: '02', regions: '03', engines: '04', provinces: '05', investment: '06', land: '07', tightness: '08', costs: '09', policy: '10', sources: '11' };
}

function handle(msg) {
  const { id, method, params } = msg ?? {};
  const reply = (result) => (id === undefined ? null : { jsonrpc: '2.0', id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

  switch (method) {
    case 'initialize':
      return reply({ protocolVersion: params?.protocolVersion ?? '2024-11-05', capabilities: { tools: {} }, serverInfo: SERVER_INFO });
    case 'ping':
      return reply({});
    case 'tools/list':
      return reply({ tools: TOOLS.map(({ run, ...spec }) => spec) });
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params?.name);
      if (!tool) return fail(-32602, `unknown tool: ${params?.name}`);
      try {
        const out = tool.run(params?.arguments ?? {});
        return reply({ content: [{ type: 'text', text: JSON.stringify(out, null, 1) }], structuredContent: out });
      } catch (err) {
        return reply({ content: [{ type: 'text', text: `error: ${err.message}` }], isError: true });
      }
    }
    default:
      // Unknown method: notifications (no id) are silently dropped per JSON-RPC.
      return id === undefined ? null : fail(-32601, `method not found: ${method}`);
  }
}

const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  const text = line.trim();
  if (!text) return;
  let msg;
  try { msg = JSON.parse(text); } catch { return; } // ignore malformed lines
  const out = handle(msg);
  if (out) process.stdout.write(JSON.stringify(out) + '\n');
});
rl.on('close', () => process.exit(0));
