# Project Facts

> This file is auto-populated as the agent learns about the project.
> Update sections in-place when facts change. See `instructions/memory.md` for write rules.
> Keep this file focused on stable current-state facts, not historical decision logs.

## Stack

- Language: TypeScript 5.x
- Runtime: Node.js 20+
- Framework: NestJS HTTP server with Express platform adapter
- Test framework: Jest with ts-jest
- HTTP layer: native `fetch` via Node.js runtime
- Package manager: npm

## Structure

- `src/` — application source code
- `src/app.module.ts` — root Nest module
- `src/main.ts` — Nest HTTP bootstrap entrypoint
- `src/common/` — cross-cutting infrastructure (config, logging, shared errors, shared HTTP)
- `src/clients/` — external API client implementations and provider modules
- `src/integrations/` — compatibility wrappers over client modules/types
- `src/modules/` — business feature modules
- `src/http/` — shared HTTP controllers/modules (for example, health checks)
- `src/errors/` — global exception filters
- `dist/` — compiled build output

## Conventions

- Naming: kebab-case for directories, Nest-style dotted suffixes for module/client files, PascalCase for classes/types, camelCase for functions/variables
- Tests: co-located `*.spec.ts` files under `src/`
- Exports: barrel exports through `index.ts` files
- Configuration: bootstrap settings come from validated `HOST`, `PORT`, `NODE_ENV`, `LOG_LEVEL`
- Configuration: client settings are injected via constructor options, not hardcoded in consumers
- Error handling: external/public API errors are translated by global filters in `src/errors/`
- Logging: application logs are structured JSON through `AppLoggerService`
- Open-source hygiene: root includes `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`
- Canonical baseline source: `.codex/overrides/project-baseline.md`

## Environments

- Local development uses Node.js 20+ and npm
- Runtime settings are provided by environment variables and validated at startup

## Dependencies

- Lock file: `package-lock.json`
- Runtime dependencies: `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`, `reflect-metadata`, `rxjs`
- Dev dependencies: `typescript`, `tsx`, `jest`, `ts-jest`, `@types/jest`, `@types/node`
