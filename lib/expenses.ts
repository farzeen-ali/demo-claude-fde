// Money logic for the app. No React in this file, so it is easy to test.
// The rules come from the data table in SPEC.md.

export const CATEGORIES = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];

/** The choices in the filter above the list. */
export const FILTERS = ["All", ...CATEGORIES] as const;
export type CategoryFilter = (typeof FILTERS)[number];

export const MAX_TITLE_LENGTH = 60;
export const MAX_AMOUNT = 10_000_000;

/** The part of an expense that the user fills in. */
export type ExpenseInput = {
  title: string;
  /** Whole rupees */
  amount: number;
  category: Category;
};

export type Expense = ExpenseInput & {
  id: string;
  /** YYYY-MM-DD */
  date: string;
};

export type ExpenseErrors = Partial<Record<keyof ExpenseInput, string>>;

export type ValidationResult =
  { ok: true; value: ExpenseInput } | { ok: false; errors: ExpenseErrors };

/**
 * Checks input before the app uses it.
 * The fields are "unknown" because we don't trust data from a form or from storage.
 */
export function validateExpense(input: {
  title: unknown;
  amount: unknown;
  category: unknown;
}): ValidationResult {
  const errors: ExpenseErrors = {};

  const title = cleanTitle(input.title);
  if (title === "") {
    errors.title = "Enter a title.";
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title = `Use ${MAX_TITLE_LENGTH} characters or fewer.`;
  }

  const amount = toWholeNumber(input.amount);
  if (amount === null || amount < 1) {
    errors.amount = "Enter a whole number, 1 or more.";
  } else if (amount > MAX_AMOUNT) {
    errors.amount = `Enter ${MAX_AMOUNT.toLocaleString("en-US")} or less.`;
  }

  const category = CATEGORIES.find((name) => name === input.category);
  if (category === undefined) {
    errors.category = "Choose a category from the list.";
  }

  if (
    amount === null ||
    category === undefined ||
    Object.keys(errors).length > 0
  ) {
    return { ok: false, errors };
  }
  return { ok: true, value: { title, amount, category } };
}

/** Adds up the amounts, in whole rupees. */
export function getTotal(expenses: readonly Pick<Expense, "amount">[]): number {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

/** Returns a new list with the matching expenses. The given list never changes. */
export function filterByCategory(
  expenses: readonly Expense[],
  filter: CategoryFilter,
): Expense[] {
  return expenses.filter(
    (expense) => filter === "All" || expense.category === filter,
  );
}

function cleanTitle(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

/** Accepts 500 or "500". Rejects "5.5", "-5", "1e3", "abc" and empty text. */
function toWholeNumber(value: unknown): number | null {
  if (typeof value === "number")
    return Number.isSafeInteger(value) ? value : null;
  if (typeof value === "string" && /^\d+$/.test(value.trim()))
    return Number(value);
  return null;
}
