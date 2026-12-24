---
order: 1
title: MoneyAssistant
headline: A personal finance app where the AI can suggest an entry, but only the person can save it.
summary: Accounts, budgets, recurring payments and an assistant that answers questions about your money. The language model runs on your own computer.
figure: confirm
kind: Personal project
stack: [Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js, TypeScript, Qwen 3.5 running locally]
repos:
  - label: SanMar2001/MoneyAssistant
    url: https://github.com/SanMar2001/MoneyAssistant
---

## The problem

Typing "lunch, 48,500, from my everyday account" is easier than filling in a form. But a language model makes mistakes, and a mistake in a financial record is hard to notice later. I wanted the convenience without giving the model control over the data.

## The model proposes, the backend decides

The assistant never touches the database and never writes SQL. It can only call a short list of functions, and the backend checks every argument as if it came from a stranger.

When it wants to record something, it creates a proposal. The proposal belongs to one person, expires after ten minutes and works once. Saving it takes a separate request, sent when the person presses **Confirm**. At that point the backend checks everything again.

One rule came from how models fail with numbers: if the proposed amount is 1,000 or 1,000,000 times smaller than a figure the person typed, the backend refuses it. It does not try to guess the right one.

## Money without rounding surprises

Amounts are stored as fixed-point decimals and travel as text, so they never pass through floating-point arithmetic. Balances and budget progress are calculated from the movements each time. There is no second copy of a total that could drift.

![Home screen with sample data: net balance, income and expenses for December 2026, a comparison with November, and totals by category.](../../../assets/summary.png)

## Keeping each person's data separate

Every query is limited to the signed-in person. If someone asks for a record that belongs to another account, the answer is the same as if it did not exist. The browser never sees the access token: the Next.js server keeps it in a cookie that page scripts cannot read.

## How I worked

I built it with Claude as a coding agent. The design choices are written down in 13 decision records, with the alternatives that were considered. The project has 589 automated tests, and the backend ones run against a real PostgreSQL database.

## What I would change

- The assistant's quality depends on a 9-billion-parameter model. It sometimes answers in Spanish when asked in English.
- There is no data export yet, which an app that holds your finances should have.
- It is designed to run locally. Before putting it on the internet, I would review its security settings again.
