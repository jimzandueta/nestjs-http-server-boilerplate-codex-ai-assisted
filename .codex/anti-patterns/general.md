# Anti-Patterns

Avoid these patterns. This list is checked on every task via `always_check_anti_patterns` in MANIFEST.

## Self-Evolution

This file is a living document. When you encounter a new anti-pattern during code review, debugging, or development:

1. Add it to the appropriate section below with the next sequential number.
2. Include: what the anti-pattern is, why it's harmful, and what to do instead.
3. If the anti-pattern relates to a learned pattern, cross-reference the LP number from `memory/learned-patterns.md`.

---

## Code Quality

1. **Silent error swallowing**: `catch (e) {}` with no logging or handling — hides failures, makes debugging impossible. Always log or rethrow.
2. **God functions**: Functions longer than ~50 lines doing multiple things — extract into focused, testable units.
3. **Magic numbers/strings**: Hardcoded values without names — use named constants with descriptive names.
4. **Copy-paste duplication**: Same logic in 3+ places — extract to a shared function or module.
5. **Premature abstraction**: Creating generic utilities for one-time use — wait until you have 3 concrete cases.
6. **Boolean trap**: Functions with boolean parameters that switch behavior — use separate functions or an options object.
7. **Stringly-typed code**: Using strings where enums/types would provide safety — use the type system.
8. **Deep nesting**: More than 3 levels of indentation — use early returns, extract functions, or invert conditions.

## Architecture

9. **Circular dependencies**: Module A imports B which imports A — restructure to break the cycle.
10. **Leaky abstractions**: Internal implementation details exposed through public interfaces — encapsulate properly.
11. **God class/module**: One file doing everything — split by responsibility.
12. **Shared mutable state**: Global variables modified by multiple consumers — use dependency injection and immutable data.
13. **Over-engineering**: Designing for hypothetical future requirements — solve the current problem simply.
14. **Under-engineering**: No error handling, no validation, no testing — minimum quality standards exist for a reason.

## Testing

15. **Testing implementation, not behavior**: Asserting on internal method calls instead of observable outcomes — test what, not how.
16. **No failure-case tests**: Only testing the happy path — test what happens when things go wrong.
17. **Shared mutable test state**: Tests that depend on execution order or share objects — isolate each test.
18. **Ignoring flaky tests**: Leaving intermittent failures unchecked — quarantine and fix immediately.
19. **Coverage gaming**: Writing low-value tests only to satisfy coverage targets. This repository enforces 100% coverage, but assertions must verify behavior, not just execute lines.

## Security

20. **Hardcoded secrets**: Credentials, tokens, or API keys in source code — use environment variables or secret managers.
21. **SQL/command injection**: String concatenation in queries or shell commands — use parameterized queries and safe APIs.
22. **Missing input validation**: Trusting external input without verification — validate at the boundary.
23. **Overly permissive access**: Wildcard IAM policies, `chmod 777`, admin-level API keys — apply least privilege.
24. **Logging sensitive data**: Printing tokens, passwords, or PII in logs — mask or omit sensitive fields.

## Process

25. **Large, unfocused PRs**: Mixing refactoring, bug fixes, and new features in one PR — one concern per PR.
26. **Undocumented decisions**: Making architectural choices without recording the rationale — write an ADR in `memory/decisions.md`.
27. **Ignoring existing patterns**: Inventing a new approach when the codebase already has a working convention — check `memory/learned-patterns.md` first.
28. **Skipping checklists**: Bypassing pre-commit or pre-review checks — the checklists exist to catch common mistakes.
