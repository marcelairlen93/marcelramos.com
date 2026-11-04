// Zod schemas for the shared content collections, used by both apps'
// content.config.ts and by scripts/sync-vault.mjs (for the required fields).
// Erasable TypeScript only, so Node can import this file directly.
// See docs/content-structure.md#content-collections.
import { z } from "astro/zod";

// Astro's `image()` helper and `reference("posts")` only exist inside an Astro
// build, so each app passes them in. Generic, so entry types keep Astro's own.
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

export function projectSchema<Image extends Schema, Post extends Schema>(
  image: () => Image,
  post: Post,
) {
  return z
    .strictObject({
      title: z.string(),
      date,
      // Required when the note has no body; the sync checks that
      description: z.string().optional(),
      tech: z.array(z.string()).min(1),
      github: z.url().optional(),
      external: z.url().optional(),
      company: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      showOnHome: z.boolean().default(true),
      caseStudy: post.optional(),
      draft: z.boolean().default(false),
      // Not built yet (an app idea): the archive shows it muted. None may be
      // left at launch (infrastructure.md#launch-switch)
      placeholder: z.boolean().default(false),
    })
    .superRefine((project, ctx) => {
      if (!project.featured) return;
      for (const key of ["cover", "coverAlt"] as const) {
        if (project[key] == null) {
          ctx.addIssue({ code: "custom", path: [key], message: "Required for featured projects" });
        }
      }
    });
}

export function postSchema<Image extends Schema>(image: () => Image) {
  return z.strictObject({
    title: z.string(),
    description: z.string(),
    pubDate: date,
    updatedDate: date.optional(),
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/, "Tags are lowercase slugs")).default([]),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
  });
}

// Singletons: hero.md, contact.md and the home sections (about.md,
// experience.md, stack.md, writing.md). The body holds the copy; these fields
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
  })
  .refine((d) => !d.taglineAccent || (d.tagline ?? "").endsWith(d.taglineAccent), {
    message: "taglineAccent must be the end of tagline, word for word",
    path: ["taglineAccent"],
  });
