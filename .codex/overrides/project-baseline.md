# Override: Project Baseline

**Overrides**: generic assumptions implied by `instructions/global.md`, `patterns/repo-structure.md`, and memory-driven discovery.

## Purpose

This file captures the canonical baseline for this repository so a fresh clone starts with known project context without relying on historical memory entries.

## Baseline Stack

- Runtime: Node.js 20+
- Language: TypeScript (strict mode)
- Framework: NestJS HTTP server (Express platform adapter)
- Test runner: Jest (`ts-jest`)
- Build flow: `tsc` via `npm run build`
- Package manager: npm with committed `package-lock.json`

## Baseline Repository Layout

```text
src/
  main.ts                   Nest bootstrap entrypoint
  app.module.ts             Root module composition
  common/                   Cross-cutting infrastructure
    config/                 AppConfigModule/AppConfigService
    logging/                AppLoggerModule/AppLoggerService
    errors/                 Shared typed error classes
    http/                   Reusable fetch-based HTTP client
  clients/                  External API clients and provider modules
  integrations/             Compatibility wrappers over clients/
  modules/                  Business feature modules
  http/                     Shared HTTP module/controllers (e.g. health)
  errors/                   Global exception filters
```

## Baseline Runtime Composition

- Root app bootstrap lives in `src/main.ts`.
- Root module composition lives in `src/app.module.ts`.
- Feature modules live in `src/modules/<feature>/`.
- Shared technical primitives live in `src/common/`.
- External API clients live in `src/clients/`.
- Integration compatibility wrappers live in `src/integrations/`.
- Shared HTTP controllers/modules live in `src/http/`.
- Global exception filters live in `src/errors/`.

## Baseline Configuration and Logging

- Runtime config is loaded once via `AppConfigService` from `HOST`, `PORT`, `NODE_ENV`, `LOG_LEVEL`.
- Config is validated at startup; invalid values fail fast.
- Application logging is structured JSON through `AppLoggerService`.
- Nest bootstrap uses `app.useLogger(...)` with the shared logger.

## Baseline Error Handling

- Domain/client errors stay typed in `src/common/errors/`.
- Boundary translation happens in global filters under `src/errors/`.
- External public API failures must be translated into actionable HTTP responses.

## Baseline Testing Policy

- Coverage target is 100% for statements, branches, functions, and lines.
- Changes that reduce coverage are not accepted.
- New behavior requires test updates in the same change set.
- Coverage quality matters: assertions must verify behavior, not only inflate metrics.

## Baseline Open-Source Policy

- Repository must keep `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` at root.
- Public-facing metadata in `package.json` must stay consistent with project identity.

## Notes for Future Updates

- If architecture conventions change, update this file first.
- Use memory files for task/session history, not for immutable baseline conventions.
