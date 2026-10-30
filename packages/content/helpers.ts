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

// "Jan 2023"
export function formatMonth(date: Date): string {
  return monthYear.format(date);
}

// "Jan 2023 — Present"
export function formatRange(start: Date, end?: Date | null): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

// "2023-01-01", for <time datetime>
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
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
