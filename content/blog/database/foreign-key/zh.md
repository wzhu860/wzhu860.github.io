---
title: 外键到底保护了什么？
date: 2026-12-22
category: Database
tags: [PostgreSQL, SQL, TrustBench]
description: 从一条缺失的模型记录和一次失败的插入，理解 PostgreSQL 外键。
cover: /images/database/models.svg
---

假设评估报告说，回答问题的是模型 8，可模型表里只有模型 7。这份报告还可信吗？

## 找不到的模型

![评估记录 42 指向模型表中存在的模型 7。](/images/database/models.svg)

外键检查的是被引用的记录是否存在。它不能判断模型的回答好不好。

## 试试外键约束

打开一个新的 PostgreSQL 会话，运行下面的代码。断开连接后，临时表会自动消失。

```sql
CREATE TEMP TABLE models (id integer PRIMARY KEY);
CREATE TEMP TABLE evaluations (
  id integer PRIMARY KEY,
  model_id integer NOT NULL REFERENCES models(id)
);
INSERT INTO models VALUES (7);
INSERT INTO evaluations VALUES (42, 7);
```

[打开 SQL 示例](/documents/models.sql)

## 如果换成模型 8 呢？

单独运行这条语句：

```sql
INSERT INTO evaluations VALUES (43, 8);
```

默认情况下，PostgreSQL 会立即检查外键并拒绝这次插入。如果确实存在模型 8，先把它登记到模型表。这里还用了独立的 `NOT NULL` 约束，确保每条评估记录都必须指定模型。
