# Pattern: Error Handling

## Principles

- Errors are first-class citizens — handle them explicitly, never ignore them.
- Fail fast at the boundary, recover gracefully at the top.
- Every error must carry enough context to diagnose without reading the source code.

## Error Handling Strategy

### Layer 1: System Boundary (Controllers, Handlers, CLI)

The outermost layer catches errors and translates them for the consumer:

- **API**: Map domain errors to HTTP status codes with structured error bodies.
- **CLI**: Map errors to exit codes and human-readable messages.
- **Event handlers**: Map errors to dead-letter queue routing or retry decisions.

```
// Pseudocode — adapt to your language
try {
  result = service.process(input)
  respond(200, result)
} catch (NotFoundError) {
  respond(404, { error: "Resource not found", id: input.id })
} catch (ValidationError) {
  respond(400, { error: "Invalid input", details: err.fields })
} catch (unknown) {
  log.error("Unhandled error", { operation: "process", input: input.id, error: unknown })
  respond(500, { error: "Internal server error" })
}
```

### Layer 2: Business Logic (Services, Use Cases)

- Throw typed/domain-specific errors — never generic errors.
- Include context: what operation was attempted and what value caused the failure.
- Don't catch errors you can't handle — let them propagate to the boundary.

### Layer 3: Data Access (Repositories, Clients)

- Wrap infrastructure errors in domain errors when the caller shouldn't know about the implementation.
- Add retry logic for transient failures (network timeouts, rate limits) — with exponential backoff and a max retry count.
- Never retry non-idempotent operations without explicit confirmation.

## Repository Baseline (This Project)

- External API client failures should use typed errors from `src/common/errors/`.
- HTTP translation for external failures should happen in `src/errors/` global exception filters.
- Unknown errors should return safe 500 responses with structured logs, without leaking internals.

## Error Message Format

Every error message should answer three questions:

1. **What failed?** — The operation that was attempted.
2. **Why?** — The specific reason for failure.
3. **What now?** — What the caller should do about it.

```
Bad:  "Error occurred"
Good: "Failed to create user 'alice@example.com': email already exists. Use a different email or recover the existing account."
```

## Error Types to Define

At minimum, define these domain error categories:

| Error Type | When | HTTP Equivalent |
|---|---|---|
| `NotFoundError` | Requested resource doesn't exist | 404 |
| `ValidationError` | Input fails validation rules | 400 |
| `ConflictError` | Operation conflicts with current state | 409 |
| `AuthenticationError` | Caller identity not verified | 401 |
| `AuthorizationError` | Caller lacks permission | 403 |
| `ExternalServiceError` | A downstream dependency failed | 502 |
| `RateLimitError` | Too many requests | 429 |

## Anti-Patterns

- **Silent catch**: `catch (e) {}` — hides failures completely.
- **Generic errors**: `throw new Error("failed")` — no context, no type.
- **String errors**: `throw "something went wrong"` — loses stack trace.
- **Logging and rethrowing the same error** at every layer — produces duplicate log noise.
- **Catching too broadly**: `catch (Exception)` at a low level prevents callers from making decisions.

## Rule

Never swallow an error without logging it. Never throw a generic error when a typed error applies. Let errors propagate to the boundary unless you have a specific recovery strategy.
