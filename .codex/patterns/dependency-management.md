# Pattern: Dependency Management

## Principles

- Every dependency is a liability — it adds maintenance burden, security surface, and upgrade risk.
- Pin versions explicitly — reproducible builds are non-negotiable.
- Audit regularly — known vulnerabilities in dependencies are your vulnerabilities.

## Adding a Dependency

Before introducing a new dependency, answer these questions:

1. **Is it necessary?** Could this be solved with stdlib or a few lines of code?
2. **Is it maintained?** Check: last release date, open issues, bus factor (single maintainer?).
3. **Is it secure?** Check for known CVEs using `npm audit`, `pip audit`, `cargo audit`, etc.
4. **Is it lightweight?** Does it pull in a large transitive dependency tree?
5. **Is there a standard?** Does the team already use a library for this category?

If you add a dependency, record the rationale in `memory/decisions.md`.

## Version Pinning

| Strategy | File | When |
|---|---|---|
| **Exact pin** | Lock file (`package-lock.json`, `poetry.lock`, etc.) | Always — commit lock files |
| **Range** | Manifest (`package.json`, `pyproject.toml`, etc.) | Allowed for non-breaking ranges (e.g., `^2.1.0`) |
| **Floating** (`*`, `latest`) | Never | Never — non-reproducible builds |

### Lock File Rules

- **Always commit lock files** — they guarantee reproducible installs across environments and CI.
- Run `npm ci` / `pip install --require-hashes` / equivalent in CI — not `npm install`.
- Review lock file diffs in PRs — they show exactly what changed.

## Updating Dependencies

- **Routine updates**: Monthly cadence for patch/minor versions. Run the package manager's audit and update commands.
- **Security patches**: Apply immediately — don't wait for the next routine update.
- **Major version upgrades**: Treat as a task — read the changelog, check for breaking changes, test thoroughly, document in `memory/decisions.md`.

## Transitive Dependencies

- Be aware of your transitive dependency tree (`npm ls`, `pip show --verbose`, `cargo tree`).
- If a transitive dependency has a vulnerability, update the direct dependency that pulls it in.
- If the direct dependency hasn't fixed it, consider alternatives or pinning the transitive dependency (with a `TODO` for removal).

## Dependency Categories

| Category | Examples | Guidance |
|---|---|---|
| **Runtime** | Express, SQLAlchemy, Serde | Pin carefully — these run in production |
| **Dev** | Jest, Pytest, ESLint | Keep in devDependencies — never ship to production |
| **Build** | Webpack, esbuild, tsc | Pin — build reproducibility matters |
| **Optional** | Image processing, PDF generation | Load lazily, document the requirement |

## Anti-Patterns

- Installing a large framework for a single utility function.
- Having two libraries that do the same thing (e.g., `axios` and `node-fetch`).
- Not reviewing lock file diffs — allows unintended transitive changes.
- Using `--no-save` or `--ignore-lockfile` flags in CI.
- Copying source code from a dependency instead of importing it (loses update path).

## Rule

Every new dependency must be justified. Lock files must be committed. Dependencies must be audited for known vulnerabilities before release. Major version upgrades are documented in `memory/decisions.md`.
