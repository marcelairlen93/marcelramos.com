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

// "2024–2026", or "2026–now" for a current role (typography.md#dates-and-ranges).
// Frontmatter dates are calendar days, so read the year in UTC.
export function formatRange(start: Date, end?: Date | null): string {
  return `${start.getUTCFullYear()}–${end ? end.getUTCFullYear() : "now"}`;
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

interface ContactEntry {
  data: { tagline?: string };
  body?: string;
}

// The contact card title from content/site/contact.md: its tagline, else the body
export function contactTitle(entry: ContactEntry | undefined): string {
  if (!entry) throw new Error("content/site/contact.md is missing");
  return entry.data.tagline ?? entry.body?.trim() ?? "";
}

interface PostEntry {
  data: { title: string; description: string; pubDate: Date; tags: string[] };
}

// Props for a PostListItem row; each app passes its own post URL
export function postListItem(post: PostEntry, href: string) {
  const { title, description, pubDate, tags } = post.data;
  return { href, title, description, date: pubDate, tags };
}

interface HeroEntry {
  data: { tagline?: string; taglineAccent?: string };
}

// The hero tagline split into its plain start and its accent end (the schema
// checks that taglineAccent ends the tagline), for the hero and the OG image
export function taglineParts(entry: HeroEntry | undefined): { lead: string; accent: string } {
  if (!entry) throw new Error("content/site/hero.md is missing");
  const { tagline = "", taglineAccent: accent = "" } = entry.data;
  return { lead: tagline.slice(0, tagline.length - accent.length), accent };
}
