# Contributing Guide

Thanks for contributing.

## Development setup

1. Install dependencies:

```bash
npm install
```

2. Run checks locally before opening a PR:

```bash
npm run check
npm run build
npm test -- --coverage
```

## Contribution standards

- Keep changes scoped to one concern per PR.
- Add or update tests for every behavior change.
- Keep coverage at 100% (statements, branches, functions, lines).
- Do not commit secrets or environment-specific values.
- Follow existing module boundaries under `src/common`, `src/clients`, `src/modules`, and `src/http`.

## Pull request checklist

- [ ] Code compiles (`npm run check`)
- [ ] Build passes (`npm run build`)
- [ ] Tests pass with coverage (`npm test -- --coverage`)
- [ ] README/docs updated when behavior changes
- [ ] No unrelated refactors included

## Reporting issues

When reporting a bug, include:

- Reproduction steps
- Expected behavior
- Actual behavior
- Environment details (Node version, OS)
- Logs or stack traces when available
