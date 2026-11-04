// Content collections for the portfolio, read from the repo-level content/
// folder with the schemas shared with the blog and the vault sync.
// See docs/content-structure.md#content-collections.
import { jobSchema, postSchema, postsDir, projectSchema, siteSchema } from "@marcelramos/content";
import { glob } from "astro/loaders";
import { defineCollection, reference } from "astro:content";

const content = (folder: string, pattern = "*.md") =>
  glob({ base: `../../content/${folder}`, pattern });

export const collections = {
  jobs: defineCollection({ loader: content("jobs"), schema: jobSchema }),
  projects: defineCollection({
    loader: content("projects"),
    schema: projectSchema(reference("posts")),
  }),
  // The portfolio lists the latest posts; the blog renders them
  posts: defineCollection({
    loader: glob({ base: postsDir, pattern: "*.{md,mdx}" }),
    schema: postSchema,
  }),
  site: defineCollection({ loader: content("site"), schema: siteSchema }),
};
