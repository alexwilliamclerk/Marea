// Marea Vietnam/Malaysia Trade Skill · zero-dependency HTTP service (Node >= 18).
// Run: node server.js   (PORT=8100 by default — the FastAPI backend owns 8000;
//                        SKILL_API_KEYS=a,b to require keys on /api/v1/*;
//                        SKILL_INTERNAL_TOKEN must match the backend's INTERNAL_TOKEN for /agent)
//
// Surfaces the knowledge packs to three callers:
//   1. FastAPI backend (AGENT_MODE=http) → POST /agent  (chat + analysis-task contracts, README 方式 A)
//   2. REST  /api/v1/*                   — for web frontends and OpenAPI-plugin platforms
//   3. MCP   node mcp-stdio.js           — for local agent hosts (Claude Desktop / Cursor)
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { meta, sheet, records, filterRecords, search, DOMAINS } from './lib/knowledge.js';
import { analyze, runSkill, getSkill, SKILLS, IRON_RULES } from './lib/rules.js';
import { composeAnswer, chunkText } from './lib/chat.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
// 后端占 8000，skill 默认 8100；可用 PORT 环境变量覆盖
const PORT = Number(process.env.PORT) || 8100;
const API_KEYS = (process.env.SKILL_API_KEYS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
// /agent 内部令牌：与后端 config.INTERNAL_TOKEN 保持一致（生产两边都要换成长随机串）
const INTERNAL_TOKEN = process.env.SKILL_INTERNAL_TOKEN ?? 'dev-internal-token';
// Browser clients must come from these origins (comma-separated env override). Non-browser API
// callers are unaffected — CORS only constrains browsers.
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',').map((s) => s.trim()).filter(Boolean);
const VERSION = `1.0.0+${meta.quarter ?? 'dev'}`;

/* ───────── helpers ───────── */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cors(res) {
  // Per-origin echo is decided in the request handler (needs req.headers.origin);
  // here we only declare the method/header allowance.
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-api-key, x-requested-with');
  res.setHeader('Access-Control-Max-Age', '86400');
}

