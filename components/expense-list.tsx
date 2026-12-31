import type { CategoryFilter, Expense } from "@/lib/expenses";
import { formatDate, formatRupees } from "@/lib/format";

export function ExpenseList({
  expenses,
  filter,
}: {
  expenses: readonly Expense[];
  filter: CategoryFilter;
}) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
        <p className="text-lg font-semibold">
          {filter === "All" ? "No expenses yet" : `No ${filter} expenses`}
        </p>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          {filter === "All"
            ? "Add your first one with the form above."
            : "Choose All to see every expense."}
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="flex items-center justify-between gap-4 py-4"
        >
          <div className="min-w-0">
            {/* React shows the title as plain text, so HTML in it can't run. */}
            <p className="font-medium wrap-break-word">{expense.title}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {expense.category}, {formatDate(expense.date)}
            </p>
          </div>
          <p className="shrink-0 font-semibold tabular-nums">
            {formatRupees(expense.amount)}
          </p>
        </li>
      ))}
    </ul>
  );
}
