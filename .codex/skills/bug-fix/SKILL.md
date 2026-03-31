# Skill: Bug Fix

## Use When

- Fixing a reported bug or regression.
- Resolving a failing test.
- Addressing unexpected behavior discovered during development.

## Workflow

1. **Reproduce the bug**: Confirm the exact steps, input, and environment where the bug occurs. If you can't reproduce it, you can't verify the fix.
2. **Write a failing test**: Before touching any code, write a test that demonstrates the bug. This test should fail now and pass after the fix.
3. **Trace the root cause**: Read the code path from symptom to source. Check `memory/learned-patterns.md` for known patterns that might relate.
4. **Identify the minimal fix**: Change the least amount of code necessary. Do not refactor, improve, or "clean up" surrounding code.
5. **Apply the fix**: Make the change. Ensure the failing test now passes.
6. **Verify no regressions**: Run the full test suite. Check for side effects on related functionality.
7. **Run checklists**: Complete `checklists/pre-commit.md`.
8. **Update memory**: If the bug revealed an undocumented pattern or anti-pattern, update memory files accordingly.

## Diagnosis Techniques

- **Binary search (git bisect)**: Find the exact commit that introduced the bug.
- **Print/log tracing**: Add temporary structured logs to trace data flow. Remove before committing.
- **Input reduction**: Simplify the input that triggers the bug to the smallest reproducing case.
- **Boundary analysis**: Check edge cases around the failure point — null, empty, max values, type mismatches.

## Rules

- Always reproduce before fixing — a fix without reproduction is a guess.
- Always write a test that demonstrates the bug before fixing it.
- The fix must be minimal — no opportunistic refactoring.
- The fix must not introduce new anti-patterns.
- If the bug reveals a missing pattern, append to `memory/learned-patterns.md`.
- If the bug is caused by an anti-pattern, append to `anti-patterns/general.md`.

## Done

- Bug is reproducible via a test.
- Failing test now passes.
- No existing tests broken.
- `checklists/pre-commit.md` completed.
- Root cause documented if it reveals a pattern or anti-pattern.
