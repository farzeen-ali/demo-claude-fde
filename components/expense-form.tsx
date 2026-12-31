"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CATEGORIES,
  validateExpense,
  type ExpenseErrors,
  type ExpenseInput,
} from "@/lib/expenses";

const FIELD_ORDER = ["title", "amount", "category"] as const;

const inputStyle =
  "h-11 w-full rounded-lg border border-zinc-400 bg-transparent px-3 text-base aria-invalid:border-red-600 dark:border-zinc-600 dark:aria-invalid:border-red-400";

export function ExpenseForm({
  onAdd,
}: {
  onAdd: (expense: ExpenseInput) => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ExpenseErrors>({});

  function focusField(name: string) {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const result = validateExpense({
      title: data.get("title"),
      amount: data.get("amount"),
      category: data.get("category"),
    });

    if (!result.ok) {
      setErrors(result.errors);
      const firstWrongField = FIELD_ORDER.find((name) => result.errors[name]);
      if (firstWrongField) focusField(firstWrongField);
      return;
    }

    onAdd(result.value);
    setErrors({});
    form.reset();
    focusField("title");
  }

  /** Links an input to its error message, so a screen reader reads it. */
  function errorProps(name: keyof ExpenseInput) {
    return errors[name]
      ? { "aria-invalid": true, "aria-describedby": `${name}-error` }
      : {};
  }

  return (
    // noValidate: we show our own messages, from the same rules the tests check.
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Add an expense"
      className="grid items-start gap-4 rounded-xl border border-zinc-200 p-6 sm:grid-cols-3 dark:border-zinc-800"
    >
      <Field name="title" label="Title" error={errors.title}>
        <input
          id="title"
          name="title"
          type="text"
          autoComplete="off"
          placeholder="Chai"
          className={inputStyle}
          {...errorProps("title")}
        />
      </Field>

      <Field name="amount" label="Amount (Rs)" error={errors.amount}>
        <input
          id="amount"
          name="amount"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="80"
          className={inputStyle}
          {...errorProps("amount")}
        />
      </Field>

      <Field name="category" label="Category" error={errors.category}>
        <select
          id="category"
          name="category"
          className={`${inputStyle} dark:[&>option]:bg-zinc-900`}
          {...errorProps("category")}
        >
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="h-11 rounded-lg bg-emerald-700 px-5 font-semibold text-white hover:bg-emerald-800 sm:col-span-3"
      >
        Add expense
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-1.5 text-sm text-red-700 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
