# Progress

Read this first in a new session. Update it after every task.

## Now

- Next step: Task 1 in `TASKS.md`.

## Done

- Clean Next.js base with security headers.
- Rules for AI agents: `AGENTS.md` and `CLAUDE.md`.
- Planning: `SPEC.md` (what and why), `PLAN.md` (how), `TASKS.md` (steps).
- Automatic checks: Vitest, Prettier and 3 Claude Code hooks in `.claude/`.

## Decisions

- No login and no database, to keep the project small and free.
- The developer makes every commit, not the AI agent.
- More decisions, with reasons, are in `PLAN.md`.

## Known problems

- Hooks are a safety net, not a wall. A clever command can still get around them, so read every command before you allow it.
