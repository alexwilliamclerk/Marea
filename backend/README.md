# 出海获客参谋 · 后端

接口文档（可以在线试调每个接口）：<http://127.0.0.1:8000/docs>

---

## 一、怎么启动

**Windows：双击 `run.bat`。** 第一次运行会自动建环境、装依赖（需要联网），之后会自动打开接口文档页。关掉黑色窗口就是停止后端。

手动启动（在 `backend` 目录下）：

```
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --reload --port 8000
```

- 后端地址：`http://127.0.0.1:8000`
- 演示账号：`demo@example.com` / `demo1234`
- 完整流程自测（36 项，需要先启动后端）：`.venv\Scripts\python scripts\smoke_test.py`
- 重启恢复的专项测试（不用启动后端）：`.venv\Scripts\python scripts\recovery_test.py`
- 重建知识库索引：`.venv\Scripts\python scripts\build_kb.py`

---

## 二、给前端同学

### 1. 地区页（点"越南""马来西亚"跳转的页面）

| 前端页面 | 调用的接口 |
|---|---|
| 地区入口列表 | `GET /api/regions` |
| `/vietnam` 越南页 | `GET /api/regions/vn` |
| `/malaysia` 马来西亚页 | `GET /api/regions/my` |

这两个接口不需要登录。返回示例（节选）：

```json
{
  "code": "vn",
  "name": "越南",
  "slug": "vietnam",
  "status": "draft",
  "tagline": "（示例内容，核实后替换）",
  "sections": [
    {"key": "basics", "title": "基本信息",
     "items": [{"label": "货币", "value": "越南盾（VND）", "source": "通用常识，尚未联网核对", "verified": false}]},
    {"key": "platforms", "title": "主流电商平台", "items": [{"label": "待补充", "value": "（示例内容，调研核实后填写）", "source": "", "verified": false}]}
  ],
  "notes": ["本页内容为示例，尚未核实。"]
}
```

**注意**：`status` 是 `draft` 表示内容还是示例、没核实过。建议前端在 `draft` 时在页面顶部显示一条"示例内容"提示，等后端改成 `published` 后自动消失。

**省份字段**：完整返回里还有 `provinces`（列表），给"地区概况"的省份地图和排行榜用。元素结构自定义，例如 `{"name": "北宁", "grdp": 522, "grdp_unit": "万亿越盾", "growth": "10.30%", "industries": ["电子"], "policy": "...", "source": "底表 05"}`。由管理员接口整页写入（见第五部分）；现在两个地区里都还是空数组。

### 2. 登录

```
POST /api/auth/register   {"name": "...", "company": "...", "email": "...", "password": "...", "origin": "cn"}   → 201
POST /api/auth/login      {"email": "...", "password": "..."}                                                 → 200
```

两个接口都返回 `{"token": "...", "user": {"id", "email", "name", "company", "origin"}}`。`origin` 只接受 `us`/`eu`/`cn`。之后所有需要登录的接口，都在请求头里带：

```
Authorization: Bearer <token>
```

错误格式已按前端习惯加了顶层字段：`{"detail": {...}, "code": "...", "message": "..."}`，前端读 `data.code` / `data.message` 即可；422（请求体格式不对）返回 `code: "invalid_body"`。

### 3. 收费（已移除）

充值、钱包、余额和分析扣费已于 2026-12-02 移除：所有接口都免费，没有 `/api/wallet` 接口，也不会再返回 402。（编号保留，方便旧文档里的「第几部分」仍然对得上。）

### 4. 分析流程（提交网址或文字 → 出报告）

```
① POST /api/analysis   请求体见下面   → 202
② 每 2 秒请求一次 GET /api/analysis/{task_id}
   status 变成 succeeded（看 result）或 failed（看 error）就停止
```

请求体：

