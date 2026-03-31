# Checklist: Pre-Commit

Run through this before committing code.

## Code

- [ ] Code compiles / linter passes with no new warnings.
- [ ] No commented-out code left in the diff.
- [ ] No `TODO` or `FIXME` added without a description.
- [ ] No hardcoded secrets, credentials, or PII.
- [ ] No debug statements left in (console.log, print, debugger).
- [ ] Import order follows project convention (stdlib → external → internal).
- [ ] Unused imports removed.

## Naming & Style

- [ ] Variable, function, and file names follow project conventions (see `memory/project-facts.md`).
- [ ] New files are placed in the correct directory per project structure.
- [ ] Code style matches surrounding code.

## Error Handling

- [ ] New error paths have explicit handling — no silent catches.
- [ ] Error messages include context: what failed, why, what to do.

## Tests

- [ ] New logic has at least one happy-path test.
- [ ] New logic has at least one failure-case test.
- [ ] All existing tests still pass.
- [ ] Coverage remains at the enforced project threshold (100% global).
- [ ] No flaky tests introduced.

## Configuration

- [ ] No environment-specific values hardcoded in source code.
- [ ] New config keys are documented in `.env.example` (if applicable).
- [ ] Required config is validated at startup.

## Dependencies

- [ ] No new dependencies added without documented rationale.
- [ ] Lock file is up to date and committed.
- [ ] No known vulnerabilities in new dependencies.

## Documentation

- [ ] Public APIs have at minimum a one-line description.
- [ ] Complex logic has a comment explaining *why*, not *what*.
- [ ] README updated if behavior or setup steps changed.

## Memory

- [ ] If a new pattern was established, it's appended to `memory/learned-patterns.md`.
- [ ] If a decision was made, it's appended to `memory/decisions.md`.
- [ ] If project metadata changed, `memory/project-facts.md` is updated.
