# Marea · 智能出海销售顾问

给美国、欧洲和中国的卖家进入越南、马来西亚市场用的销售顾问。To B 优先，也支持 To C；中文、英文、西班牙文三种界面。

这个文件夹是整个项目：前端、后端、skill 服务、知识库、数据库说明和文档都在这里，用一个脚本一起启动。

## 一键启动

| 系统 | 做法 |
|---|---|
| Windows | 双击 `start-all.bat` |
| macOS | 在 Finder 里双击 `start-all.command`（会打开“终端”；第一次可能要允许“终端”访问“文稿”文件夹） |
| Linux | 在这个目录运行 `./start-all.sh` |

`.bat` 只能在 Windows 上用：在 Mac 上双击它只会用编辑器（比如 Cursor）打开文本。

启动后会打开 <http://localhost:5173>。

| 服务 | 端口 | 需要 | 第一次启动时 |
|---|---|---|---|
| 前端 `frontend/` | 5173 | 任何 Python 3 | — |
| 后端 `backend/` | 8000 | Python 3.9+ | 自动建虚拟环境、装依赖（PyPI 连不上时换清华镜像） |
| skill `skill/` | 8100 | Node.js 18+ | 电脑上没有就自动下载最新 LTS 到 `.tools/node`（nodejs.org，不通时换 npmmirror），并核对官方 SHA-256 |

Windows 上如果没有 Python 3.9+，`start-all.bat` 也会自动下载 Python 3.12 到 `.tools\python`：先用官方便携版（NuGet 上的 `python` 包），失败时用 python.org 或华为云镜像的官方安装包静默安装到同一个文件夹。macOS 自带 Python 3，不需要另装。

这些都装在项目自己的文件夹里（`.tools/`、`backend/.venv/`），不需要管理员权限，不改系统；删掉这两个文件夹就还原。整个项目挪了位置后，脚本会发现旧的虚拟环境不能用并自动重建。虚拟环境里没有 pip（比如第一次启动时窗口被关掉、或者启动过程中又运行了一次安装包）时，Windows 上的 `start-all.bat` 会依次用本机 Python 自带的 pip 补上、重建虚拟环境、从 bootstrap.pypa.io 下载 pip，开着系统代理也能用；给 pip 设的代理不会带进各服务的窗口。第一次启动要联网，大约下载 50–100 MB，之后启动不再下载。

## Windows 安装包（exe）

`dist/MareaSetup.exe`（约 11 MB）是给 Windows 用户的安装包，整个项目都在里面。双击后：

