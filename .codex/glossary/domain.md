# Glossary

> Domain and technical terms used across this template. Add project-specific terms as they are discovered.

| Term | Meaning |
|---|---|
| ADR | Architecture Decision Record — a structured entry documenting a design decision, its context, and consequences |
| Anti-pattern | A common approach that appears helpful but leads to problems — documented to prevent repetition |
| Barrel export | An index file that re-exports the public API of a module, allowing consumers to import from one path |
| Boundary | The edge of a system where external input enters (API controller, CLI handler, event consumer) — where validation and error translation happen |
| CI/CD | Continuous Integration / Continuous Deployment — automated pipeline for building, testing, and deploying code |
| Correlation ID | A unique identifier (request ID, trace ID) propagated through logs to link related operations |
| Domain error | A typed error representing a business-level failure (e.g., `NotFoundError`, `ValidationError`) as opposed to a generic runtime error |
| Factory (test) | A function that creates test data with sensible defaults, allowing tests to only specify fields relevant to the case |
| Feature flag | A configuration toggle that enables or disables a feature at runtime without a deployment |
| Guard clause | An early return at the top of a function that handles edge cases before the main logic — reduces nesting |
| Idempotent | An operation that produces the same result whether executed once or multiple times |
| Lock file | A generated file (`package-lock.json`, `poetry.lock`, etc.) that pins exact dependency versions for reproducible installs |
| MANIFEST | The routing file (`MANIFEST.yaml`) that maps task types and file patterns to relevant knowledge base files |
| Memory file | One of the three self-learning files (`project-facts.md`, `decisions.md`, `learned-patterns.md`) that capture project context |
| N+1 query | A performance anti-pattern where a loop executes one database query per item instead of batching |
| Pure function | A function with no side effects that always returns the same output for the same input |
| Skill | A structured workflow file (`SKILL.md`) that guides a specific type of task (new feature, bug fix, etc.) |
| Tech debt | Code or design choices that trade long-term quality for short-term speed — documented for future resolution |
| Transient failure | A temporary error (network timeout, rate limit) that may succeed on retry — distinguished from permanent failures |
