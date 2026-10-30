// URLs between the portfolio and the blog. Blog posts live on their own
// subdomain, so links to them are absolute (localhost in dev).
import { siteUrls } from "@marcelramos/config";

const { blogUrl } = siteUrls(import.meta.env.DEV);

// A post on the blog, e.g. https://blog.marcelramos.com/my-post/
export function postUrl(slug: string): string {
  return `${blogUrl}/${slug}/`;
}

// The page a project's "View project" goes to: its case study, else its live site
export function projectUrl(project: {
  caseStudy?: { id: string };
  external?: string;
}): string | undefined {
  return project.caseStudy ? postUrl(project.caseStudy.id) : project.external;
}
