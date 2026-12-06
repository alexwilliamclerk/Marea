# 数据库

后端（`backend/`）支持两种数据库，代码同一套，在 `config.env` 里用 `DB_BACKEND` 切换。

| | SQLite（默认） | MySQL |
|---|---|---|
| 适合 | 本机开发、演示 | 多人共用、部署到服务器 |
| 准备 | 什么都不用装 | 装 MySQL 8 |
| 数据在哪 | `backend/data/app.db`（第一次启动自动生成） | MySQL 里的 `marea` 库 |
| 建表 | 后端启动时自动 | 后端启动时自动建库建表；也可以先手动执行 `mysql/schema.sql` |

表只有三张：`users`（账号）、`regions`（地区页内容）、`analysis_tasks`（分析任务）。2026-12-02 去掉收费后，不再有钱包、充值的表。

知识库不在数据库里：调研原文在 `knowledge/sources/`，检索索引是 `backend/data/kb_index.json`（见 `knowledge/README.md`）。

## 切到 MySQL

1. 装 MySQL 8（Windows：`winget install Oracle.MySQL`；macOS：`brew install mysql`），并启动服务。
   本机开发可以不设 root 密码；**部署到服务器必须设密码**，并且不要用 root。
2. 改 `config.env`：
   ```
   DB_BACKEND=mysql
   MYSQL_HOST=127.0.0.1
   MYSQL_PORT=3306
   MYSQL_USER=root
   MYSQL_PASSWORD=你的密码
   MYSQL_NAME=marea
   ```
3. 运行 `start-all.bat`（或 `./start-all.sh`）。后端会自动建库建表，并写入两个地区的初始内容和演示账号 `demo@example.com / demo1234`。
4. MySQL 是空库：马来西亚、越南地区页的正式内容要重新写入：
   ```
   cd backend
   .venv\Scripts\python scripts\fill_my_region.py
   .venv\Scripts\python scripts\fill_vn_region.py
   ```

想先手动建好库（比如用 DBA 账号），执行：

```
mysql -u root -p < database/mysql/schema.sql
```

## 清空重来

- SQLite：停掉后端，删除 `backend/data/app.db`，再启动。
- MySQL：`DROP DATABASE marea;` 后再启动后端。

从旧版本升级的 MySQL 库里可能还留着 `wallets`、`transactions`、`topup_orders` 三张表，后端已经不用它们，留着不影响，也可以手动删除。
