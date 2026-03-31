# Checklist: Pre-Review

Run through this before requesting code review from a teammate.

## Diff Quality

- [ ] The PR has a single, focused purpose — not a mix of unrelated changes.
- [ ] PR title follows convention: `<type>: <short description>`.
- [ ] PR description explains: what changed, why, and how to test.
- [ ] Diff is minimal — no formatting-only changes mixed with logic changes.
- [ ] No files included that shouldn't be (build artifacts, IDE config, lock file churn without dependency changes).

## Code Quality

- [ ] All items from `checklists/pre-commit.md` are satisfied.
- [ ] No anti-patterns from `anti-patterns/general.md` are present.
- [ ] New code follows patterns documented in `memory/learned-patterns.md`.
- [ ] No dead code or unused functions introduced.

## Testing

- [ ] New logic has tests — happy path and failure cases.
- [ ] Tests are deterministic (no time-dependent, order-dependent, or network-dependent tests).
- [ ] Coverage remains at the enforced project threshold (100% global).
- [ ] CI pipeline passes (or expected to pass based on local test run).

## Security

- [ ] No secrets, credentials, or PII in the diff.
- [ ] User input is validated and sanitized.
- [ ] No new overly permissive access policies (IAM, CORS, file permissions).
- [ ] No SQL injection, command injection, or XSS vectors introduced.

## Documentation

- [ ] API changes are reflected in documentation / OpenAPI spec.
- [ ] Breaking changes are called out in the PR description.
- [ ] Migration steps documented if the change requires them.

## Architecture

- [ ] No circular dependencies introduced.
- [ ] New modules/files follow the existing project structure.
- [ ] If a new pattern is introduced, it's documented in `memory/learned-patterns.md` or `memory/decisions.md`.

## Deployment

- [ ] No environment-specific hardcoding — works in all environments.
- [ ] Feature flags or gradual rollout considered for risky changes.
- [ ] Backward compatibility maintained (or migration plan documented).
- [ ] Configuration changes are backward-compatible (new keys have defaults).
