# Skill: Refactor

## Use When

- Restructuring code without changing external behavior.
- Extracting reusable modules or functions from duplicated code.
- Simplifying complex logic or reducing cyclomatic complexity.
- Migrating to a new pattern or convention.
- Addressing tech debt identified during code review.

## Workflow

1. **Define the goal**: What specific improvement does this refactor achieve? (Better readability, less duplication, clearer interfaces, improved testability.)
2. **Ensure test coverage**: Before changing anything, confirm existing tests cover the code being refactored. Add tests first if coverage is insufficient.
3. **Check memory**: Read `memory/learned-patterns.md` and `memory/decisions.md` for context on why the code is structured this way. There may be a reason.
4. **Plan the refactor**: List files to change. Identify the transformation (extract function, move module, rename, simplify conditional, etc.). Keep changes to one transformation type per PR.
5. **Apply incrementally**: Make small, verifiable steps. Run tests after each step. If tests fail, revert the last step.
6. **Verify behavior preservation**: After the refactor, the test suite must produce identical results. No behavior change is allowed unless explicitly documented.
7. **Run checklists**: Complete `checklists/pre-commit.md`.
8. **Update memory**: Document the new pattern in `memory/learned-patterns.md`. If the refactor represents a decision, add an ADR to `memory/decisions.md`.

## Common Refactoring Operations

| Operation | When | Risk |
|---|---|---|
| **Extract function** | Logic block is reused or too long | Low — tests catch regressions |
| **Extract module** | File does too many things | Medium — import paths change |
| **Rename** | Name is misleading or doesn't follow convention | Low — find-and-replace |
| **Inline** | Abstraction adds complexity without value | Low — removes indirection |
| **Move file** | File is in the wrong directory | Medium — import paths change |
| **Simplify conditional** | Deep nesting or complex boolean logic | Medium — logic can be subtle |
| **Replace algorithm** | Better approach exists for the same problem | High — must prove equivalence |

## Rules

- **No behavior changes**: A refactor PR must not change what the code does — only how it's structured.
- **Tests first**: If the code lacks tests, add them before refactoring. Never refactor untested code.
- **One transformation per PR**: Don't mix extract + rename + move in a single PR.
- **Check for dependents**: Before renaming or moving, find all callers/importers.
- **Preserve the public interface**: Internal restructuring is fine; changing function signatures requires a separate task.
- **Don't refactor during a bug fix**: Fix the bug first. Refactor afterward in a separate PR.

## Done

- All existing tests pass — no behavior change.
- Code is measurably simpler (fewer lines, less duplication, lower complexity, clearer interfaces).
- `checklists/pre-commit.md` completed.
- New pattern documented in `memory/learned-patterns.md`.
- No anti-patterns from `anti-patterns/general.md` introduced.