```json
{
  "region_code": "br",
  "task_type": "inquiry",
  "target_url": "https://www.anker.com",
  "input": {"text": "Hello, I need 200 LED panels."},
  "mode": "auto"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `region_code` | 是 | `vn` 或 `br` |
| `task_type` | 否 | 要用哪个能力，默认 `default`。同学的每个 skill 对应一个值，清单等同学定了再补 |
| `target_url` | 否 | 要分析的网址 |
| `input` | 否 | 其它输入，比如询盘原文。最多 20000 个字符 |
| `mode` | 否 | 默认 `auto`；`callback` 表示等 Agent 回调，一般不用传 |

`target_url` 和 `input` 至少要提供一个。to B 的场景通常只传 `input`（一封询盘、一段产品介绍）。

- 分析不收费。
- **连点两次不会建两个任务。** 同样的内容上一次还没做完时，再提交会直接返回上一次的 `task_id`，并且 `duplicate` 为 `true`。
- 后端重启时，正在执行的任务会被标成失败，前端会看到 `failed` 和原因。
- 每个用户自己的历史记录：`GET /api/analysis`（最新 50 条，不含结果正文）。

### 5. AI 顾问聊天（前端 Marea 的契约）

前端代码在项目根目录的 `frontend/`，它调用：

| 前端功能 | 接口 |
|---|---|
| AI 顾问主对话 + 页面内嵌快问 | `POST /api/chat` |
| AI 客服 | `POST /api/support/chat` |
| 注册 / 登录 | `POST /api/auth/register`、`POST /api/auth/login` |

请求体（`/api/chat` 和 `/api/support/chat` 相同）：

```json
{
  "message": "如何在越南找到可靠的经销商？",
  "history": [{"role": "user", "content": "..."}],
  "context": {"scene": "advisor", "market": "vn", "mode": "b2b", "origin": "cn", "lang": "zh", "topic": 2,
              "profile": {"name": "便携式咖啡机", "category": "electronics"}},
  "stream": true
}
```

- `context.market`: `vn`/`my`；`mode`: `b2b`/`b2c`；`origin`: `us`/`eu`/`cn`；`lang`: `en`/`zh`/`es`。
- `stream: true` 且请求头带 `Accept: text/event-stream` 时返回 SSE：`data: {"delta": "…"}` 若干条 → `data: {"sources": [{"title": "文件 · 位置", "url": ""}]}` → `data: [DONE]`。否则返回 JSON `{"reply": "Markdown 文本", "sources": [...]}`。
- 不需要登录，不收费。

### 6. 知识库（RAG）

调研资料已向量化（本地 TF-IDF + jieba 分词，无需外部 API）。资料放在项目根目录的 `knowledge/sources/`（7 个文件，前端、后端、skill 共用；单独拿出后端时退回 `backend/kb_source/`，也可用环境变量 `KB_SOURCE_DIR` 指定），索引在 `data/kb_index.json`。

| 接口 | 说明 |
|---|---|
| `GET /api/kb/status` | 分块数、来源文件、按地区统计 |
| `POST /api/kb/search` | `{"query": "工业用地 租金", "region": "vn", "k": 5}` → 相关分块，每条带文件、位置、地区、分数 |
| `POST /api/admin/kb/rebuild` | `knowledge/sources` 更新后重建索引，需 `X-Admin-Token` |

**地区页内容现状**：马来西亚地区页已是正式内容（status=`published`，2026-12-01 从案例报告整理，7 个板块 34 条 + 4 个州，每条带出处；整理脚本 `scripts/fill_my_region.py`，内容更新后重跑即可）。越南地区页还是占位内容（越南调研在知识库里，尚未整理成页面结构），整理时可参照 `fill_my_region.py` 的写法。

聊天接口内部就是先检索知识库再拼回答——前端页面上"每一个回答来自我们整理的本地知识库"这句话，现在是真实现了。Agent 同学生成回答前也应该调 `POST /api/kb/search` 拿上下文。加新资料：文件放进 `knowledge/sources`，然后在项目根目录运行 `python knowledge/sync.py`（重建后端索引并同步给前端）。

**注意**：向量化是按词检索，不理解同义词（问"工厂租金"能搜到"工业用地租金"，但问"厂子成本"可能搜不到）。换语义向量模型时只需替换 `app/services/kb.py` 里的 `tokenize` 和向量函数。

### 7. 用户自带大模型（前端 llm 字段）

前端「模型与 API Key」窗口让用户填自己的 Key，聊天请求体会多一个顶层字段：

```json
{"message": "…", "context": {…}, "llm": {"provider": "deepseek", "model": "", "key": "用户的Key"}}
```

- `provider` 支持：`openai` `deepseek` `moonshot` `qwen` `xai` `anthropic` `google`（前五个走 OpenAI 兼容协议）。`model` 留空用默认模型。
- 带了有效 Key 时，后端把**知识库检索到的材料作为上下文**发给对应厂商，返回真正的大模型回答（材料不足时模型会被要求明说，不允许编数字），`sources` 仍是检索出处。
- 安全约定（已实现）：Key 只在本次请求内使用，不写日志、不落库、不出现在报错信息里；Key 无效返回 `401 llm_key_invalid`，厂商不通返回 `502`。
- 不带 `llm` 字段时，行为和以前完全一样（知识库检索 + 模板回答）。
- 说明：这一层按各家公开协议实现，还没有拿真实 Key 联调过；首次使用如遇厂商报错，只需调 `app/services/llm.py`。

### 8. 数据库：SQLite（默认）和 MySQL

开发默认用 SQLite（零配置，文件在 `data/app.db`）。**要切 MySQL**：设好下面的环境变量再启动，后端会自动建库建表（utf8mb4）：

```
DB_BACKEND=mysql
MYSQL_HOST=127.0.0.1   MYSQL_PORT=3306
MYSQL_USER=root        MYSQL_PASSWORD=你的密码
MYSQL_NAME=marea
```

- 代码同时兼容两种库（`app/db.py` 统一翻译占位符和行格式），业务 SQL 没有方言。
- 切到 MySQL 是空库：地区内容要用 `scripts\fill_my_region.py` 重填，其余数据随注册产生。
- 本机装 MySQL（Windows，winget）：`winget install Oracle.MySQL`，首次启动前初始化：
  `mysqld --initialize-insecure --datadir=<数据目录>`，然后启动 `mysqld --datadir=<数据目录>`（本地开发可不设 root 密码；对外部署必须设）。
- 两种库跑同一套自测：`scripts\smoke_test.py`（去掉充值后为 36 项；改动后还需在 Windows 上重跑确认）。

### 9. 统一错误格式

出错时 HTTP 状态码加这样的内容：

```json
{"detail": {"code": "empty_input", "message": "target_url 和 input 至少要提供一个"}}
```

| 状态码 | 常见的 code | 意思 |
|---|---|---|
| 400 | `invalid_input` `invalid_url` `invalid_mode` `empty_input` `input_too_large` | 传的参数不对，`message` 可以直接显示给用户 |
| 401 | `unauthorized` `bad_credentials` | 没登录、登录过期、邮箱密码错 |
| 403 | `forbidden` | 没权限（不是自己的任务、缺管理员令牌） |
| 404 | `region_not_found` `task_not_found` | 不存在 |
| 409 | `email_taken` | 邮箱已注册 |
| 422 | — | 请求体字段缺失或类型不对（框架自动返回） |
| 502 | `agent_unavailable` | Agent 服务不可用或返回格式不对 |

---

## 三、给做 Agent 的同学

有两种对接方式，后端都支持，用哪种由你们定：

**方式 A：后端调 Agent（前端最简单）。** 前端请求后端，后端调用 Agent 服务，结果由后端保存。
启动前设置 `AGENT_MODE=http` 和 `AGENT_URL=<Agent 服务地址>`。后端发出去的请求是：

```
POST <AGENT_URL>
X-Internal-Token: <INTERNAL_TOKEN>
{"task_id": "...", "task_type": "inquiry",
 "region": {"code": "vn", "name": "越南"},
 "input": {"target_url": "https://...", "...用户提交的其它内容": "..."},
 "callback_url": "..."}
