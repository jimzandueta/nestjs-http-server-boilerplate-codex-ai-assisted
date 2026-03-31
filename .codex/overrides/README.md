# Overrides

This directory is for project-specific overrides that extend or modify the generic template's defaults.

## When to Use Overrides

- The project needs a rule that contradicts or extends a generic rule.
- A stack-specific convention should be documented but doesn't belong in the generic template.
- A team agreement overrides a template default.

## How to Create an Override

1. Create a new `.md` file in this directory named after the topic: `overrides/testing.md`, `overrides/naming.md`, etc.
2. State which generic file it overrides and what changes.
3. Record the override decision in `memory/decisions.md`.

## Override Precedence

When a conflict exists between the generic template and an override:

1. **Override file** wins for the specific topic it covers.
2. **`memory/project-facts.md`** wins for project-specific conventions.
3. **Generic template** applies for everything else.

## Example Override

```markdown
# Override: Testing Convention

**Overrides**: `patterns/testing.md`

**Change**: Tests use `*.test.ts` suffix instead of `*.spec.ts`.

**Reason**: Team convention established before adopting this template. Changing all existing tests is not worth the churn.
```

## Current Overrides

- `project-baseline.md` — canonical repository baseline for stack, structure, configuration, logging, testing, and open-source policy.
