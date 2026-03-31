# Checklist: New Service / Module

Run through this when creating a new service, module, or major component.

## Planning

- [ ] Purpose is defined — what problem does this service/module solve?
- [ ] Decision recorded in `memory/decisions.md` (if choosing between approaches).
- [ ] Check existing code for similar functionality — avoid duplication.
- [ ] Dependencies identified — what does this need, and what depends on it?

## Structure

- [ ] Service/module placed in the correct directory per project conventions.
- [ ] File and directory naming follows project conventions.
- [ ] Entry point is clear (index file, main module export).
- [ ] Public interface is minimal — expose only what consumers need.
- [ ] Internal implementation details are not exported.

## Configuration

- [ ] All configurable values are externalized (no hardcoded URLs, ports, credentials).
- [ ] New config keys added to `.env.example` with placeholder values.
- [ ] Config is validated at startup — missing required values fail fast.

## Error Handling

- [ ] Domain-specific error types defined for this module's failure modes.
- [ ] Error handling follows the project's layered strategy (see `patterns/error-handling.md`).
- [ ] External dependencies have timeout and retry policies.

## Testing

- [ ] Unit tests for core business logic.
- [ ] Integration test for the primary happy path with real collaborators.
- [ ] Test data uses factories/builders — no hardcoded magic values.
- [ ] Test file placement follows project convention (co-located or mirrored).
- [ ] Changes do not reduce enforced global coverage threshold (100%).

## Documentation

- [ ] Module has a README or top-level comment explaining: purpose, usage, key interfaces.
- [ ] Public functions/methods have at minimum a one-line description.
- [ ] Any complex algorithms have inline comments explaining the approach.

## Dependencies

- [ ] No unnecessary new dependencies — stdlib and existing libraries checked first.
- [ ] Any new dependencies documented in `memory/decisions.md` with rationale.
- [ ] No circular dependencies introduced.

## Observability

- [ ] Logging follows project conventions (structured, appropriate levels).
- [ ] Key operations emit logs with correlation IDs.
- [ ] Error paths log enough context to diagnose without code access.

## Memory

- [ ] New module structure recorded in `memory/project-facts.md`.
- [ ] Any new patterns discovered during creation appended to `memory/learned-patterns.md`.