```

期望返回：`{"status": "succeeded", "result": {...}, "error": null}`。**这个格式是提案，你定了之后告诉我，我只需要改 `app/services/agent_client.py` 里的 `HttpAgentClient.run`。**

**聊天（AI 顾问）**：前端聊天窗口走 `POST /api/chat`。`AGENT_MODE=http` 时，后端向同一个 `AGENT_URL` 发送，用 `type` 字段区分聊天和分析：

```
{"type": "chat", "region": {"code": "vn", "name": "越南"}, "mode": "to_b",
 "seller_country": "中国", "language": "zh", "message": "……",
 "history": [{"role": "user", "content": "……"}, {"role": "assistant", "content": "……"}]}
```

期望返回：`{"answer": "……", "sources": [...]}`。同样只是提案，定了告诉我，改 `HttpAgentClient.chat`。

**方式 B：Agent 当总调度，做完后回调后端。** 前端创建任务时传 `"mode": "callback"`，后端只建任务、不调 Agent；Agent 做完后调用：

```
POST /api/internal/analysis/{task_id}/result
X-Internal-Token: <INTERNAL_TOKEN>
{"status": "succeeded", "result": {...}}        或        {"status": "failed", "error": "原因"}
```

失败时任务标为 `failed`，`error` 里是原因。

`result` 是一个对象，内容由你们决定，后端原样保存、原样返回给前端。建议的结构：

```json
{"summary": "一句话总结",
 "sections": [{"key": "...", "title": "...", "items": ["...", "..."]}],
 "sources": [{"label": "出处说明", "url": "https://..."}]}
