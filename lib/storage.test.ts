import { describe, expect, test } from "vitest";
import type { Expense } from "@/lib/expenses";
import { STORAGE_KEY, loadExpenses, saveExpenses } from "@/lib/storage";

const chai: Expense = {
  id: "a",
  title: "Chai",
  amount: 80,
  category: "Food",
  date: "2026-12-31",
};
const bus: Expense = {
  ...chai,
  id: "b",
  title: "Bus",
  amount: 50,
  category: "Travel",
};

/** A small copy of browser storage that starts with the given text. */
function fakeStorage(text?: string) {
  const items = new Map<string, string>();
  if (text !== undefined) items.set(STORAGE_KEY, text);
  return () => ({
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  });
}

function load(data: unknown) {
  return loadExpenses(fakeStorage(JSON.stringify(data)));
}

const blockedStorage = () => {
  throw new Error("Access denied");
};

describe("save and load", () => {
  test("gives back the same expenses in the same order", () => {
    const storage = fakeStorage();
    expect(saveExpenses([chai, bus], storage)).toBe(true);
    expect(loadExpenses(storage)).toEqual({
      expenses: [chai, bus],
      problem: null,
    });
  });

  test("starts empty for a new user", () => {
    expect(loadExpenses(fakeStorage())).toEqual({
      expenses: [],
      problem: null,
    });
  });
});

describe("damaged data", () => {
  test.each(["", "{oops", "null", "42", '"text"', "{}"])(
    "does not crash when the saved text is %j",
    (text) => {
      const result = loadExpenses(fakeStorage(text));
      expect(result.expenses).toEqual([]);
      expect(result.problem).toContain("damaged");
    },
  );

  test.each([
    ["not an object", null],
    ["no id", { ...chai, id: undefined }],
    ["empty title", { ...chai, title: "" }],
    ["minus amount", { ...chai, amount: -80 }],
    ["unknown category", { ...chai, category: "Crypto" }],
    ["text as a date", { ...chai, date: "yesterday" }],
    ["a day that doesn't exist", { ...chai, date: "2026-02-31" }],
    ["an id that is already used", { ...bus }],
  ])("skips a bad item but keeps the good one: %s", (_name, badItem) => {
    const result = load([bus, badItem]);
    expect(result.expenses).toEqual([bus]);
    expect(result.problem).toContain("skipped: 1");
  });

  test("removes fields that don't belong to an expense", () => {
    expect(load([{ ...chai, isAdmin: true }]).expenses).toEqual([chai]);
  });
});

describe("blocked or full storage", () => {
  test("loading does not crash and tells the user", () => {
    const result = loadExpenses(blockedStorage);
    expect(result.expenses).toEqual([]);
    expect(result.problem).toContain("blocks storage");
  });

  test("saving returns false", () => {
    expect(saveExpenses([chai], blockedStorage)).toBe(false);
  });
});
