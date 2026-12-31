import { expect, test } from "vitest";
import { formatDate, formatRupees, toDateString } from "@/lib/format";

test("shows rupees with commas", () => {
  expect(formatRupees(0)).toBe("Rs 0");
  expect(formatRupees(1234567)).toBe("Rs 1,234,567");
});

test("uses the user's own day, even just after midnight", () => {
  expect(toDateString(new Date(2026, 0, 5, 0, 1))).toBe("2026-01-05");
  expect(toDateString(new Date(2026, 11, 31, 23, 59))).toBe("2026-12-31");
});

test("shows a date that is easy to read", () => {
  expect(formatDate("2026-12-31")).toBe("31 Dec 2026");
});
