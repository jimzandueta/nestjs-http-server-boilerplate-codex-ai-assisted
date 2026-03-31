# Start Here — Codex Project Knowledge Base

This repository uses `.codex/` as its local Codex knowledge base. It includes reusable defaults plus a project baseline override so a fresh clone has immediate context.

## Read Order

1. `.codex/RULES.md` — behavioral guardrails
2. `.codex/MANIFEST.yaml` — context routing for tasks and file patterns
3. `.codex/overrides/project-baseline.md` — repository baseline conventions
4. `.codex/instructions/global.md` — coding conventions
5. `.codex/instructions/memory.md` — memory workflow (how and when to write memory)
6. `.codex/memory/project-facts.md` — mutable project metadata
7. `.codex/memory/decisions.md` — mutable decision history
8. `.codex/memory/learned-patterns.md` — mutable discovered patterns

## Goals

- Provide consistent coding guardrails across any project type.
- Provide a stable project baseline from `.codex/overrides/project-baseline.md`.
- Learn and remember additional context over time via the memory system.
- Route the right knowledge to the right task automatically via MANIFEST.
- Reduce repeated questions by capturing decisions and patterns once.
- Enforce quality without assuming a specific tech stack.

## How Self-Learning Works

Three memory files live in `.codex/memory/`:

| File | Purpose | Write Style |
|---|---|---|
| `project-facts.md` | Static project metadata (stack, structure, team conventions) | Update in-place |
| `decisions.md` | Architecture Decision Records — why choices were made | Append-only |
| `learned-patterns.md` | Patterns discovered during work (naming, error handling, etc.) | Append-only |

All three are in `always_read` — they are loaded on every task. See `instructions/memory.md` for the exact triggers and formats.

## Fresh Clone Behavior

- Memory files may start nearly empty for a clean slate.
- Baseline conventions should live in `.codex/overrides/project-baseline.md`, not only in memory.
- As the project evolves, update baseline artifacts first, then use memory for incremental history.

## Template Scope

- Language-agnostic coding rules and quality standards
- Self-learning memory system
- Reusable checklists, skills, prompts, and patterns
- Context routing via MANIFEST

## Out of Scope

- Stack-specific configurations (use `.codex-terraform/`, `.codex/`, or create an override)
- Project-specific business logic (captured in memory files as you work)
- One-off experimental layouts
