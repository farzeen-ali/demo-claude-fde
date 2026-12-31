export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">Kharcha Tracker</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Know where your money goes.
        </p>
      </header>

      <section
        aria-labelledby="expenses-heading"
        className="rounded-xl border border-zinc-200 p-8 text-center dark:border-zinc-800"
      >
        <h2 id="expenses-heading" className="text-xl font-semibold">
          No expenses yet
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Your expenses will show up here.
        </p>
      </section>
    </main>
  );
}
