// Content collections for the blog, read from the repo-level content/ folder
// with the schemas shared with the portfolio and the vault sync.
// See docs/content-structure.md#content-collections.
import { postSchema, siteSchema } from "@marcelramos/content";
import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";

export const collections = {
  posts: defineCollection({
    loader: glob({ base: "../../content/posts", pattern: "*.{md,mdx}" }),
    schema: ({ image }) => postSchema(image),
  }),
  // The contact card copy (contact.md)
  site: defineCollection({
    loader: glob({ base: "../../content/site", pattern: "*.md" }),
    schema: siteSchema,
  }),
};
