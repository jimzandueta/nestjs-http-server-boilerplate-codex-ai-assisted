# Pattern: Naming Conventions

## Principles

- Names should be **descriptive**, **consistent**, and **predictable**.
- A name should tell you what something is and does without reading the implementation.
- Follow the dominant convention of the language and project — don't mix styles.

## General Rules

| Element | Convention | Example |
|---|---|---|
| Variables / functions | camelCase or snake_case (match language) | `getUserById`, `get_user_by_id` |
| Classes / types | PascalCase | `UserService`, `PaymentRequest` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT`, `DEFAULT_TIMEOUT_MS` |
| Files (code) | Match language convention | `user-service.ts`, `user_service.py` |
| Files (config) | kebab-case or dot-notation | `app-config.yaml`, `.env.production` |
| Directories | kebab-case | `user-management/`, `data-access/` |
| Database tables | snake_case, plural | `user_accounts`, `order_items` |
| API endpoints | kebab-case, plural nouns | `/api/v1/user-accounts` |
| Environment variables | UPPER_SNAKE_CASE | `DATABASE_URL`, `API_SECRET_KEY` |

## Naming Heuristics

- **Booleans**: Prefix with `is`, `has`, `should`, `can` → `isActive`, `hasPermission`.
- **Functions**: Start with a verb → `createUser`, `validateInput`, `parseResponse`.
- **Collections**: Use plural nouns → `users`, `orderItems`, `pendingTasks`.
- **Handlers/callbacks**: Prefix with `on` or `handle` → `onUserCreated`, `handleError`.
- **Factories**: Prefix with `create` or `build` → `createUserService`, `buildQuery`.
- **Transformers**: Prefix with `to` or `from` → `toJSON`, `fromDTO`.

## What to Avoid

- Single-letter variables (except `i`, `j` in short loops and `e` for errors/events).
- Abbreviations that aren't universally known (`usr` → `user`, `mgr` → `manager`).
- Hungarian notation (`strName`, `intCount`) — the type system handles this.
- Names that differ only in casing (`user` vs `User` in the same scope).
- Generic names: `data`, `info`, `item`, `thing`, `result` without a qualifier.

## What to Document in Memory

When you discover this project's naming conventions, record them in `memory/project-facts.md` under **Conventions**. Include: variable casing, file naming, directory naming, and any project-specific prefixes or suffixes.

## Rule

Match the naming convention already used in the file and surrounding code. If no convention exists, adopt the language standard and document it in `memory/project-facts.md`.
