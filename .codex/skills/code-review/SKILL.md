# Skill: Code Review

## Use When

- Reviewing a pull request or code change from a teammate.
- Self-reviewing code before submitting for review.
- Auditing a section of code for quality and security.

## Workflow

1. **Understand the intent**: Read the PR description, linked issue, or commit messages. Understand WHAT the change does and WHY.
2. **Check the diff scope**: Is the PR focused on one concern? Flag if it mixes unrelated changes.
3. **Load context**: Read `memory/project-facts.md` for project conventions. Read `memory/learned-patterns.md` for established patterns. Read `anti-patterns/general.md` for known pitfalls.
4. **Review structure**: Do new files follow the project's directory structure? Are they named correctly?
5. **Review logic**: Is the implementation correct? Are edge cases handled? Is error handling explicit?
6. **Review tests**: Do tests exist for new logic? Do they test behavior, not implementation? Happy path + failure cases?
7. **Review security**: No hardcoded secrets? Input validated? No injection vectors? Least privilege applied?
8. **Review performance**: Any N+1 queries? Unbounded result sets? Missing timeouts on external calls?
9. **Check anti-patterns**: Cross-reference the diff against `anti-patterns/general.md`.
10. **Run pre-review checklist**: Complete `checklists/pre-review.md`.
11. **Provide feedback**: Categorize comments as blocking (must fix), suggestion (should fix), or nit (optional).

## Feedback Categories

| Category | Prefix | Meaning |
|---|---|---|
| **Blocker** | `[BLOCKER]` | Must fix before merge — correctness, security, or data integrity issue |
| **Suggestion** | `[SUGGESTION]` | Should fix — improves quality, maintainability, or follows conventions |
| **Nit** | `[NIT]` | Optional — style preference, minor naming improvement |
| **Question** | `[QUESTION]` | Clarification needed — helps reviewer (and future readers) understand intent |
| **Praise** | `[PRAISE]` | Positive feedback — acknowledging good patterns or clever solutions |

## What to Look For

### Must Check
- Correctness: Does it do what it's supposed to?
- Error handling: Are failures handled explicitly?
- Security: No secrets, injection, or access control issues?
- Tests: Do they exist and are they meaningful?
- Naming: Does it follow project conventions?

### Should Check
- Performance: Any obvious inefficiencies?
- Duplication: Could existing code be reused?
- Dependencies: Any unnecessary new imports or libraries?
- Documentation: Are public interfaces described?

## Rules

- Review the code, not the person — keep feedback constructive and specific.
- Every blocking comment must include a concrete suggestion or alternative.
- If a new anti-pattern is discovered, append it to `anti-patterns/general.md`.
- If the PR establishes a new pattern, record it in `memory/learned-patterns.md`.

## Done

- All files in the diff reviewed.
- `checklists/pre-review.md` completed.
- Feedback categorized and actionable.
- Anti-patterns flagged with references to `anti-patterns/general.md`.
- Memory files updated if new patterns or anti-patterns discovered.
