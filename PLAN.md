# Plan: Kharcha Tracker

How we build what is in `SPEC.md`.

## Parts

| File                             | Job                                         |
| -------------------------------- | ------------------------------------------- |
| `lib/expenses.ts`                | Types, validation and total. No React.      |
| `lib/expenses.test.ts`           | Tests for the money logic                   |
| `lib/format.ts`                  | Rupees and dates as text                    |
| `lib/storage.ts`                 | Save and load from the browser, safely      |
| `lib/storage.test.ts`            | Tests for broken or changed data            |
| `components/expense-form.tsx`    | The form and its error messages             |
| `components/expense-list.tsx`    | The list and the empty state                |
| `components/use-expenses.ts`     | Holds the expenses and keeps them saved     |
| `components/expense-tracker.tsx` | Joins the form, the total and the list      |
| `app/page.tsx`                   | Stays a Server Component, shows the tracker |

## How data moves

Form -> validate -> add to the list -> save in the browser -> show list and total

## Decisions

| Decision                       | Why                                               |
| ------------------------------ | ------------------------------------------------- |
| Amounts are whole numbers      | Decimals can give wrong totals, like 0.1 + 0.2    |
| `localStorage`, no database    | Free and simple, and the data stays with the user |
| Our own validation, no package | Four fields only. Fewer packages, less risk       |
| Vitest for tests               | Fast, and works well with TypeScript              |
| Logic apart from the screen    | Easy to test without a browser                    |

## Risks

| Risk                            | What we do                                        |
| ------------------------------- | ------------------------------------------------- |
| Saved data is broken or changed | Validate every item on load and skip the bad ones |
| Storage is full or blocked      | Show a message, don't crash                       |
| Someone types HTML in the title | React shows it as text. Never use raw HTML        |
