# Pattern: Configuration Management

## Principles

- Configuration is everything that varies between environments — it must be externalized from code.
- There is exactly one way to configure each setting — no ambiguity about which source wins.
- Configuration errors must fail fast at startup, not at runtime when the value is first used.

## Configuration Hierarchy

Ordered by precedence (highest wins):

1. **Environment variables** — for secrets and environment-specific values.
2. **Config files** — for structured, non-secret settings (`.env`, `config.yaml`, `appsettings.json`).
3. **Defaults in code** — for values that rarely change and are safe to hardcode.

## Environment Variables

- Use `UPPER_SNAKE_CASE` naming.
- Prefix with the project or service name to avoid collisions: `{{PROJECT}}_DATABASE_URL`.
- Required variables must be validated at startup — fail immediately if missing.
- Never log or expose environment variable values (they often contain secrets).

## Config Files

- Use `.env` files for local development only — never commit `.env` to source control.
- Commit a `.env.example` with all variable names and placeholder values (no real secrets).
- Use a structured format (YAML, JSON, TOML) for complex configuration.
- Validate config schema at startup — reject malformed config immediately.

## Secret Management

| Approach | Use When |
|---|---|
| Environment variables | Simple secrets in container/serverless environments |
| Secret manager (AWS Secrets Manager, Vault, etc.) | Rotatable secrets, shared across services |
| Parameter store (AWS SSM, etc.) | Non-secret config that varies by environment |
| Encrypted config files | Rarely — only when no secret manager is available |

**Never hardcode secrets in source code, config files committed to git, or CI/CD pipeline definitions.**

## Configuration Patterns

### Validate at Startup

```
// Pseudocode
function loadConfig():
  config = {
    databaseUrl: requireEnv("DATABASE_URL"),
    port: parseInt(getEnv("PORT", "3000")),
    logLevel: getEnv("LOG_LEVEL", "info"),
  }
  validate(config)  // throws if invalid
  return freeze(config)  // immutable after load
```

### Single Source of Truth

- Load configuration once at startup into an immutable config object.
- Pass the config object via dependency injection — don't access `process.env` or `os.environ` deep in business logic.
- This makes config testable (inject test config) and discoverable (one place to look).

### Environment Parity

- Dev, staging, and production should use the same configuration shape — only values differ.
- If a config key exists in production, it must exist in all environments (even if the value is different).
- Use `.env.example` as the canonical list of all configuration keys.

## Repository Baseline (This Project)

- App runtime config is loaded through `AppConfigService` in `src/common/config/`.
- Required keys are `HOST`, `PORT`, `NODE_ENV`, and `LOG_LEVEL`.
- Configuration is validated during bootstrap; invalid values abort startup.
- Consumers receive config via DI instead of reading `process.env` directly in business logic.

## What to Document in Memory

Record the project's configuration strategy in `memory/project-facts.md` under **Conventions**: what config format is used, where secrets come from, and how environments are differentiated.

## Rule

All configuration that varies between environments must be externalized. Required config must be validated at startup. Secrets must never be committed to source control.
