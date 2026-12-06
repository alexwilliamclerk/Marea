-- Marea 后端的 MySQL 表结构（与 backend/app/db.py 的 MYSQL_SCHEMA 一致）。
-- 一般不用手动执行：后端在 DB_BACKEND=mysql 时启动会自动建库建表。
-- 只有想先建好库、或者用别的工具管理数据库时才需要：
--   mysql -u root -p < database/mysql/schema.sql
-- 2026-12-02 起不再有钱包、充值相关的表（wallets / transactions / topup_orders）。

CREATE DATABASE IF NOT EXISTS `marea` DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci;
USE `marea`;

CREATE TABLE IF NOT EXISTS users (
    id            INT PRIMARY KEY AUTO_INCREMENT,
    email         VARCHAR(255) NOT NULL UNIQUE,
    name          VARCHAR(255) NOT NULL DEFAULT '',
    company       VARCHAR(255) NOT NULL DEFAULT '',
    origin        VARCHAR(32) NOT NULL DEFAULT '',
    salt          VARCHAR(64) NOT NULL,
    password_hash VARCHAR(128) NOT NULL,
    created_at    VARCHAR(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS regions (
    code         VARCHAR(16) PRIMARY KEY,
    name         VARCHAR(64) NOT NULL,
    slug         VARCHAR(64) NOT NULL,
    status       VARCHAR(16) NOT NULL,
    content_json MEDIUMTEXT NOT NULL,
    updated_at   VARCHAR(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS analysis_tasks (
    id          VARCHAR(64) PRIMARY KEY,
    user_id     INT NOT NULL,
    region_code VARCHAR(16) NOT NULL,
    target_url  VARCHAR(500) NOT NULL DEFAULT '',
    status      VARCHAR(16) NOT NULL,
    result_json MEDIUMTEXT,
    error       VARCHAR(500),
    created_at  VARCHAR(32) NOT NULL,
    finished_at VARCHAR(32),
    mode        VARCHAR(16) NOT NULL DEFAULT 'auto',
    task_type   VARCHAR(64) NOT NULL DEFAULT '',
    input_json  MEDIUMTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
