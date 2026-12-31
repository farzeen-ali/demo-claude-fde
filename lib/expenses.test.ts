import { describe, expect, test } from "vitest";
import {
  CATEGORIES,
  MAX_AMOUNT,
  MAX_TITLE_LENGTH,
  filterByCategory,
  getTotal,
  validateExpense,
  type Expense,
} from "@/lib/expenses";

const good = { title: "Chai", amount: "80", category: "Food" };

/** Validates a good expense with some fields changed, and returns the errors. */
function errorsFor(changes: Partial<Record<keyof typeof good, unknown>>) {
  const result = validateExpense({ ...good, ...changes });
  return result.ok ? {} : result.errors;
}

describe("validateExpense", () => {
  test("accepts good values and turns the amount into a number", () => {
    expect(validateExpense(good)).toEqual({
      ok: true,
      value: { title: "Chai", amount: 80, category: "Food" },
    });
  });

  test("removes extra spaces from the title", () => {
    const result = validateExpense({ ...good, title: "  Chai   and  samosa " });
    expect(result).toMatchObject({
      ok: true,
      value: { title: "Chai and samosa" },
    });
  });

  test("keeps only the known fields", () => {
    const result = validateExpense({ ...good, isAdmin: true } as typeof good);
    expect(result.ok && Object.keys(result.value)).toEqual([
      "title",
      "amount",
      "category",
    ]);
  });

  test.each(["", "   ", null, undefined, 42])(
    "rejects the title %j",
    (title) => {
      expect(errorsFor({ title })).toHaveProperty("title");
    },
  );

  test("allows the longest title and rejects one character more", () => {
    expect(errorsFor({ title: "a".repeat(MAX_TITLE_LENGTH) })).toEqual({});
    expect(
      errorsFor({ title: "a".repeat(MAX_TITLE_LENGTH + 1) }),
    ).toHaveProperty("title");
  });

  test.each([
    "0",
    "-5",
    "5.5",
    "1e3",
    "0x10",
    "1,000",
    "abc",
    "",
    " ",
    null,
    NaN,
    5.5,
  ])("rejects the amount %j", (amount) => {
    expect(errorsFor({ amount })).toHaveProperty("amount");
  });

  test("allows the biggest amount and rejects one rupee more", () => {
    expect(errorsFor({ amount: MAX_AMOUNT })).toEqual({});
    expect(errorsFor({ amount: MAX_AMOUNT + 1 })).toHaveProperty("amount");
  });

  test.each(CATEGORIES)("accepts the category %s", (category) => {
    expect(errorsFor({ category })).toEqual({});
  });

  test.each(["Crypto", "food", "", "toString", null])(
    "rejects the category %j",
    (category) => {
      expect(errorsFor({ category })).toHaveProperty("category");
    },
  );

  test("shows all errors at the same time", () => {
    const errors = errorsFor({ title: "", amount: "0", category: "Crypto" });
    expect(Object.keys(errors)).toEqual(["title", "amount", "category"]);
  });
});

describe("getTotal", () => {
  test("is 0 when there are no expenses", () => {
    expect(getTotal([])).toBe(0);
  });

  test("adds all the amounts", () => {
    expect(getTotal([{ amount: 80 }, { amount: 250 }, { amount: 1200 }])).toBe(
      1530,
    );
  });
});

describe("filterByCategory", () => {
  const date = "2026-12-31";
  const expenses: readonly Expense[] = [
    { id: "3", title: "Samosa", amount: 50, category: "Food", date },
    { id: "2", title: "Bus", amount: 100, category: "Travel", date },
    { id: "1", title: "Chai", amount: 80, category: "Food", date },
  ];

  test("shows everything for All", () => {
    expect(filterByCategory(expenses, "All")).toEqual(expenses);
  });

  test("keeps only the chosen category, in the same order", () => {
    const ids = filterByCategory(expenses, "Food").map(({ id }) => id);
    expect(ids).toEqual(["3", "1"]);
  });

  test("is empty when the category has no expenses", () => {
    expect(filterByCategory(expenses, "Bills")).toEqual([]);
  });

  test("gives a total that follows the filter", () => {
    expect(getTotal(filterByCategory(expenses, "Food"))).toBe(130);
    expect(getTotal(filterByCategory(expenses, "All"))).toBe(230);
  });

  test("doesn't change the original list", () => {
    const before = structuredClone(expenses);
    filterByCategory(expenses, "Food");
    expect(expenses).toEqual(before);
  });
});
