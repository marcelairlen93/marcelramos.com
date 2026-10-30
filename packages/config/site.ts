// Site-wide settings shared by apps/site, apps/blog and scripts/sync-vault.mjs.
// Only erasable TypeScript (no enums or namespaces), so Node can import this
// file directly. See docs/content-structure.md#site-configuration.

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Social {
  name: string;
  url: string;
  icon: "github" | "linkedin";
}

export const site = {
  name: "Marcel Ramos",
  role: "Frontend Engineer",
  title: "Marcel Ramos — Frontend Engineer",
  description:
    "Marcel Ramos, frontend engineer with 8+ years building fast, accessible web products. Open to roles in Canada.",
  url: "https://marcelramos.com",
  blogUrl: "https://blog.marcelramos.com",
  // Temporary address until the marcelramos.com mailbox exists
  email: "marcel.ramos.dev@gmail.com",
  resume: "/resume.pdf",
  locale: "en-US",
  yearsOfExperience: 8,
  availability: "Looking for opportunities in Canada",
  // Stacks marquee; filled in with the content (phase 2)
  stack: [] as string[],
  socials: [
    { name: "GitHub", url: "https://github.com/marcelairlen93", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/marcelsoouza/", icon: "linkedin" },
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

// Portfolio header links. Hash links point at the home page sections from any
// page of the portfolio; Writing leaves for the blog.
export function siteNav(blogUrl: string): NavLink[] {
  return [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Work", href: "/#work" },
    { label: "Writing", href: blogUrl, external: true },
    { label: "Contact", href: "/#contact" },
  ];
}
