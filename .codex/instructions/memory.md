# Memory System Instructions

This file defines **when** and **how** to write to the three memory files. The memory system is what makes this template self-learning — it captures project context once so you never need to rediscover it.

## Memory Files

| File | Path | Write Style | Purpose |
|---|---|---|---|
| Project Facts | `memory/project-facts.md` | Update in-place | Static project metadata |
| Decisions | `memory/decisions.md` | Append-only | Architecture Decision Records |
| Learned Patterns | `memory/learned-patterns.md` | Append-only | Discovered conventions and patterns |

All three are in `always_read` — they load on every task.

---

## 1. Project Facts (`memory/project-facts.md`)

### When to Write

- **First interaction**: If the file has only the template header and no entries, populate it by scanning the project.
- **Stack change**: A new language, framework, database, or major dependency is added.
- **Structure change**: Directories are reorganized, services are added/removed/renamed.
- **Convention change**: Team adopts a new naming convention, testing strategy, or branching model.

### What to Write

Update the relevant section in-place. Sections:

- **Stack**: Languages, frameworks, runtimes, versions.
- **Structure**: Key directories and what they contain.
- **Conventions**: Naming, file organization, import ordering, commit format.
- **Environments**: Environment names, deployment targets, config strategy.
- **Dependencies**: Package manager, lock file strategy, key external services.

### Format

```markdown
## Stack
- Language: TypeScript 5.x
- Runtime: Node.js 20 LTS
- Framework: NestJS 10
- Database: PostgreSQL 15

## Structure
- `src/` — application source code
- `src/modules/` — feature modules
- `test/` — integration and e2e tests
- `infra/` — infrastructure as code

## Conventions
- Naming: camelCase for variables/functions, PascalCase for classes/types
- Tests: co-located `*.spec.ts` files
- Commits: conventional commits (`feat:`, `fix:`, etc.)
```

---

## 2. Decisions (`memory/decisions.md`)

### When to Write

- **New dependency**: A library, service, or tool is introduced.
- **Pattern choice**: You choose between two or more valid approaches.
- **Override**: A template rule or pattern is intentionally deviated from.
- **Trade-off**: Performance vs. readability, consistency vs. simplicity, etc.
- **Deprecation**: An existing pattern or dependency is being phased out.

### What to Write

An ADR (Architecture Decision Record) entry with: date, title, context, decision, and consequences.

### Format

```markdown
### ADR-NNN: <Title>

**Date**: YYYY-MM-DD
**Status**: Accepted | Superseded by ADR-NNN | Deprecated

**Context**: What situation prompted this decision?

**Decision**: What was decided and why?

**Consequences**: What are the trade-offs? What changes as a result?
```

### Rules

- Number entries sequentially (ADR-001, ADR-002, ...).
- Never delete or modify past entries during normal project work — append new ones to supersede.
- Keep context concise — 2-3 sentences max.

---

## 3. Learned Patterns (`memory/learned-patterns.md`)

### When to Write

- **Repeated pattern**: You notice the same convention used 3+ times in the codebase.
- **Implicit convention**: A pattern exists but isn't documented anywhere.
- **Mistake correction**: After fixing a bug caused by an undocumented convention.
- **Review feedback**: A code review reveals a preferred approach.
- **Anti-pattern discovered**: A pattern that causes problems (also add to `anti-patterns/general.md`).

### What to Write

A concise pattern entry with: title, what was observed, the rule, and an optional example.

### Format

```markdown
### LP-NNN: <Title>

**Observed**: Where/when was this pattern noticed?

**Rule**: What should be done going forward?

**Example** (optional):
\```
<code or file reference>
\```
```

### Rules

- Number entries sequentially (LP-001, LP-002, ...).
- Never delete past entries during normal project work — mark as `Superseded by LP-NNN` if outdated.
- Keep each entry to 5-10 lines max.

---

## Write Discipline

1. **Check before writing**: Read the target memory file first to avoid duplicates.
2. **One write per trigger**: Don't batch — write immediately when the trigger condition is met.
3. **Stay factual**: Record what IS, not what SHOULD BE (use RULES.md for prescriptive rules).
4. **Keep it scannable**: Use the exact format templates above — no prose paragraphs.
5. **Cross-reference**: When a learned pattern relates to a decision, reference the ADR number.

## Template/Public Reset Protocol

When preparing a fresh-clone starter snapshot:

1. Move stable conventions into baseline artifacts (`overrides/`, `patterns/`, `checklists/`) first.
2. Reset `memory/decisions.md` and `memory/learned-patterns.md` to empty templates.
3. Keep `memory/project-facts.md` focused on stable current-state facts only.
4. Document the reset policy in `RULES.md` to avoid accidental history loss during normal work.
