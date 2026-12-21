---
title: What does a foreign key protect?
date: 2026-12-22
category: Database
tags: [PostgreSQL, SQL, TrustBench]
description: A missing model, a rejected insert and a small experiment in PostgreSQL.
cover: /images/database/models.svg
---

Suppose a test result says model 8 answered a question, but the models table only lists model 7. Can I still trust the report?

## The missing model

![Evaluation 42 references model 7, which exists in the models table.](/images/database/models.svg)

A foreign key checks that the referenced row exists. It doesn't check whether the model gave a good answer.

## Try the constraint

Run this example in a fresh PostgreSQL session. Temporary tables disappear when you disconnect.

```sql
CREATE TEMP TABLE models (id integer PRIMARY KEY);
CREATE TEMP TABLE evaluations (
  id integer PRIMARY KEY,
  model_id integer NOT NULL REFERENCES models(id)
);
INSERT INTO models VALUES (7);
INSERT INTO evaluations VALUES (42, 7);
```

[Open the SQL example](/documents/models.sql)

## What changes with model 8?

Run this statement separately:

```sql
INSERT INTO evaluations VALUES (43, 8);
```

PostgreSQL rejects it under the default immediate check. Register model 8 first if it really exists. The separate `NOT NULL` constraint makes the reference mandatory.
