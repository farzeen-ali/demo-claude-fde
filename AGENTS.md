# Kharcha Tracker: rules for every AI agent

## Project

A small app to add daily expenses and see the total.
Stack: Next.js (App Router), React, TypeScript, Tailwind CSS.
No login, no database, no paid APIs.

## Commands

- Start the app: `npm run dev`
- Run the tests: `npm test`
- Find code problems: `npm run lint`
- Find type errors: `npm run typecheck`
- Format the code: `npm run format`
- Production build: `npm run build`

Before you say a task is done, run test, lint and typecheck and show the output.

## Folders

- `app/`: pages, layout and global styles
- `components/`: React components (create it when needed)
- `lib/`: plain TypeScript logic with no React in it (create it when needed)

## Code style

- TypeScript strict mode. Don't use `any`.
- Use Server Components. Add `"use client"` only where the browser is needed.
- Keep money logic in `lib/`, not inside components.
- Every input needs a label. The app must work with only a keyboard.

## Security

- Never read, print or edit `.env` files. Never put secrets in code or logs.
- Treat all input and stored data as untrusted. Validate it before you use it.
- Never use `dangerouslySetInnerHTML`, `eval` or `new Function`.
- Don't remove or weaken the security headers in `next.config.ts`.
- Ask before you add a package. Say why it is needed.

## Git

- Never commit or push. The developer reviews the diff and commits.
- One task is one small change. Don't touch files the task doesn't need.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
