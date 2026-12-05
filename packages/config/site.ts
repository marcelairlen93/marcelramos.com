// Site-wide settings shared by apps/site, apps/blog and scripts/sync-vault.mjs.
// Only erasable TypeScript (no enums or namespaces), so Node can import this
// file directly. See docs/content-structure.md#site-configuration.

export interface NavLink {
  label: string;
  href: string;
  // Which link is aria-current on the matching pages
  id: "archive" | "blog" | "experience";
}

export interface Social {
  name: string;
  url: string;
}

export interface Stack {
  employers: { name: string; start: number }[];
  technologies: { name: string; usedAt: string[] }[];
}

// Public wording is "6+ years" (PRODUCT.md); the description is built from it
const yearsOfExperience = 6;

export const site = {
  name: "Marcel Ramos",
  role: "Senior Frontend Engineer",
  company: "Nitro Software",
  location: "Porto, Portugal",
  title: "Marcel Ramos — Senior Frontend Engineer",
  description: `Marcel Ramos, Senior Frontend Engineer with ${yearsOfExperience}+ years building fast, accessible web products. Based in Porto, Portugal.`,
  url: "https://marcelramos.com",
  blogUrl: "https://blog.marcelramos.com",
  email: "hello@marcelramos.com",
  resume: "/resume.pdf",
  locale: "en-US",
  // What the blog is about: blog lead and meta, RSS description, author box
  blogTopics: "frontend, testing and how teams work",
  yearsOfExperience,
  // Stack table (components.md#stacktable): employers in chronological order,
  // and where each technology was used in production. From the vault's job
  // notes; Nitro confirmed by Marcel on 2026-12-04.
  stack: {
    employers: [
      { name: "INSOLE", start: 2019 },
      { name: "Radix", start: 2021 },
      { name: "bolttech", start: 2022 },
      { name: "BMW Group", start: 2024 },
      { name: "Nitro", start: 2026 },
    ],
    technologies: [
      { name: "Angular", usedAt: ["BMW Group", "Nitro"] },
      { name: "React", usedAt: ["INSOLE", "bolttech"] },
      { name: "Vue.js", usedAt: ["INSOLE"] },
      { name: "Next.js", usedAt: ["bolttech"] },
      { name: "Node.js · NestJS", usedAt: ["INSOLE", "bolttech"] },
      { name: "Java · Quarkus", usedAt: ["BMW Group"] },
      { name: "Kafka", usedAt: ["Radix"] },
      { name: "Kubernetes · AWS", usedAt: ["BMW Group", "Nitro"] },
    ],
  } as Stack,
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/marcelsoouza/" },
    { name: "GitHub", url: "https://github.com/marcelairlen93" },
  ] as Social[],
} as const;

// Local dev servers (`pnpm dev`), so cross-site links stay on localhost.
export const devUrls = {
  url: "http://localhost:4321",
  blogUrl: "http://localhost:4322",
} as const;

// Base URLs for the current build: localhost in dev, production otherwise.
export function siteUrls(dev: boolean): { url: string; blogUrl: string } {
  return dev ? devUrls : { url: site.url, blogUrl: site.blogUrl };
}

// Header links of both sites (components.md#siteheader--navlink).
// Absolute URLs, so the blog's header reaches the portfolio. Page URLs end in
// a slash, like the canonical URLs, so they don't go through a redirect.
// `blog: false` leaves out the Blog link (the portfolio until the blog
// launches, L.8 in docs/README.md#launch-breakdown).
export function siteNav(urls: { url: string; blogUrl: string }, blog = true): NavLink[] {
  const links: NavLink[] = [
    { id: "experience", label: "Experience", href: `${urls.url}/#experience` },
    { id: "archive", label: "Archive", href: `${urls.url}/archive/` },
    { id: "blog", label: "Blog", href: `${urls.blogUrl}/` },
  ];
  return blog ? links : links.filter((link) => link.id !== "blog");
}
