# Prompt: New Feature

## Inputs

- Feature description: {{FEATURE_DESCRIPTION}}
- Affected area(s): {{AFFECTED_AREA}} (e.g., API, UI, data layer, infra)
- Acceptance criteria: {{ACCEPTANCE_CRITERIA}}
- Dependencies: {{DEPENDENCIES}} (new libraries, external services, etc.)
- Constraints: {{CONSTRAINTS}} (performance, backward compatibility, etc.)

## Instructions

- Follow `.codex-generic/RULES.md`.
- Read `memory/project-facts.md` for project structure and conventions.
- Read `memory/learned-patterns.md` for existing patterns to follow.
- Find the nearest similar feature in the codebase and replicate its structure.
- List all files to create or modify before making any changes.
- Write tests: at minimum one happy-path and one failure-case test.
- Handle errors explicitly — follow `patterns/error-handling.md`.
- Validate external input at the boundary.
- Run `checklists/pre-commit.md` before finishing.
- Update memory files if new patterns or decisions emerge.

## Patterns to Consult

- `patterns/repo-structure.md` — where to place new files
- `patterns/naming.md` — naming conventions
- `patterns/error-handling.md` — error handling strategy
- `patterns/testing.md` — testing approach
- `patterns/configuration.md` — if new config is needed
- `patterns/dependency-management.md` — if new dependencies are needed
