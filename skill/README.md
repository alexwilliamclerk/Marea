# Marea Trade Skill · 出海落地决策技能服务

给外贸客户做产品市场出口分析的「skill」部分：把调研资料（越南经济土地底表、政策全图、合规与失败案例库、马来西亚出海案例）变成**可被后端、网页与海外平台调用的判断服务**。

**零依赖**（Node ≥ 18 直接跑），数据全部现查知识包，服务本身不存数字。

## 快速开始

```bash
node server.js          # → http://localhost:8100 （文档页 / ，OpenAPI /openapi.json）
node tools/smoke.mjs    # 规则引擎冒烟测试
node tools/agent_smoke.mjs   # Agent 契约自测（需先起服务；9 项）
```

Windows 本机演示：双击 `start.bat`（提示：start.bat 里仍是旧端口 8000，本服务现在默认 **8100**——后端占 8000；也可 `PORT=8000 node server.js` 覆盖回 8000）。

环境变量：`PORT`（默认 8100）、`SKILL_API_KEYS`（设置后 `/api/v1/*` 要求 `x-api-key`）、`CORS_ORIGINS`（浏览器来源白名单，默认 localhost:5173）、`SKILL_INTERNAL_TOKEN`（Agent 内部令牌，默认 `dev-internal-token`，生产必换）。

## 与队友后端的完整链路（已验证）

```
marea 前端 → FastAPI 后端(:8000) → 本 skill 服务(:8100) POST /agent
                                     ├─ type=chat  → {answer, sources, disclaimer}
                                     └─ 分析任务    → {status:"succeeded", result:{summary,sections,sources,disclaimer}}
```

后端侧需要两处小改动 + 两个环境变量，见 **[integration/后端接入补丁.md](integration/后端接入补丁.md)**（含 task_type 清单与验证记录）。

## 技能清单（= 后端 task_type，`GET /api/v1/skills` 可拉取）

| task_type | 名称 | 市场 | 说明 |
|---|---|---|---|
| `market_entry` | 落地决策四问分析 | vn | 该不该去/去哪/花多少/会不会出事，每条证据带口径与出处 |
| `site_selection` | 选址与用地建议 | vn | 六大区地方政策 + 分省紧张度 1–5 + 行动建议 |
| `compliance_check` | 合规体检 | vn | 五阶段法律清单 + 九条红线 + 行业相关踩坑点 |
| `failure_cases` | 失败案例警示 | vn | 七类真实败局（环境/原产地/股权土地/税务/劳资/品牌/全球围堵），损失数字做标题 |
| `case_benchmark` | 同行案例对标 | my | 马来西亚 12 个正反案例按行业匹配 |
| `market_snapshot` | 市场速览 | vn / my | 一页看懂市场（唯一允许空输入） |

## 知识包（data/）

| 文件 | 内容 | 来源 |
|---|---|---|
| `sheets.json` | 越南 11 张底表（170 条记录） | `tools/build_data.py` 从底表 xlsx 构建 |
| `vn_compliance.json` | 五阶段法律清单、七类失败案例（27 条）、九条红线、全球围堵 | 《越南合规：法律条例与失败案例》2026Q4 |
| `vn_region_policy.json` | 14 项全国政策、六大区地方政策、七条趋势、行业路线 | 《越南政策全图：按地区与趋势》2026Q4 |
| `my_cases.json` | 12 个案例、六条规律、州对比、避坑清单、清真实操、合规清单 | 《马来西亚出海案例调研报告·完整版》2026Q4 |

季度更新：新底表跑 `zcode-python tools/build_data.py <新xlsx> --out data/sheets.json`；政策/合规/案例包按新报告手工同步对应 JSON（结构稳定，只换内容）。

## 其余接入面（保留兼容）

- **REST**：`/api/v1/overview|industries|regions|engines|provinces|investment|land|tightness|costs|policy|sources|search|sheets/<01–11>` + `POST /api/v1/analyze`（OpenAPI 规范 `/openapi.json` 可导入 GPTs/Coze/Dify）
- **marea 前端直连演示**：`js/config.js` 改 `mock:false` + `apiBase` 指向本服务（`/api/chat` SSE 与前端解析器逐字段兼容）
- **MCP**：`node mcp-stdio.js`，8 个工具（含 compliance_check / search_failure_cases / benchmark_malaysia_cases）

## 引用铁律（写进每次响应）

1. **每个数字必须带口径与年份**（C&W 全市场 65% vs VCCI 优质园区 >80% 这类双口径必须写明）
2. **FDI 注册额（意向）≠ 到位额（真金白银）**
3. **工业地租为 50 年租期一次性总价，不是年租**

`disclaimer`：用地紧张度 1–5 为产品化主观评分，不作为投资建议。

## 目录结构

```
marea-skill/
├── server.js              # 零依赖 HTTP 服务（/agent + REST + SSE + OpenAPI + 文档页）
├── mcp-stdio.js           # MCP 工具服务（8 个工具）
├── skill.json             # 能力清单（平台接入先读）
├── integration/后端接入补丁.md   # 给后端同学的两处改动 + 启动方式
├── lib/                   # knowledge.js（知识包加载）/ rules.js（判断引擎+技能注册表）/ chat.js（组稿）
├── data/                  # 四个知识包（勿手改 sheets.json，其余按报告同步）
├── tools/
│   ├── build_data.py      # 底表 xlsx → sheets.json
│   ├── fill_vn_region.py  # 越南地区页正式内容 → PUT 后端（已验证 published）
│   ├── smoke.mjs          # 规则引擎自测
│   └── agent_smoke.mjs    # /agent 契约自测（9 项）
├── docs/                  # 内容与工作流规范、报告范式、前端数据指南
├── start.bat / Dockerfile / ecosystem.config.cjs   # 部署套件
└── README.md
```

## 部署

见 README 上一版的部署章节（云服务器 pm2 / Render 免费托管 / cloudflared 内网穿透），要点不变：
公网部署必设 `SKILL_API_KEYS`、`CORS_ORIGINS`、`SKILL_INTERNAL_TOKEN`（与后端 `INTERNAL_TOKEN` 一致）。本机演示双击 `start.bat`。
