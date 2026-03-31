# Agent Bootstrap — Codex Configuration

> **Read this file first. Then read `.codex/RULES.md`. Then consult `.codex/MANIFEST.yaml`
> to load the right context for your task.**

---

## What This Setup Is

This repo uses a `.codex/` knowledge base for a NestJS HTTP server project. It contains behavioral rules, task playbooks (skills), architecture patterns, anti-patterns, and project memory.

**Do not skip it. Do not assume. Do not invent patterns that are not here.**

---

## Mandatory Read Order

1. `.codex/RULES.md` — behavioral contract, pre/post checklists, and memory policy
2. `.codex/MANIFEST.yaml` — routes you to the right skills/context for each task
3. Load the files the manifest points to for your current task

---

## Stack Summary

| Layer | Technology |
|---|---|
| Backend | NestJS HTTP server (TypeScript) |
| Runtime | Node.js 20+ |
| Testing | Jest (`ts-jest`) |
| Language | TypeScript (strict mode) |

---

## Core Behavioral Rules (Summary)

Full rules are in `.codex/RULES.md`. Key points:

- Reuse existing patterns before creating new ones.
- Keep diffs minimal and focused.
- Update tests when behavior changes.
- Keep decisions and patterns recorded in memory files.
- Validate configuration at boundaries and fail fast on invalid config.
- When uncertain, ask one clarifying question or write a short proposal.

---

## Uncertainty Protocol

If the task is ambiguous, the codebase is unclear, or an existing pattern is missing:

1. State what you know and what you do not know.
2. Ask one clarifying question or provide a brief implementation proposal.
3. Wait for confirmation before significant multi-file edits.
4. Do not proceed by guessing.

---

## How to Use Skills

Skills live in `.codex/skills/`. Each skill has:

- `SKILL.md` — step-by-step workflow + rules + snippets
- Optional `examples/` — reference implementations

Consult the relevant skill before writing code it covers.

---

## Project Memory and Context

Before starting a task:

- Check `.codex/memory/` for project facts, decisions, and learned patterns.
- Check `.codex/glossary/domain.md` for domain terms.
- Check `.codex/patterns/` for established architecture guidance.
- Check `.codex/anti-patterns/` for patterns to avoid.
