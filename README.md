# NestJS Public API Boilerplate

A Nest-ready TypeScript scaffold for wrapping public HTTP APIs with a reusable client layer, typed errors, integration modules, timeout handling, retry support, and co-located Jest tests.

## Open Source

- License: [MIT](./LICENSE)
- Contributing: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Code of Conduct: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- Security policy: [SECURITY.md](./SECURITY.md)

## Built with `.codex`

This project was scaffolded with a custom local `.codex/` knowledge base designed to help Codex code more consistently and with better architectural discipline. It includes detailed artifacts such as rules, manifests, decisions, patterns, prompts, checklists, and project memory so generated code follows a stronger structure instead of relying on one-off guesses.

## What is included

- A reusable `HttpClient` built on the Node.js `fetch` API
- A client implementation under `src/clients/json-placeholder` and compatibility exports under `src/integrations/json-placeholder`
- Runtime configuration (`HOST`, `PORT`, `NODE_ENV`, `LOG_LEVEL`) under `src/common/config`
- Structured JSON logger under `src/common/logging`
- Typed error classes for configuration, request, response, and input validation failures
- A global `PublicApiExceptionFilter` under `src/errors`
- A shared HTTP `HealthController` under `src/http`
- A root `AppModule` plus working `common/`, `clients/`, `integrations/`, `http/`, and `modules/` boundaries
- Strict TypeScript configuration and Jest-based unit tests

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Setup

```bash
npm install
```

## Scripts

```bash
npm run check
npm run build
npm run start
npm run start:dev
npm test
```

## Run locally

```bash
npm install
npm run start:dev
```

The server listens on `http://localhost:3000`.

Supported configuration variables:

- `HOST` (default: `127.0.0.1`)
- `PORT` (default: `3000`)
- `NODE_ENV` (default: `development`)
- `LOG_LEVEL` (default: `log`, allowed: `error`, `warn`, `log`, `debug`, `verbose`)

## Test with Postman

Send a `GET` request to:

```text
http://localhost:3000/posts/1
```

The route proxies the request through the `JsonPlaceholderClient` integration and returns the upstream post payload.

Health route:

```text
http://localhost:3000/health
```

## Project layout

```text
src/
  app.module.ts              Root Nest module
  clients/
    json-placeholder/        Client implementation and Nest provider module
  common/
    config/                  App config module and validation
    errors/                  Typed error classes
    http/                    Reusable fetch-based HTTP client
    logging/                 Structured logger module/service
  errors/                    Global API exception filters
  http/                      Shared HTTP controllers/modules
  integrations/
    json-placeholder/        Compatibility exports that point to clients/
  modules/
    posts/                   Example HTTP feature module
```

## Adapting this boilerplate

1. Rename the package in `package.json`.
2. Replace `JsonPlaceholderClient` with your real integration modules and adapters.
3. Add feature modules under `src/modules/` as business capabilities emerge.
4. Keep runtime configuration injectable instead of hardcoding URLs or keys.
5. Add response validation for each API contract you depend on.
