# marea 前端 · 数据同步指南

前端目录：项目根目录 `marea-frontend/`（源是 `marea-frontend(9).zip`，若目录不存在先解压 zip）。
纯 HTML + CSS + 原生 ES Modules，**无 Node、无构建**。

## 运行与形态

- 本地跑：`python marea-frontend/serve.py` → http://localhost:5173 （端口可传参覆盖）
- ES Modules 不能 `file://` 双击打开，必须走 HTTP
- 演示开关 `js/config.js`：`mock: true`（不发请求，回复用页面内内容拼）→ 接后端改 `mock: false` + `apiBase`
- 页面：`index.html`（首页 + AI 顾问）、`plan.html`（出海路线）、`profile.html`（产品档案）、`regions.html`（地图 + 区域概况）
- **README.md 是完整契约**（API 字段表、profile 字段说明），改后端对接前先读它

## 数据文件地图（改数据，不改结构）

| 文件 | 内容 | 与底表的对应 |
|---|---|---|
| `js/data/vn-stats.js` | 34 省 `STATS`（grdp/growth/perCapita/population）+ `STATS_META`（year、gdpBase、perUsd、sources） | 底表 03/05；`perUsd` 用底表 01 的汇率 |
| `js/data/vn-regions.js` | `FORMER_NAMES`（63 旧省 ISO 码对照）+ `REGIONS`（名称/合并来源/industries/note 三语动态） | 底表 05；note 对应"重点省市画像"的动态 |
| `js/data/vn-map.js` | 地图几何：合并后 34 单元 + 旧省界 + 城市交通河流 | 由 `tools/build_vn_map.py` 从 Natural Earth 生成，**别手改** |
| `js/data/industries.js` | 产业键值表，`REGIONS.*.industries` 指向它 | 新产业先在这里加 key |
| `js/data/my-*.js` | 马来西亚同构数据（my-map/my-regions/my-stats） | 本次主题是越南，一般不动 |
| `js/locales/*.js` | en/zh/es 三语（含 `-plan` 变体） | 界面文案改动三语同步 |

## 季度同步流程

1. `scripts/dump_xlsx.py` 导出新底表为 markdown。
2. 更新 `vn-stats.js`：逐省替换数值；同步 `STATS_META.year`、`perUsd`、`sources`（换成新来源链接）。
3. 更新 `vn-regions.js`：省的 `note`（地方动态）三语都改；合并来源、产业键不动（除非区划再变）。
4. 底表 07/08 → `regions.html` 的用地紧张度仪表盘与成本默认值（08 表"怎么用"行写了页面交互要求：5 格仪表盘 + 一句可执行建议）。
5. 底表 11 → 前端"数据来源"注脚/弹层。
6. 验证：`python serve.py`，打开 `regions.html` 逐省点一遍（名称、旧名对照、数字、note 都要能显示），console 无报错；再开 `index.html` 确认 mock 对话正常。

## 后端契约速记（详见前端 README.md）

- `POST /api/chat`（顾问 + 页面内嵌快问）请求体：`message`、`history`、`context{ scene: advisor|quick|support, market: vn|my, mode: b2b|b2c, origin: us|eu|cn, lang: en|zh|es, topic: 0–3, profile{...} }`、`stream`（SSE 优先，纯 JSON 也兼容）。
- `POST /api/support/chat`（AI 客服，不带 profile）。
- 认证：`/api/auth/login`、`/api/auth/register`，图形验证码可选 `/api/auth/captcha`。
- 后端需允许前端来源的 CORS（跨域部署时）。

## 产品接线提醒

AI 顾问的回答应走 SKILL.md 工作流 D 的四问骨架；后端知识库可直接复用 `scripts/dump_xlsx.py` 的 JSON 输出作为 RAG 数据源，口径铁律要写进系统提示词。
