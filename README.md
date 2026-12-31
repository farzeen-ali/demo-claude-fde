# Kharcha Tracker

A small expense tracker built with Next.js and Claude Code.
It is the practice project for Video 14 of the AI FDE Full Course 2027.

## Run it

You need Node.js and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Commands

| Command             | What it does               |
| ------------------- | -------------------------- |
| `npm run dev`       | Start the app while coding |
| `npm test`          | Run the tests              |
| `npm run lint`      | Find code problems         |
| `npm run typecheck` | Find TypeScript errors     |
| `npm run format`    | Format the code            |
| `npm run build`     | Make the production build  |
| `npm run start`     | Run the production build   |

## Security

- Security headers, including a Content Security Policy, are set in `next.config.ts`.
- `.env` files are ignored by Git. Never commit keys or passwords.
- Claude Code hooks in `.claude/` block `.env` files, format edits and run the tests.
