"use client";

import { useState } from "react";
import { ExpenseForm } from "@/components/expense-form";
import { ExpenseList } from "@/components/expense-list";
import { useExpenses } from "@/components/use-expenses";
import {
  FILTERS,
  filterByCategory,
  getTotal,
  type CategoryFilter,
  type ExpenseInput,
} from "@/lib/expenses";
import { formatRupees } from "@/lib/format";

/** Joins the form, the filter, the total and the list. */
export function ExpenseTracker() {
  const { data, addExpense } = useExpenses();
  const [filter, setFilter] = useState<CategoryFilter>("All");
  // Only what is on the screen. The saved expenses stay as they are.
  const visible = data && filterByCategory(data.expenses, filter);

  function handleAdd(expense: ExpenseInput) {
    addExpense(expense);
    // Show everything if the filter would hide the new expense.
    if (filter !== expense.category) setFilter("All");
  }

  return (
    <>
      <ExpenseForm onAdd={handleAdd} />

      <section aria-labelledby="expenses-heading">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="expenses-heading" className="text-xl font-semibold">
            Expenses
          </h2>
          {/* role="status" makes a screen reader say the new total. */}
          <p role="status" className="text-xl font-bold tabular-nums">
            {visible && `Total: ${formatRupees(getTotal(visible))}`}
          </p>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <label htmlFor="filter" className="text-sm font-medium">
            Show
          </label>
          <select
            id="filter"
            value={filter}
            onChange={(event) => {
              const choice = FILTERS.find(
                (name) => name === event.target.value,
              );
              if (choice) setFilter(choice);
            }}
            className="h-11 rounded-lg border border-zinc-400 bg-transparent px-3 text-base dark:border-zinc-600 dark:[&>option]:bg-zinc-900"
          >
            {FILTERS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>

        {data?.problem && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-amber-600 px-4 py-3 text-amber-800 dark:text-amber-300"
          >
            {data.problem}
          </p>
        )}

        {visible ? (
          <ExpenseList expenses={visible} filter={filter} />
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">
            Loading your expenses…
          </p>
        )}
      </section>
    </>
  );
}