```

---

## 四、配置项

都是环境变量，不设就用默认值。默认值只适合开发，上线前至少把三个令牌换掉。

| 变量 | 默认值 | 说明 |
|---|---|---|
| `TOKEN_SECRET` | `dev-secret-change-me` | 登录令牌的签名密钥 |
| `ADMIN_TOKEN` | `dev-admin-token` | 修改地区页内容的令牌（请求头 `X-Admin-Token`） |
| `INTERNAL_TOKEN` | `dev-internal-token` | 和 Agent 之间互认的令牌（请求头 `X-Internal-Token`） |
| `AGENT_MODE` | `mock` | `mock` 用内置示例结果；`http` 调真实 Agent |
| `AGENT_URL` | 空 | Agent 服务地址 |
| `AGENT_TIMEOUT_SECONDS` | `120` | 等 Agent 的最长时间 |
| `PUBLIC_BASE_URL` | `http://127.0.0.1:8000` | 后端对外的地址，部署后要改 |
| `DB_BACKEND` | `sqlite` | `sqlite` 或 `mysql`（见第八部分） |
| `MYSQL_HOST` / `MYSQL_PORT` / `MYSQL_USER` / `MYSQL_PASSWORD` / `MYSQL_NAME` | 见第八部分 | MySQL 连接信息，`DB_BACKEND=mysql` 时生效 |

---

## 五、修改地区页内容

用管理员令牌整页替换：

```
PUT /api/admin/regions/vn
X-Admin-Token: dev-admin-token
{"name": "越南", "slug": "vietnam", "status": "published", "tagline": "...",
 "sections": [{"key": "basics", "title": "基本信息",
               "items": [{"label": "...", "value": "...", "source": "出处链接", "verified": true}]}],
 "provinces": [{"name": "北宁", "growth": "10.30%", "source": "底表 05"}],
 "notes": ["给卖家看的提醒"]}
```

