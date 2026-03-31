# Skill: New Feature

## Use When

- Adding a new feature, endpoint, module, or capability.
- Extending existing functionality with new behavior.
- Implementing a user story or feature request.

## Workflow

1. **Understand the requirement**: Clarify what the feature does, who uses it, and acceptance criteria.
2. **Check memory**: Read `memory/project-facts.md` for project structure and conventions. Read `memory/learned-patterns.md` for existing patterns to follow.
3. **Survey existing code**: Find the nearest similar feature in the codebase. Replicate its structure, naming, and patterns.
4. **Plan the change**: List the files to create or modify. Estimate the scope of impact.
5. **Implement**: Follow existing patterns. Keep the interface minimal. Handle errors explicitly.
6. **Write tests**: At minimum — one happy-path test, one failure-case test.
7. **Run checklists**: Complete `checklists/pre-commit.md` before committing.
8. **Update memory**: If new patterns emerged, append to `memory/learned-patterns.md`. If decisions were made, append to `memory/decisions.md`.

## Rules

- Never add a feature without understanding its impact on existing code.
- Reuse existing utilities, patterns, and abstractions before creating new ones.
- New public interfaces must have at minimum a one-line description.
- New dependencies require an ADR entry in `memory/decisions.md`.
- Keep the diff focused — no unrelated refactoring in a feature PR.
- Follow the project's naming conventions (check `memory/project-facts.md`).
- Validate external input at the boundary. Trust internal module calls.

## Done

- Feature works as specified.
- Tests pass — happy path and failure cases.
- `checklists/pre-commit.md` completed.
- Memory files updated if new patterns or decisions were made.
- No anti-patterns from `anti-patterns/general.md` introduced.