- 把项目装到 `%LOCALAPPDATA%\Marea`（也可以在命令行后面跟一个文件夹），不需要管理员权限；重装时保留原来的 `config.env`、已下载的运行环境和数据。
- 在桌面和开始菜单放「Marea」快捷方式（帆船图标）。
- 马上启动：缺 Python 3.9+ 或 Node.js 18+ 就自动下载到 `.tools\`，再给后端装依赖，然后三个服务一起启动，打开网页。

项目根目录的 `Marea.exe` 是同一个程序的启动器版本：放在 Marea 文件夹里双击，等于运行 `start-all.bat`。

卸载：删掉 `%LOCALAPPDATA%\Marea` 文件夹和两个快捷方式。

**在 Mac / Linux 上重新生成**：运行 `installer/build-exe.sh`。第一次会从 ziglang.org 下载 Zig 编译器（约 50 MB，核对官方 SHA-256）到 `.tools/zig`，之后直接用。它会：

1. 用 Zig 把 `installer/marea.c` 编译成 Windows 程序（图标、清单、版本信息和安装脚本 `install.ps1` 都作为资源放进 exe），得到 `dist/Marea.exe` 并复制到项目根目录；
2. 把项目打成 zip（不含 `.tools/`、`backend/.venv/`、数据库），接在启动器后面，再加 16 字节的结尾标记，得到 `dist/MareaSetup.exe`。

程序只用 Windows 自带的系统库（KERNEL32、SHELL32 和 Windows 10 起内置的通用 C 运行库），解压和建快捷方式交给 Windows 自带的 PowerShell。

现状（2026-12-03）：在 Mac 上编译通过，没有警告；检查过 exe 的格式（64 位 Windows 控制台程序）、导入的系统库、图标、清单、版本信息、内嵌脚本，以及附带的项目 zip（397 个文件，中文文件名正常）。**还没有在 Windows 上实际运行过。** 这个 exe 没有数字签名：第一次运行 Windows 可能弹「已保护你的电脑」，点「更多信息」→「仍要运行」；个别杀毒软件可能对「会调用 PowerShell 下载东西」的程序报警。正式发给评委前，请在一台干净的 Windows 上完整装一遍。

Windows 上可能遇到的拦截和对应办法：

- **SmartScreen「已保护你的电脑」**：点「更多信息」→「仍要运行」。
- **Windows 11 的「智能应用控制」（Smart App Control）开着时**：没有签名的 exe 会被直接拦下，而且没有「仍要运行」。这时改用压缩包：解压后双击 `start-all.bat`，效果一样。所以 exe 和压缩包要一起发。
- **360、火绒等杀毒软件**：可能对「会调用 PowerShell 下载东西」的程序报警，选「允许 / 信任」即可。
- **以后想给 exe 签名**：现在的安装包是把项目 zip 直接接在 exe 后面，签名会破坏这个结构。要先改成把 zip 作为资源嵌进 exe，再签名。

Windows 可用性修复（2026-12-05，代码审查后修改，尚未在 Windows 上实测）：

- 电脑上只有微软商店版 Python 时，不再用它，改为自动装便携版。商店版建的虚拟环境会被系统重定向，导致后端始终装不上。
- 项目放在 D 盘等非系统盘时，Node.js 和 Python 也能正常安装。
- 依赖装到一半被关掉，或者 requirements.txt 更新了，下次启动会自动补装。
- 系统代理已关闭、但注册表里还留着地址时，不再用这个代理装依赖。
- 端口被别的程序占用时会说清楚是哪个端口、在 config.env 里改什么，不再静默失败。第二次打开不会重复启动 skill。
- skill 只在本机监听，不再触发防火墙弹窗。
- 等后端真正启动后才打开浏览器，不会误进演示模式。
- 后端和前端窗口不再逐条打日志，在 Windows 10 控制台里点到窗口也不会把网站卡住。
- 重装时会先关掉正在运行的 Marea。
- 控制台提示改为中英双语。


## 目录

```
Marea/
├─ README.md          本文件
├─ config.env         全部服务的设置
├─ start-all.bat      Windows 一键启动（三个服务各开一个窗口）
├─ start-all.command  macOS 双击启动（在“终端”里运行 start-all.sh）
├─ start-all.sh       macOS / Linux 命令行启动（Ctrl+C 一起停）
├─ scripts/           自动安装 Node.js（install-node.sh / .ps1）和 Windows 上的 Python（install-python.ps1）；get-pip.ps1 在后端虚拟环境没有 pip、本机 Python 又补不上时下载 pip
├─ installer/         Windows 安装包源代码（marea.c、install.ps1、图标）和在 Mac 上生成 exe 的 build-exe.sh
├─ Marea.exe          Windows 启动器（双击 = start-all.bat）
├─ dist/              生成的 MareaSetup.exe（不放进项目 zip）
├─ .tools/            自动下载的 Node.js、Python（第一次启动时生成，不用打包）
├─ frontend/          网页：首页与智能顾问、产品档案、出海计划、地区概况；端侧模型（WebLLM）与浏览器内知识检索
├─ backend/           FastAPI：注册登录、地区页内容、知识库检索、聊天兜底、分析任务（不收费）
├─ skill/             Node 服务：越南 11 张底表 REST、六种分析技能、MCP 工具；后端通过 /agent 调用
├─ knowledge/         调研原文（sources/）和一键同步脚本 sync.py
├─ database/          SQLite / MySQL 说明，mysql/schema.sql 建表脚本
└─ docs/
   ├─ team/           交付总览（架构、交付物、演示流程、更新记录）、快速开始
   └─ research/       出海流程入门、询盘风险信号清单、黑客松调研报告、群消息底稿
