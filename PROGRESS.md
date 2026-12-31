# Progress

Read this first in a new session. Update it after every task.

## Now

- Next step: Task 5 in `TASKS.md` (homework). Write its "Done when" first.

## Done

- Clean Next.js base with security headers.
- Rules for AI agents: `AGENTS.md` and `CLAUDE.md`.
- Planning: `SPEC.md` (what and why), `PLAN.md` (how), `TASKS.md` (steps).
- Automatic checks: Vitest, Prettier and 3 Claude Code hooks in `.claude/`.
- Task 1: validation and total in `lib/expenses.ts`, with tests.
- Task 2: form, list and total in `components/`.
- Task 3: expenses are saved in the browser with `lib/storage.ts` and `components/use-expenses.ts`.
- Task 4: category filter above the list. The list and the total follow it. It goes back to "All" after a refresh, or when it would hide a new expense.

## Decisions

- No login and no database, to keep the project small and free.
- The developer makes every commit, not the AI agent.
- More decisions, with reasons, are in `PLAN.md`.

## Known problems

- Hooks are a safety net, not a wall. A clever command can still get around them, so read every command before you allow it.
- On Windows, all tests fail with "failed to find the current suite" when the project path starts with a small `c:`. VS Code can cause this, also in the test hook. Run `npm test` from `C:`. The hook still needs a fix.
