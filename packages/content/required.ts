// Required frontmatter fields per collection, read from the schemas so the
// vault sync (scripts/sync-vault.mjs) and the sites never disagree.
import { z } from "astro/zod";
import { jobSchema, postSchema, projectSchema, siteSchema } from "./schemas.ts";

// `z.string()` stands in for Astro's `reference("posts")`, which only exists in a build
export const plainSchemas = {
  jobs: jobSchema,
  projects: projectSchema(z.string()),
  posts: postSchema,
  site: siteSchema,
};

export type Collection = keyof typeof plainSchemas;

// A field is required when the schema rejects it being absent.
export function requiredFields(): Record<Collection, string[]> {
  const entries = Object.entries(plainSchemas).map(([collection, schema]) => [
    collection,
    Object.entries(schema.shape)
      .filter(([, field]) => !field.safeParse(undefined).success)
      .map(([key]) => key),
  ]);
  return Object.fromEntries(entries);
}
