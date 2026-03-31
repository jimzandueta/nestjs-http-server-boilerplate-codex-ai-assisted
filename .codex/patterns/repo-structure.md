# Pattern: Repository Structure

## Principles

- **Separation of concerns**: Source code, tests, configuration, infrastructure, and documentation each have a clear home.
- **Predictable discovery**: A new team member should find any file within 3 directory levels.
- **Feature cohesion**: Group by domain/feature first, then by technical role if the project is large enough.

## Recommended Layout

Adapt this to your project's stack. The key is consistency, not this exact structure.

```text
{{project}}/
  src/                    ← application source code
    {{feature}}/          ← feature or domain modules
      index.*             ← public interface / barrel export
      *.service.*         ← business logic
      *.controller.*      ← request handling (API, CLI, event)
      *.repository.*      ← data access
      *.test.*            ← co-located tests (or use __tests__/)
  config/                 ← environment and app configuration
  scripts/                ← build, deploy, and utility scripts
  infra/                  ← infrastructure as code (if applicable)
  docs/                   ← project documentation
  .github/                ← CI/CD workflows
```

## Repository Baseline (This Project)

The active project baseline in `.codex/overrides/project-baseline.md` is a NestJS HTTP layout:

```text
src/
  main.ts
  app.module.ts
  common/
    config/
    logging/
    errors/
    http/
  clients/
  integrations/
  modules/
  http/
  errors/
```

## Conventions

- **Entry point**: A single clear entry point at `src/main.*` or `src/index.*`.
- **Barrel exports**: Feature directories expose a public API via `index.*` — consumers import from the barrel, not deep paths.
- **Test placement**: Either co-located (`feature/thing.test.ts`) or mirrored (`__tests__/feature/thing.test.ts`). Pick one and stick with it.
- **Generated files**: Build outputs go in a gitignored directory (`dist/`, `build/`, `.build/`). Never commit generated files.
- **Scripts**: Utility scripts live in `scripts/` — never in the project root.

## What to Document in Memory

Use `memory/project-facts.md` for incremental structure changes, not for stable baseline rules already defined in `.codex/overrides/project-baseline.md`.

## Rule

Do not invent new top-level directories without documenting the reason in `memory/decisions.md`. Follow `.codex/overrides/project-baseline.md` when this generic pattern conflicts with current project structure.