`status` 填 `published` 表示内容已核实、可以正式展示。建议每条内容把 `source` 写上出处，`verified` 设为 `true`。

---

## 六、现在是模拟的部分，以及上线前要处理的

| 部分 | 现状 | 要做真实的需要什么 |
|---|---|---|
| Agent | 内置示例结果，不是真实分析 | 同学的 Agent 服务地址；改 `HttpAgentClient.run` 对齐格式 |
| 地区页内容 | 示例占位，只有货币和官方语言两项 | 调研核实后的正式文案，用上面的接口写入 |
| 令牌密钥 | 三个都是开发默认值 | 换成长随机字符串 |
| 数据库 | SQLite 单文件 | 演示够用；用户量大再换 |
| 跨域 | 允许所有来源 | 上线后改成只允许自己前端域名 |

---

## 七、方向改为 to B 之后，后端还要补的

产品核心功能定下来之后才能做的：

- **`task_type` 清单**：同学的每个 skill 对应一个值，定了之后前端下拉框和后端校验都要补上。
- **企业或团队账号**：一个公司多个成员，分管理员和普通成员。现在的账号是一个人一个。

不需要等产品细节、建议尽早做的：

- **越南地区页正式内容**：马来西亚已完成（见第五部分），越南的调研资料都在知识库里，照 `fill_my_region.py` 的格式整理即可。
- **公网地址**：现在只能在本机访问，前端同学联调和演示都需要一个能从外面打开的地址。
- **管理员接口**：查所有用户和任务。现在只有“改地区页”一个管理功能。
- **登录接口限流**：防止有人反复试密码。
- **拦截内网网址**：`target_url` 现在只检查是不是 http 开头，还应拦住指向内网的地址，避免 Agent 去抓取时打到内部服务。
- **Agent 结果带出处**：建议把 `sources` 定为必填，每条结论都能对上出处。

---

## 八、遇到问题

**装依赖时报 `check_hostname requires server_hostname`**
这台电脑开着系统代理，旧版 pip 读代理的方式有问题。先升级 pip 再装，并在命令里把代理写明确（端口按代理软件显示的为准）：

```
set HTTP_PROXY=http://127.0.0.1:7897
set HTTPS_PROXY=http://127.0.0.1:7897
.venv\Scripts\python -m pip install -U pip
.venv\Scripts\python -m pip install -r requirements.txt
```

**8000 端口被占用**
换一个端口：`--port 8001`，前端请求的地址也要跟着改。

**想清空数据重来**
停掉后端，删除 `data` 文件夹，再启动。

---

## 九、文件结构

```
backend/
├─ run.bat                 Windows 双击启动
├─ requirements.txt
├─ scripts/smoke_test.py   完整流程自测（36 项）
├─ scripts/recovery_test.py  重启恢复的专项测试
├─ scripts/build_kb.py     重建知识库索引
├─ （调研原文在项目根目录的 knowledge/sources/）
├─ data/app.db             数据库（自动生成）
└─ app/
   ├─ main.py              入口
   ├─ config.py            配置项
   ├─ db.py                数据库连接和表结构
   ├─ auth.py              密码和登录令牌
   ├─ dependencies.py      登录、管理员、内部令牌的检查
   ├─ schemas.py           请求体格式
   ├─ seed.py              初始数据（两个地区、演示账号）
   ├─ routers/
   │  ├─ auth.py           注册、登录
   │  ├─ regions.py        地区页
   │  ├─ chat.py           AI 顾问聊天
   │  └─ analysis.py       分析任务
   └─ services/
      ├─ analysis_service.py  任务的状态流转、失败、重启恢复
      └─ agent_client.py   对接 Agent（模拟实现和真实调用都在这里）

前端在项目根目录的 `frontend/`。它的 `js/config.js` 默认 `mock: 'auto'`：后端开着就自动连 `http://localhost:8000`，不用改配置。
```
