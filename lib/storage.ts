// Saves and loads expenses in the user's own browser.
// Anyone who uses the browser can change this data, so every item is checked again.
import { validateExpense, type Expense } from "@/lib/expenses";
import { toDateString } from "@/lib/format";

export const STORAGE_KEY = "kharcha-tracker:expenses:v1";

export type LoadResult = {
  expenses: readonly Expense[];
  /** A message for the user, or null when all is fine. */
  problem: string | null;
};

type SimpleStorage = Pick<Storage, "getItem" | "setItem">;

// A function, because a browser that blocks storage throws an error as soon as we touch it.
const browserStorage = (): SimpleStorage => window.localStorage;

export function loadExpenses(getStorage = browserStorage): LoadResult {
  let text: string | null;
  try {
    text = getStorage().getItem(STORAGE_KEY);
  } catch {
    return {
      expenses: [],
      problem: "Your browser blocks storage, so expenses can’t be saved.",
    };
  }
  if (text === null) return { expenses: [], problem: null };

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (!Array.isArray(data)) {
    return {
      expenses: [],
      problem: "Your saved expenses are damaged and can’t be read.",
    };
  }

  const expenses: Expense[] = [];
  const usedIds = new Set<string>();
  for (const item of data) {
    const expense = toExpense(item);
    if (expense && !usedIds.has(expense.id)) {
      usedIds.add(expense.id);
      expenses.push(expense);
    }
  }

  const skipped = data.length - expenses.length;
  return {
    expenses,
    problem:
      skipped > 0 ? `Damaged expenses that were skipped: ${skipped}.` : null,
  };
}

/** Returns false when the browser could not save, for example when storage is full. */
export function saveExpenses(
  expenses: readonly Expense[],
  getStorage = browserStorage,
): boolean {
  try {
    getStorage().setItem(STORAGE_KEY, JSON.stringify(expenses));
    return true;
  } catch {
    return false;
  }
}

/** Builds a clean expense from unknown data, or returns null if something is wrong. */
function toExpense(item: unknown): Expense | null {
  if (typeof item !== "object" || item === null) return null;
  const { id, title, amount, category, date } = item as Record<string, unknown>;

  if (typeof id !== "string" || id === "") return null;
  if (typeof date !== "string" || !isRealDate(date)) return null;

  const result = validateExpense({ title, amount, category });
  return result.ok ? { ...result.value, id, date } : null;
}

/** Rejects text like "2026-02-31" or "yesterday". */
function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  return toDateString(new Date(year, month - 1, day)) === value;
}
