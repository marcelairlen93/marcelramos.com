// Small helpers shared by both apps for listing and displaying content.
import { site } from "@marcelramos/config";

interface Draftable {
  data: { draft?: boolean };
}

// Drafts show only in dev (`import.meta.env.DEV`).
export function isVisible(entry: Draftable, dev: boolean): boolean {
  return dev || !entry.data.draft;
}

// Newest first, by the given date field.
export function byDateDesc<T>(getDate: (entry: T) => Date) {
  return (a: T, b: T) => getDate(b).getTime() - getDate(a).getTime();
}

// Frontmatter dates are calendar days, so format them in UTC.
const monthYear = new Intl.DateTimeFormat(site.locale, {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "Jan 2023 — Present"
export function formatRange(start: Date, end?: Date | null): string {
  return `${monthYear.format(start)} — ${end ? monthYear.format(end) : "Present"}`;
}

const fullDate = new Intl.DateTimeFormat(site.locale, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "30 Oct 2026" style, per the locale
export function formatDate(date: Date): string {
  return fullDate.format(date);
}
