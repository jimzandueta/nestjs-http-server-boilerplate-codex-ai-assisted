# Code Quality Instructions

These standards apply to all code regardless of language or framework. They complement `RULES.md` with deeper guidance on quality dimensions.

## Input Validation

- Validate all external input at the system boundary: API endpoints, CLI arguments, file reads, message consumers.
- Reject invalid input early with clear error messages — don't let bad data propagate.
- Internal function calls between trusted modules do NOT need defensive validation.
- Use allow-lists over deny-lists for input validation when possible.

## Error Handling

- Every operation that can fail must have explicit error handling.
- Never swallow errors silently (`catch {}` with no action).
- Errors must propagate with enough context to diagnose: what operation failed, what input caused it, what the caller should do.
- Use typed/custom errors for domain-specific failure modes — don't overload generic error types.
- Recovery logic belongs at the boundary (controller, handler, CLI entrypoint) — not deep in business logic.

## Logging

- Use structured logging (key-value pairs) — not string interpolation.
- Every log entry must include: timestamp, level, message, and a correlation ID (request ID, trace ID, etc.).
- Log at appropriate levels:
  - `ERROR`: Something failed that needs attention.
  - `WARN`: Something unexpected that didn't fail but might indicate a problem.
  - `INFO`: Significant business events (request received, job completed).
  - `DEBUG`: Diagnostic detail for troubleshooting (disabled in production).
- Never log secrets, tokens, passwords, or PII.

## Testing

- **Minimum coverage**: Every new function/method gets at least one happy-path test and one failure-case test.
- **Test naming**: Describe the behavior, not the implementation — `should return 404 when user not found` > `testGetUser`.
- **Test isolation**: Tests must not depend on execution order, shared mutable state, or external services.
- **Test data**: Use factories or builders for test data — avoid hardcoded magic values.
- **Flaky tests**: A flaky test is a bug. Fix or quarantine immediately — never ignore.

## Security

- Never hardcode secrets — use environment variables or secret managers.
- Sanitize all user input before using in queries, commands, or rendered output.
- Use parameterized queries for database operations — never string concatenation.
- Apply least-privilege for service accounts, API keys, and IAM roles.
- Keep dependencies updated — monitor for known vulnerabilities.
- HTTPS/TLS for all external communication.

## Performance

- Don't optimize prematurely — measure first, then optimize the bottleneck.
- Avoid N+1 query patterns — batch database calls where possible.
- Use pagination for list endpoints — never return unbounded result sets.
- Cache expensive computations at the appropriate layer (in-memory, distributed, CDN).
- Set timeouts on all external calls (HTTP, database, message queues).

## Documentation

- READMEs must include: what the project does, how to set it up, how to run it, how to test it.
- API endpoints must have request/response examples.
- Complex algorithms must have inline comments explaining the approach.
- Keep documentation next to the code it describes — not in a separate wiki.
