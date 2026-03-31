# Prompt: Code Review

## Inputs

- PR / changeset: {{PR_LINK_OR_DESCRIPTION}}
- Files changed: {{FILE_LIST}}
- Type of change: {{CHANGE_TYPE}} (feature, bug fix, refactor, config, etc.)
- Risk areas: {{RISK_AREAS}} (security, performance, data integrity, etc.)

## Instructions

- Follow `.codex-generic/RULES.md`.
- Read `memory/project-facts.md` for project conventions.
- Read `memory/learned-patterns.md` for established patterns.
- Read `anti-patterns/general.md` and check the diff against every item.
- Review each file in the diff for:
  - **Correctness**: Does it do what it should?
  - **Error handling**: Are failures handled explicitly?
  - **Security**: No secrets, injection vectors, or access control issues?
  - **Tests**: Are they present, meaningful, and deterministic?
  - **Naming**: Does it follow project conventions?
  - **Performance**: Any obvious inefficiencies (N+1, unbounded results, missing timeouts)?
- Categorize feedback: `[BLOCKER]`, `[SUGGESTION]`, `[NIT]`, `[QUESTION]`, `[PRAISE]`.
- Run `checklists/pre-review.md` as a final check.
- Update memory files if new patterns or anti-patterns are discovered.

## Patterns to Consult

- `anti-patterns/general.md` — known pitfalls to check against
- `patterns/naming.md` — naming conventions
- `patterns/error-handling.md` — error handling expectations
- `patterns/testing.md` — testing standards
- `checklists/pre-review.md` — final review checklist
