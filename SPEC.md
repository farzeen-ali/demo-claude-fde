# Spec: Kharcha Tracker

What we build and why. No code here.

## Problem

People spend small amounts every day and don't know where the money went.

## Goal

Add an expense in a few seconds and always see the total.

## The user can

1. Add an expense with a title, an amount and a category.
2. See all expenses, newest first.
3. See the total of the expenses on the screen.
4. Close the browser, come back, and find the expenses still there.
5. Filter the list by category.

## Rules for the data

| Field    | Rule                                              |
| -------- | ------------------------------------------------- |
| Title    | 1 to 60 characters, extra spaces removed          |
| Amount   | Whole rupees, from 1 to 10,000,000                |
| Category | Food, Travel, Bills, Shopping or Other            |
| Date     | Added by the app, the day the expense is saved    |

A wrong value is never saved. The user sees a clear message next to the field.

## Security and privacy

- Expenses stay in the user's own browser. Nothing is sent to a server.
- Saved data can be changed by anyone who uses the browser, so check it again when it is loaded.
- Text from the user is shown as plain text, never as HTML.
- Browser storage is not encrypted. Never ask for card or bank details.

## Not in this version

Login, database, charts, editing, other currencies.