```

各部分自己的说明：[frontend/README.md](frontend/README.md)（接口契约、端侧模型、知识检索、内容核对）、[backend/README.md](backend/README.md)（全部接口）、[skill/README.md](skill/README.md)、[knowledge/README.md](knowledge/README.md)、[database/README.md](database/README.md)。

## 各部分怎么连在一起

```
浏览器（frontend）
 ├─ 端侧模型（默认）：在浏览器里检索 frontend/assets/kb/kb.json + 本站数据 → 生成回答，带出处
 └─ 用户自带 Key / 设备不支持端侧模型时 → 后端 :8000
      ├─ 用户自带 Key：知识库检索结果 + 用户的模型（OpenAI、Claude、Gemini 等七家）
      ├─ AGENT_MODE=http：交给 skill :8100/agent
      └─ 都没有：知识库检索 + 模板
```

知识库的原文只有一份（`knowledge/sources/`），后端索引、skill 知识包和前端副本的关系见 [knowledge/README.md](knowledge/README.md)。

## 知乎

黑客松由知乎主办，Marea 接入了[知乎数据开放平台](https://developer.zhihu.com)。凭据有两种，用哪种都行：

- **后端自己的 Access Secret**：用知乎账号登录 developer.zhihu.com，到「个人中心」生成，填进 `config.env` 的 `ZHIHU_ACCESS_SECRET=`，重启后端。只放在后端，网页拿不到；打包脚本会把这一行清空，不会把密钥发出去。
- **访客自己的知乎 / 看山 Token**（比如黑客松官方群发的）：在网页右上角「模型」窗口选「知乎直答」，填进「你的知乎 / 看山 Token」。也可以在「知乎经验」显示离线精选时点「填我的知乎 Token，改成实时搜索」打开同一个窗口。Token 只存在这个浏览器里（localStorage），只放在请求头 `X-Zhihu-Token` 里发给 Marea 的后端；后端用它代替 `ZHIHU_ACCESS_SECRET` 调知乎，只在这一次请求里用，不保存、不写日志，也不出现在任何返回或报错里（`backend/app/services/zhihu.py`）。格式不对（不是 8–512 个可见字符）的 Token 不算数。窗口里可以随时删除。后端已经配置了 Secret 时这一栏可以不填。

| 用在哪里 | 做什么 | 没配密钥时 |
|---|---|---|
| 出海计划、同路人页「知乎经验」 | 按市场、品类、销售模式（大湾区卖家再加上城市）搜知乎，按赞同数排，每张卡片链回知乎原文 | 显示精选讨论（`frontend/js/data/zhihu-picks.js`，摘要是我们自己写的） |
| 智能顾问（端侧模型） | 检索本地知识库之外，再加两条知乎搜索结果当出处 | 只用本地知识库 |
| 模型窗口里的「知乎直答」 | 问题交给知乎直答（快速 / 深度思考 / Agent 三种），回答流式返回，附知乎来源 | 填上自己的知乎 / 看山 Token 就能用；演示模式（没有后端）下是灰的 |

后端接口：`GET /api/zhihu/status`（返回 `enabled` 和 `source`：`server` 后端的 Secret、`visitor` 访客的 Token、`null` 都没有）、`GET /api/zhihu/search?q=&count=`（结果缓存 6 小时，省额度）；`POST /api/chat` 带 `llm.provider = "zhida"` 时走知乎直答。三个接口都认请求头 `X-Zhihu-Token`。既没配 Secret 也没带 Token 时搜索接口返回 503，网页照常可用。

## 粤港澳大湾区

给大湾区（广州、深圳、珠海、佛山、惠州、东莞、中山、江门、肇庆、香港、澳门）的卖家加的一层：

- **产品档案**：出发地选「中国」时可以选大湾区城市（选填）。
- **出海计划「从大湾区出发」**：按城市和市场挑的贸易数字（比如深圳对东盟出口、广东和越南贸易）；到越南或马来西亚的海运、陆运、班列、空运常见时效；大湾区能帮上忙的公共服务（香港的、广东省的、这座城市的）；已经去了这个市场的大湾区企业和产业集群（比亚迪、立讯、TCL、小熊、小鹏、亿纬锂能、沙河服装商圈等，每条附来源）；同路人里的大湾区企业；知乎上这条路线的讨论。香港卖家的关税提示还会加上东盟—香港自贸协定（Form AHK）。
- **首页「从大湾区出发」**：按页面上选的市场显示各种运输方式的时效，提示大湾区卖家去选城市。
- **同路人**：大湾区企业的卡片标出城市；同路人页有「只看大湾区企业」开关；同在大湾区的案例排得更靠前。
- **智能顾问**：大湾区的航线、公共服务和企业也进了站内检索，问「从深圳到海防海运要几天」「大湾区有什么出海服务」会带着来源回答。
- **顾问的判断**：大湾区卖家的事实清单里有出发城市和最快的海运时效。

数据在 `frontend/js/data/gba.js`，每一条都附来源链接和核对日期：2026-12-05 由三路调研（航线、公共服务、企业和贸易数字）打开原文收集，再由独立核对逐条重开来源，确认、改正或删掉；企业总部所在城市按交易所披露的公司资料核对。时效是公开报道和船公司船期表里的典型值，运价和船期请以货代报价为准。

## 数据库

默认 SQLite，零配置，数据在 `backend/data/app.db`（第一次启动自动生成）。切 MySQL：在 `config.env` 里设 `DB_BACKEND=mysql` 和连接信息，后端启动时自动建库建表。详见 [database/README.md](database/README.md)。

## 演示前

- 演示电脑用 Chrome 或 Edge（需要 WebGPU），提前在网页「模型」窗口里下载端侧模型（约 870 MB，会自动挑最快的下载源），之后用同一个浏览器演示。
- 演示账号 `demo@example.com / demo1234`。
- 演示流程见 [docs/team/交付总览.md](docs/team/交付总览.md) 第三节。

## 现状（2026-12-03）

- 在 macOS（系统自带 Python 3.9，原来没有 Node）上从零跑通（2026-12-03）：双击 `start-all.command` 后自动下载 Node.js v26.14.0（官方 SHA-256 校验通过）、建后端虚拟环境装依赖，三个服务都起来了；第二次启动不再下载。
  - 后端 `scripts/smoke_test.py` **36/36 通过**，`recovery_test.py` 通过；分析任务真的经过了 skill（`AGENT_MODE=http`）。
  - skill `tools/agent_smoke.mjs` **9/9 通过**，`tools/smoke.mjs` 正常。
  - 完整链路：前端自动检测到后端；演示账号经后端登录成功，密码错误给出正确提示；后端聊天（JSON 和流式）交给 skill 回答，带出处。
  - 端口已被占用（比如上次打开的还没关）时，脚本会直接沿用正在运行的服务。
- **还没运行过**：`start-all.bat` 和两个 PowerShell 安装脚本（自动装 Python、Node.js）。这台 Mac 上没法测，请在一台 Windows 电脑上双击 `start-all.bat` 跑一遍，最好是一台本来没装 Python 和 Node 的电脑。
- 打包发给别人时不要带 `.tools/` 和 `backend/.venv/`（约 280 MB，而且只适用于这台电脑的系统），对方第一次启动会自动下载。
- 三个令牌（`TOKEN_SECRET`、`ADMIN_TOKEN`、`INTERNAL_TOKEN`）和 MySQL 密码目前都是开发用的默认值，对外部署前必须换掉。

## 公开演示（腾讯云开发 CloudBase 云托管）

线上地址：**https://marea-360616-9-1461598159.sh.run.tcloudbase.com**（2026-12-05 部署）。网页、后端和 skill 服务在同一个容器里，评委打开就能用，不需要本地环境。重新部署：`sh deploy/cloudbase/deploy.sh`。环境变量、数据保存和资源点的说明见 [deploy/cloudbase/README.md](deploy/cloudbase/README.md)。
