# Global Instructions

These conventions apply to all code in this project regardless of language or framework.

## Code Style

- Match the existing style of the file and surrounding code.
- Use consistent indentation — tabs or spaces per project convention (check `memory/project-facts.md`).
- One concept per file — don't mix unrelated logic.
- Keep functions short — if it needs a comment explaining a section, extract that section.
- Prefer descriptive names over comments. `calculateMonthlyRevenue()` > `calc()` + comment.

## File Organization

- Group related files by feature or domain, not by type (prefer `users/controller.ts` over `controllers/users.ts`) unless the project already uses type-based grouping.
- Keep test files co-located with source files or in a mirrored `__tests__/` directory — match existing project convention.
- Configuration files live at the project root or in a dedicated `config/` directory.

## Imports and Dependencies

- Order imports: stdlib/built-in → external packages → internal modules.
- Remove unused imports.
- Avoid circular dependencies — if A imports B, B must not import A (directly or transitively).
- Pin dependency versions in lock files — never use floating ranges in production.

## Functions and Methods

- Prefer pure functions where possible — same input, same output, no side effects.
- Limit function parameters to 3-4. Use an options/config object for more.
- Return early for guard clauses — avoid deep nesting.
- Avoid boolean parameters that change function behavior — use separate functions or an enum.

## Comments

- Don't comment *what* — the code shows that. Comment *why* when the reason isn't obvious.
- Use `TODO:` for known debt with a brief description. Never leave bare `TODO` without context.
- Use `FIXME:` for known bugs that need attention.
- Remove commented-out code before committing.

## Git Practices

- Commit messages: `<type>: <short description>` (e.g., `feat: add user authentication`).
- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `ci`.
- One logical change per commit — don't bundle unrelated changes.
- Never commit generated files, build artifacts, or secrets.
