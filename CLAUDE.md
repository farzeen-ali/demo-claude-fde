@AGENTS.md

# Rules only for Claude Code

## Start of a session

1. Read `PROGRESS.md` to see what is done and what is next.
2. Run `git log --oneline -5` and `git status` to check that it matches.

## While you work

- Do one task at a time, then stop and wait for me.
- If a request is unclear, ask me. Don't guess.
- If a check fails, fix the code. Never change a test just to make it pass.

## End of a task

1. Run the checks and show me the output.
2. Update `PROGRESS.md`.
3. Tell me in simple words what changed, and suggest a commit message.
