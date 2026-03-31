# Pattern: Testing

## Principles

- Tests are documentation — they describe what the system does.
- Tests give confidence to change code — untested code is risky code.
- Tests must be fast, isolated, and deterministic.

## Testing Pyramid

| Level | Scope | Speed | Count |
|---|---|---|---|
| **Unit** | Single function/class, mocked dependencies | Fast (<100ms each) | Many |
| **Integration** | Multiple components, real collaborators | Medium (<5s each) | Moderate |
| **E2E** | Full system through external interfaces | Slow (<30s each) | Few |

Invest most effort in unit tests. Use integration tests for critical paths. Use E2E tests sparingly for smoke/acceptance.

## Test Structure

Follow the **Arrange → Act → Assert** (AAA) pattern:

```
test("should return user when valid ID is provided", () => {
  // Arrange — set up test data and dependencies
  const mockRepo = createMockUserRepo({ id: "123", name: "Alice" })
  const service = new UserService(mockRepo)

  // Act — execute the behavior under test
  const result = service.getById("123")

  // Assert — verify the outcome
  expect(result.name).toBe("Alice")
})
```

## Naming Convention

Test names should describe **behavior**, not implementation:

```
Good: "should return 404 when user does not exist"
Good: "should retry up to 3 times on transient failure"
Bad:  "testGetUser"
Bad:  "test_1"
```

## What to Test

- **Happy path**: The expected successful behavior.
- **Edge cases**: Empty input, null, boundary values, maximum sizes.
- **Failure cases**: Invalid input, missing dependencies, timeout scenarios.
- **Security-relevant paths**: Authentication, authorization, input validation.

## What NOT to Test

- Third-party library internals — trust them, mock them.
- Private implementation details — test through the public interface.
- Trivial getters/setters with no logic.
- Framework boilerplate (DI wiring, route registration) — unless it has custom logic.

## Test Data

- Use **factories or builders** for test data — avoid hardcoding.
- Keep test data minimal — only set the fields relevant to the test.
- Use descriptive variable names: `expiredToken`, `adminUser`, `invalidEmail`.

## Mocking Guidelines

- Mock **external boundaries** (databases, APIs, file system) — not internal collaborators.
- Prefer fakes (in-memory implementations) over mocks when the interface is complex.
- Verify mock interactions only when the **side effect IS the behavior** (e.g., "should send email on signup").
- Reset mocks between tests to prevent leakage.

## Flaky Test Policy

A flaky test (passes sometimes, fails sometimes) is a bug:

1. Quarantine immediately — move to a skipped/pending suite.
2. File a task to investigate.
3. Fix the root cause (usually: shared state, timing dependency, or non-deterministic data).
4. Re-enable only after the fix is verified.

Never ignore flaky tests — they erode trust in the entire test suite.

## Repository Baseline (This Project)

- Test runner is Jest with `ts-jest`.
- Test files are co-located with source using `*.spec.ts`.
- Coverage threshold is enforced at 100% for statements, branches, functions, and lines.
- Meeting coverage threshold does not replace meaningful assertions on behavior.

## Rule

Every new function or method must have at minimum one happy-path test and one failure-case test. Test names must describe the expected behavior. Tests must be isolated and deterministic. In this repository, do not merge changes that reduce enforced 100% coverage.
