// Zod schemas for the shared content collections, used by both apps'
// content.config.ts and by scripts/sync-vault.mjs (for the required fields).
// Erasable TypeScript only, so Node can import this file directly.
// See docs/content-structure.md#content-collections.
import { z } from "astro/zod";

// Astro's `reference("posts")` only exists inside an Astro build, so the site
// passes it in. Generic, so entry types keep Astro's own.
type Schema = z.ZodType;

// `2023-01-01` in frontmatter, as a Date or a string
const date = z.coerce.date();

export const jobSchema = z.strictObject({
  company: z.string(),
  title: z.string(),
  url: z.url().optional(),
  location: z.string().optional(),
  start: date,
  // `null` (or no `end`) means the job is current: "2026–now"
  end: date.nullable().optional(),
  tech: z.array(z.string()).optional(),
  // Timeline: a short note after the title, or the paragraph of the highlighted role
  note: z.string().optional(),
  // Timeline: the one taller row (the lead role)
  highlight: z.boolean().default(false),
});

export function projectSchema<Post extends Schema>(post: Post) {
  return z.strictObject({
    title: z.string(),
    date,
    // Required when the note has no body; the sync checks that
    description: z.string().optional(),
    tech: z.array(z.string()).min(1),
    github: z.url().optional(),
    external: z.url().optional(),
    company: z.string().optional(),
    caseStudy: post.optional(),
    draft: z.boolean().default(false),
  });
}

export const postSchema = z.strictObject({
  title: z.string(),
  description: z.string(),
  pubDate: date,
  updatedDate: date.optional(),
  tags: z.array(z.string().regex(/^[a-z0-9-]+$/, "Tags are lowercase slugs")).default([]),
  draft: z.boolean().default(false),
  ogImage: z.string().optional(),
});

// Impact: one ruled cell. The numeral is `before`, the accent `mark`, `after`,
// then a muted `unit`; `spoken` is what a screen reader says instead of the
// symbols; `label` is the source line under it.
const statSchema = z.strictObject({
  before: z.string().optional(),
  mark: z.string().min(1),
  after: z.string().optional(),
  unit: z.string().optional(),
  spoken: z.string().optional(),
  label: z.string().min(1),
});

// Singletons: hero.md, contact.md, the home sections (about.md, experience.md,
// impact.md, stack.md, writing.md) and blog.md (the blog index note). The body holds the copy; these fields
// hold the short strings around it.
export const siteSchema = z
  .strictObject({
    // Hero: override site.role and site.name from packages/config
    overline: z.string().optional(),
    name: z.string().optional(),
    // Hero: line under the name. Contact: the big title
    tagline: z.string().optional(),
    // Hero: the end of the tagline shown in the accent color (colors.md#usage-rules)
    taglineAccent: z.string().min(1).optional(),
    // Home sections: the heading
    title: z.string().min(1).optional(),
    // About: the pull quote and the line under it
    quote: z.string().optional(),
    quoteCaption: z.string().optional(),
    // Impact: the numbers
    stats: z.array(statSchema).min(1).optional(),
  })
  .refine((d) => !d.taglineAccent || (d.tagline ?? "").endsWith(d.taglineAccent), {
    message: "taglineAccent must be the end of tagline, word for word",
    path: ["taglineAccent"],
  });
