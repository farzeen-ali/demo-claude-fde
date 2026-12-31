// Turns values into text for the screen, and dates into YYYY-MM-DD.

export function formatRupees(amount: number): string {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

/** The user's own day, not the UTC day, as YYYY-MM-DD. */
export function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** 2026-12-31 becomes 31 Dec 2026. */
export function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
