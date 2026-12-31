"use client";

import { useState } from "react";
import { ExpenseForm } from "@/components/expense-form";
import { ExpenseList } from "@/components/expense-list";
import { getTotal, type Expense, type ExpenseInput } from "@/lib/expenses";
import { formatRupees, toDateString } from "@/lib/format";

/** Holds the expenses and joins the form, the total and the list. */
export function ExpenseTracker() {
  const [expenses, setExpenses] = useState<readonly Expense[]>([]);

  function addExpense(input: ExpenseInput) {
    const expense: Expense = {
      ...input,
      id: crypto.randomUUID(),
      date: toDateString(new Date()),
    };
    // Newest first
    setExpenses((current) => [expense, ...current]);
  }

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
            Total: {formatRupees(getTotal(expenses))}
          </p>
        </div>
        <ExpenseList expenses={expenses} />
      </section>
    </>
  );
}
