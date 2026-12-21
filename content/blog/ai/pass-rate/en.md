---
title: "Same pass rate, same mistakes?"
date: 2026-12-21
category: Applied AI
tags: [Evaluation, TrustBench]
description: Four sample messages show what an overall score can hide.
cover: /images/ai/results.svg
---

Imagine comparing two versions of a scam detection tool. These examples are illustrative, not results from a real model.

## Start with the score

$$
\text{Pass rate} = \frac{3}{4} = 75\%
$$

Both versions got three questions right. Based on the pass rate alone, they look equally good.

## Look at each message

![Version A missed the second case and version B missed the third.](/images/ai/results.svg)

| Test message | Version A | Version B |
| --- | --- | --- |
| Genuine dispatch notice | Correct | Correct |
| Genuine collection reminder | Incorrect | Correct |
| Fake courier demanding payment | Correct | Incorrect |
| Fake bank asking for a verification code | Correct | Correct |

## A design decision for TrustBench

A flagged a genuine message as a scam. B missed a scam. Those errors have different consequences. I would store the expected result, actual output and model version for each test case so I can identify exactly what got worse after an update.
