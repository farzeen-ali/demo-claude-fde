"use client";

import { ExpenseForm } from "@/components/expense-form";
import { ExpenseList } from "@/components/expense-list";
import { useExpenses } from "@/components/use-expenses";
import { getTotal } from "@/lib/expenses";
import { formatRupees } from "@/lib/format";

/** Joins the form, the total and the list. */
export function ExpenseTracker() {
  const { data, addExpense } = useExpenses();

  return (
    <>
      <ExpenseForm onAdd={addExpense} />

      <section aria-labelledby="expenses-heading">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="expenses-heading" className="text-xl font-semibold">
            Expenses
          </h2>
          {/* role="status" makes a screen reader say the new total. */}
          <p role="status" className="text-xl font-bold tabular-nums">
            {data && `Total: ${formatRupees(getTotal(data.expenses))}`}
          </p>
        </div>

        {data?.problem && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-amber-600 px-4 py-3 text-amber-800 dark:text-amber-300"
          >
            {data.problem}
          </p>
        )}

        {data ? (
          <ExpenseList expenses={data.expenses} />
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">
            Loading your expenses…
          </p>
        )}
      </section>
    </>
  );
}
