"use client";

import { useSyncExternalStore } from "react";
import type { Expense, ExpenseInput } from "@/lib/expenses";
import { toDateString } from "@/lib/format";
import {
  STORAGE_KEY,
  loadExpenses,
  saveExpenses,
  type LoadResult,
} from "@/lib/storage";

// What is on the screen now. It is null until we load from storage.
let current: LoadResult | null = null;
const listeners = new Set<() => void>();

function getExpenses(): LoadResult {
  current ??= loadExpenses();
  return current;
}

function subscribe(listener: () => void) {
  // The browser sends this event when another tab changes the storage.
  function handleStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    current = null;
    listener();
  }
  listeners.add(listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function addExpense(input: ExpenseInput) {
  const expense: Expense = {
    ...input,
    id: crypto.randomUUID(),
    date: toDateString(new Date()),
  };
  // Newest first
  const expenses = [expense, ...getExpenses().expenses];
  const saved = saveExpenses(expenses);
  current = {
    expenses,
    problem: saved
      ? null
      : "This expense could not be saved. It will be gone when you close the page.",
  };
  listeners.forEach((listener) => listener());
}

/** The saved expenses. "data" is null until the browser has loaded them. */
export function useExpenses() {
  // The last function is for the server, which can't see the browser's storage.
  const data = useSyncExternalStore(subscribe, getExpenses, () => null);
  return { data, addExpense };
}