function send(res, status, payload, type = 'application/json; charset=utf-8') {
  cors(res);
  const body = type.startsWith('application/json') ? JSON.stringify(payload, null, 1) : payload;
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

function readBody(req, limit = 1_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const parts = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(new Error('body too large')); req.destroy(); return; }
      parts.push(c);
    });
    req.on('end', () => {
      const raw = Buffer.concat(parts).toString('utf8');
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch { reject(new Error('invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

function authorized(req) {
  if (!API_KEYS.length) return true;
  const key = req.headers['x-api-key'] ?? String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  return key && API_KEYS.includes(key);
}

/* ───────── OpenAPI (generated from the same table the docs page uses) ───────── */
const V1_GETS = [
  ['meta', '服务与数据元信息：版本、数据截止日、汇率、引用铁律'],
  ['overview', '01 经济总览（GDP/FDI/出口/零售…），支持 ?q= 过滤'],
  ['industries', '02 分行业表现，支持 ?q= 过滤'],
  ['regions', '03 六大区域对比，支持 ?q= 过滤'],
  ['engines', '04 南北双引擎 20 年序列，支持 ?q= 过滤'],
  ['provinces', '05 重点省市画像，支持 ?q= 过滤'],
  ['investment', '06 政府投资与大项目，支持 ?q= 过滤'],
  ['land', '07 土地与园区（存量/租金/入住率），支持 ?q= 过滤'],
  ['tightness', '08 用地紧张度 1–5 评分与行动建议，支持 ?q= 过滤'],
  ['costs', '09 要素成本（工资/电价/社保），支持 ?q= 过滤'],
  ['policy', '10 政策变化日历，支持 ?q= 过滤'],
  ['sources', '11 数据源清单（每条带链接和日期），支持 ?q= 过滤'],
];

function openApiSpec() {
  const paths = {
    '/api/v1/search': { get: { summary: '跨表关键词搜索（AND 语义）', parameters: [{ name: 'q', in: 'query', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'OK' } } } },
    '/api/v1/analyze': {
      post: {
        summary: '产品市场出口分析：四问结构化判断（该不该去/去哪/花多少/会不会出事）',
        requestBody: { content: { 'application/json': { schema: { type: 'object', properties: {
          product: { type: 'string', example: '储能 BMS，年营收 8000 万' },
          industry: { type: 'string', example: '储能' },
          origin: { type: 'string', enum: ['cn', 'us', 'eu'] },
        } } } } },
        responses: { 200: { description: 'OK' } },
      },
    },
    '/api/chat': { post: { summary: 'marea 前端对话契约（stream=true 时 SSE）', responses: { 200: { description: 'OK' } } } },
  };
  for (const [name, summary] of V1_GETS) {
    paths[`/api/v1/${name}`] = {
      get: {
        summary,
        parameters: [{ name: 'q', in: 'query', required: false, schema: { type: 'string' }, description: '子串过滤（空格分词 AND）' }],
        responses: { 200: { description: 'OK' } },
      },
    };
  }
  return {
    openapi: '3.0.3',
    info: {
      title: 'Marea Trade Skill API（越南 + 马来西亚）',
      version: VERSION,
      description: `出海落地决策 skill 服务。越南数据截止 ${meta.dataCutoff}，汇率 ${meta.fxVndPerUsd} 越盾/美元；马来西亚引 Ipsos/墨腾创投/公司年报（2026Q4）。铁律：①数字必须带口径与年份 ②FDI 注册额≠到位额 ③工业地租为 50 年租期一次性总价。紧张度评分为产品化主观分，不作为投资建议。POST / 是 FastAPI 后端（AGENT_MODE=http）调用的 Agent 契约，需 X-Internal-Token。`,
    },
    servers: [{ url: '/' }],
    paths: {
      '/agent': { post: { summary: 'Agent 契约：type=chat 聊天 / 分析任务（需 X-Internal-Token）', responses: { 200: { description: 'OK' } } } },
      '/api/v1/skills': { get: { summary: 'task_type 能力清单（6 个技能）', responses: { 200: { description: 'OK' } } } },
      ...paths,
    },
  };
}

/* ───────── docs page ───────── */
function docsPage() {
  const rows = V1_GETS.map(([n, s]) =>
    `<tr><td><a href="/api/v1/${n}">GET /api/v1/${n}</a></td><td>${s}</td></tr>`).join('');
  return `<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>Marea Vietnam Trade Skill</title><style>
body{font-family:system-ui,'Segoe UI','Microsoft YaHei',sans-serif;max-width:960px;margin:24px auto;padding:0 16px;color:#1a2332;line-height:1.6}
h1{font-size:1.5rem} code,pre{background:#f2f4f8;border-radius:6px;font-size:.85em}
pre{padding:12px;overflow:auto} table{border-collapse:collapse;width:100%;font-size:.9rem}
td{border-top:1px solid #e3e7ee;padding:6px 8px;vertical-align:top} a{color:#0b62d6;text-decoration:none}
.tag{display:inline-block;background:#e8f0fe;color:#0b62d6;border-radius:4px;padding:0 6px;font-size:.8rem;margin-right:4px}
.meta{color:#5b6675} .warn{background:#fff7e6;border-left:4px solid #e8a13c;padding:8px 12px}
</style></head><body>
<h1>Marea · 越南外贸市场 Skill</h1>
<p class="meta">版本 ${VERSION} ｜ 数据截止 ${meta.dataCutoff} ｜ 汇率 ${meta.fxVndPerUsd} 越盾/美元 ｜ 底表 ${meta.sourceFile}</p>
<p>三类接入：本页 REST（可导入为 GPTs/Coze/Dify 的 OpenAPI 插件，规范见 <a href="/openapi.json">/openapi.json</a>）·
marea 前端对话契约（POST /api/chat，支持 SSE）· MCP 工具（<code>node mcp-stdio.js</code>）。
${API_KEYS.length ? '当前已启用 API Key 鉴权（<code>x-api-key</code> 或 Bearer）。' : '鉴权未启用（设置环境变量 SKILL_API_KEYS 开启）。'}</p>
<p class="warn"><b>引用铁律</b>：① 每个数字必须带口径与年份，同一指标常有两个口径；② FDI 注册额（意向）≠ 到位额（真金白银）；③ 工业地租为 <b>50 年租期一次性总价</b>，不是年租。紧张度 1–5 为产品化主观评分，不作为投资建议。</p>
<h2>能力清单（task_type，后端下拉框按此对齐）</h2><table>
${SKILLS.map((s) => `<tr><td><code>${s.id}</code></td><td><b>${s.name}</b>（${s.markets.join('/')}）— ${s.description}</td></tr>`).join('')}
</table>
<h2>Agent 契约（FastAPI 后端 AGENT_MODE=http 时调用）</h2>
<p class="meta">后端 <code>run.bat</code> 前设置：<code>set AGENT_MODE=http</code> + <code>set AGENT_URL=http://127.0.0.1:${PORT}/agent</code>；两边 <code>INTERNAL_TOKEN / SKILL_INTERNAL_TOKEN</code> 保持一致。</p>
<pre>// 聊天
POST /agent   (X-Internal-Token: …)
{ "type": "chat", "region": {"code": "vn", "name": "越南"}, "mode": "to_b",
  "seller_country": "中国", "language": "zh", "message": "做储能 BMS 的想去越南" }
→ { "answer": "…", "sources": [{ "title": "…", "url": "" }], "disclaimer": "…" }

// 分析任务（type 缺省即任务；task_type 见能力清单）
POST /agent   (X-Internal-Token: …)
{ "task_id": "…", "task_type": "market_entry",
  "region": {"code": "vn", "name": "越南"},
  "input": { "text": "做储能 BMS 的，年营收 8000 万，想去越南" },
  "callback_url": "…" }
→ { "status": "succeeded", "result": { "summary", "sections": [{key,title,items}], "sources", "disclaimer" } }</pre>
<h2>查询端点</h2><table>${rows}
<tr><td><a href="/api/v1/search?q=FDI">GET /api/v1/search?q=…</a></td><td>跨 11 张表关键词搜索（空格分词 AND）</td></tr></table>
<h2>分析端点（REST 直连）</h2><pre>POST /api/v1/analyze
{ "product": "储能 BMS，年营收 8000 万", "origin": "cn" }
→ route + fourQuestions{ shouldGo / where / cost / risk } + caliber + sources</pre>
<h2>对话端点（marea 前端契约 · 直连演示用）</h2><pre>POST /api/chat
{ "message": "做储能 BMS 的，年营收 8000 万，想去越南",
  "context": { "scene": "advisor", "market": "vn", "mode": "b2b", "origin": "cn", "lang": "zh" },
  "stream": true }          // false → { "reply": "…", "sources": […] }</pre>
<h2>marea 前端接入（直连 skill 演示，正式链路走后端）</h2><pre>// marea-frontend/js/config.js
mock: false, apiBase: 'http://localhost:${PORT}'   // 其余不用改</pre>
<h2>MCP 接入（Claude Desktop / Cursor 等）</h2><pre>{ "mcpServers": { "marea-vietnam": { "command": "node", "args": ["…/marea-skill/mcp-stdio.js"] } } }</pre>
<h2>季度更新</h2><pre>zcode-python tools/build_data.py "越南_经济与土地数据底表_&lt;新季度&gt;.xlsx" --out data/sheets.json
然后重启本服务；版本号自动带新季度。</pre>
</body></html>`;
}

/* ───────── routing ───────── */
async function route(req, res, url) {
  const p = url.pathname;

  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }

  // Public GETs
  if (req.method === 'GET' && (p === '/' || p === '/docs')) return send(res, 200, docsPage(), 'text/html; charset=utf-8');
  if (req.method === 'GET' && p === '/openapi.json') return send(res, 200, openApiSpec());
  if (req.method === 'GET' && p === '/healthz') return send(res, 200, { ok: true, service: 'marea-skill', version: VERSION });
  if (req.method === 'GET' && p === '/api/v1/meta') {
    return send(res, 200, { ...meta, version: VERSION, ironRules: IRON_RULES, domains: Object.keys(DOMAINS) });
  }
  if (req.method === 'GET' && p === '/api/v1/skills') {
    return send(res, 200, { skills: SKILLS, note: 'task_type 清单：后端 analysis 的 task_type 与前端下拉框按此对齐' });
  }

  /* ───────── 后端 Agent 契约（README 方式 A：后端 → skill 服务） ─────────
     聊天：{"type":"chat", region:{code,name}, mode, seller_country, language, message, history}
       → {"answer": str, "sources": [{title,url}], "disclaimer": str}
     分析任务：{"task_id", "task_type", region:{code}, input:{...}, callback_url}
       → {"status":"succeeded", "result": {summary, sections, sources, disclaimer}} */
  if (req.method === 'POST' && (p === '/agent' || p === '/')) {
    const token = req.headers['x-internal-token'];
    if (token !== INTERNAL_TOKEN) return send(res, 401, { error: 'bad or missing X-Internal-Token' });
    const body = await readBody(req);

    if (body.type === 'chat') {
      const message = String(body.message ?? '').trim();
      if (!message) return send(res, 400, { error: 'message is required' });
      const { text, sources } = composeAnswer({
        message,
        context: {
          scene: 'advisor',
          market: body.region?.code === 'my' ? 'my' : 'vn',
          mode: body.mode === 'to_c' ? 'b2c' : 'b2b',
          origin: /中国|cn/i.test(body.seller_country ?? '') ? 'cn' : 'us',
          lang: body.language === 'en' || body.language === 'es' ? body.language : 'zh',
        },
      });
      return send(res, 200, { answer: text, sources, disclaimer: '紧张度 1–5 为产品化主观评分，不作为投资建议。' });
    }

    // 分析任务（type 缺省即任务）
    const input = body.input ?? {};
    const market = body.region?.code === 'my' ? 'my' : 'vn';
    const skillId = getSkill(body.task_type)?.id ?? 'market_entry';
    const skillInput = {
      product: input.product ?? input.text ?? input.industry ?? input.query ?? '',
      industry: input.industry, query: input.text ?? input.query,
      origin: input.origin, market,
      province: input.province, stage: input.stage, category: input.category,
    };
    const hasInput = Boolean(String(skillInput.product).trim() || input.target_url);
    // 只有 market_snapshot 可以完全无输入（输出固定速览），其余技能没有输入就是空话
    if (!hasInput && skillId !== 'market_snapshot') {
      return send(res, 400, { error: 'input.product / input.text / target_url 至少一个' });
    }
    let result;
    try {
      result = runSkill(body.task_type, skillInput);
    } catch (err) {
      return send(res, 200, { status: 'failed', error: `skill 执行失败：${err.message}` });
    }
    console.log(`[marea] task ${body.task_id ?? '?'} · ${body.task_type ?? 'market_entry'} · ${market} · ok`);
    return send(res, 200, { status: 'succeeded', result });
  }

  if (p.startsWith('/api/v1/')) {
    if (!authorized(req)) return send(res, 401, { error: 'missing or invalid API key (x-api-key header)' });
    const domain = p.replace('/api/v1/', '').split('/')[0];

    if (req.method === 'GET' && domain === 'search') {
      const q = url.searchParams.get('q') ?? '';
      if (!q.trim()) return send(res, 400, { error: 'q is required' });
      return send(res, 200, { query: q, hits: search(q) });
    }
    if (req.method === 'POST' && domain === 'analyze') {
      const body = await readBody(req);
      if (!String(body.product ?? body.industry ?? body.query ?? '').trim()) {
        return send(res, 400, { error: 'product / industry / query 至少填一个' });
      }
      return send(res, 200, analyze(body));
    }
    if (req.method === 'GET') {
      if (domain === 'sheets') {
        const id = url.pathname.split('/')[4] ?? ''; // /api/v1/sheets/<id>
        const pack = sheet(id);
        return pack ? send(res, 200, { meta, ...pack }) : send(res, 404, { error: `unknown sheet id: ${id}` });
      }
      if (domain in ALIAS_MAP) {
        const q = url.searchParams.get('q') ?? '';
        return send(res, 200, { meta, domain, records: filterRecords(ALIAS_MAP[domain], q) });
      }
    }
    return send(res, 404, { error: `unknown endpoint ${req.method} ${p}` });
  }

  /* marea 前端契约 */
  if (req.method === 'POST' && (p === '/api/chat' || p === '/api/support/chat')) {
    const body = await readBody(req);
    const context = { ...body.context };
    if (p === '/api/support/chat') context.scene = 'support';
    const { text, sources } = composeAnswer({ message: body.message, context });

    if (body.stream === false) return send(res, 200, { reply: text, sources });

    cors(res); // must precede writeHead — header mutations after it throw
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    for (const chunk of chunkText(text)) {
      res.write(`data: ${JSON.stringify({ delta: { content: chunk } })}\n\n`);
      await sleep(12); // small delay so streaming is visible in the UI
    }
    if (sources.length) res.write(`data: ${JSON.stringify({ sources })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }

  /* auth stubs (demo): frontend stores token, /api/chat accepts it but does not check */
  if (req.method === 'POST' && p === '/api/auth/login') {
    const body = await readBody(req);
    return send(res, 200, { token: `demo-${Date.now()}`, user: { id: 'demo', name: body.email ?? 'demo', email: body.email ?? '', company: body.company ?? '', origin: body.origin ?? 'cn' } });
  }
  if (req.method === 'POST' && p === '/api/auth/register') {
    const body = await readBody(req);
    return send(res, 200, { token: `demo-${Date.now()}`, user: { id: 'demo', name: body.name ?? 'demo', email: body.email ?? '', company: body.company ?? '', origin: body.origin ?? 'cn' } });
  }
  if (req.method === 'GET' && p === '/api/auth/captcha') {
    const code = String(randomInt(0, 10_000)).padStart(4, '0');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="36"><rect width="100%" height="100%" fill="#eef2f7"/><text x="50%" y="58%" text-anchor="middle" font-size="22" letter-spacing="6" fill="#334">${code}</text></svg>`;
    return send(res, 200, { id: `cap-${Date.now()}`, image: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}` });
  }

  return send(res, 404, { error: `no route: ${req.method} ${p}` });
}

const ALIAS_MAP = Object.fromEntries(Object.entries(DOMAINS).map(([alias, id]) => [alias, id]));

const server = http.createServer((req, res) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
  route(req, res, url).catch((err) => {
    console.error(`[marea] ${req.method} ${url.pathname} failed:`, err.message);
    if (res.headersSent) { res.end(); return; } // mid-stream failure: can only close
    send(res, 500, { error: err.message ?? 'internal error' });
  });
});

// Only this computer by default: listening on every interface makes Windows Defender Firewall ask about
// node.exe on first start. A container or a server set SKILL_HOST=0.0.0.0 (the Dockerfile does).
const HOST = process.env.SKILL_HOST || '127.0.0.1';
server.listen(PORT, HOST, () => {
  console.log(`Marea skill  →  http://localhost:${PORT}   (docs / , openapi /openapi.json, cutoff ${meta.dataCutoff})`);
  console.log(`Agent 契约   →  POST /agent  （后端设 AGENT_MODE=http + AGENT_URL=http://127.0.0.1:${PORT}/agent）`);
  if (API_KEYS.length) console.log(`API key auth ON for /api/v1/* (${API_KEYS.length} keys)`);
});
