# Behavioral Rules

These rules are mandatory for all work governed by this template. They are stack-agnostic and apply regardless of language, framework, or infrastructure.

## Output Rules

1. Reuse existing patterns from this template and memory files before inventing new ones.
2. Keep diffs minimal — change only what the task requires; no opportunistic refactors.
3. Never commit secrets, credentials, or tokens into source code or config files.
4. Keep module/component interfaces explicit and minimal — expose only what consumers need.
5. Preserve naming consistency with the project's established conventions (see `memory/project-facts.md`).
6. Record assumptions when choosing between alternative approaches (write to `memory/decisions.md`).
7. Prefer consistency over creativity — match surrounding code style.
8. Every public function, endpoint, or module must have at minimum a one-line description.
9. Error messages must be actionable — include what failed, why, and what to do next.
10. Do not introduce new dependencies without documenting the reason in `memory/decisions.md`.

## Quality Rules

11. All code paths that handle user input must validate and sanitize at the boundary.
12. All code paths that can fail must have explicit error handling — no silent swallows.
13. Tests must exist for new logic — at minimum, happy path + one failure case.
14. Configuration must be externalized — no magic numbers or environment-specific values in code.
15. Logging must include structured context (request ID, user ID, operation name) — not bare strings.
16. Secrets must be referenced via environment variables, secret managers, or parameter stores — never hardcoded.

## Process Rules

17. Before starting work, read the relevant MANIFEST route and load the listed files.
18. Before committing, run through `checklists/pre-commit.md`.
19. Before requesting review, run through `checklists/pre-review.md`.
20. When a new pattern is discovered, append it to `memory/learned-patterns.md`.
21. When a non-trivial decision is made, append it to `memory/decisions.md`.
22. When an anti-pattern is encountered during review, append it to `anti-patterns/general.md`.
23. If a convention conflict arises, `memory/project-facts.md` is the source of truth for this project.

## Memory Rules

24. Memory files in `always_read` must be consulted before making assumptions about the project.
25. Never delete entries from `memory/decisions.md` or `memory/learned-patterns.md` during normal project work — they are append-only.
26. `memory/project-facts.md` may be updated in-place when project metadata changes.
27. Memory writes must use the exact format defined in `instructions/memory.md`.
28. For template/public distribution resets, migrate stable conventions into baseline artifacts first, then intentionally reset memory history.

## Pre-Change Checklist

- Review relevant patterns and memory files for existing conventions.
- List target files and expected impact.
- Confirm naming matches project conventions.
- Check for existing utilities before writing new helpers.
- If introducing a new dependency, document the rationale.
- If touching configuration, confirm it works across all environments.

## Post-Change Checklist

- Code compiles / passes linter with no new warnings.
- Tests pass — including any new tests added.
- No unintended side effects on existing functionality.
- Naming and structure remain consistent with project conventions.
- Any pattern deviation is documented in `memory/decisions.md`.
- Memory files updated if new patterns or decisions were made.
