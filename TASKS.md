# Tasks: Kharcha Tracker

Do one task at a time, from top to bottom. One task is one commit.
Tick a task only when every "Done when" point is proven.

## Setup

- [x] **Automatic checks**: add Vitest, Prettier and Claude Code hooks.
  - Done when: an edit to `.env` is blocked, edited files are formatted, and Claude is sent back to work when a test fails.

## Build

- [x] **Task 1: Money logic**. Write validation and total in `lib/expenses.ts`.
  - Done when: tests pass for good values, empty title, long title, zero, minus, decimal, too big, unknown category, and the total.
  - Don't touch: `app/`
- [ ] **Task 2: Add and see expenses**. Build the form, the list and the total.
  - Done when: a new expense shows on top, the total changes, a wrong value shows a message, and it all works with only a keyboard.
  - Don't touch: `next.config.ts`
- [ ] **Task 3: Remember expenses**. Save and load with `lib/storage.ts`.
  - Done when: expenses are there after a refresh, and tests show that broken data doesn't crash the app.
  - Don't touch: the rules in `lib/expenses.ts`
- [ ] **Task 4: Filter by category**. Add a filter above the list.
  - Done when: the list and the total follow the filter, "All" shows everything, a new test for the filter passes, and saved data doesn't change.
  - Don't touch: `lib/storage.ts`

## Homework

- [ ] **Task 5: Delete an expense**. Ask before deleting. Write your own "Done when" first.
