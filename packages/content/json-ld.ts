// JSON-LD (schema.org) for search engines: Person on the portfolio home,
// Blog on the blog home, BlogPosting on posts. Every author points at the
// portfolio, so both sites name the same person. See docs/features.md#seo-and-sharing--p0.
import { site } from "@marcelramos/config";
import { isoDate } from "./helpers.ts";

type JsonLd = Record<string, unknown>;

const author = { "@type": "Person", name: site.name, url: site.url };

export function personLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    ...author,
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.company },
    homeLocation: { "@type": "Place", name: site.location },
    sameAs: site.socials.map(({ url }) => url),
  };
}

export function blogLd(description: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name} · Blog`,
    description,
    url: site.blogUrl,
    author,
  };
}

interface PostLd {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  tags: string[];
  url: string;
  image: string;
}

export function blogPostingLd(post: PostLd): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: isoDate(post.pubDate),
    dateModified: isoDate(post.updatedDate ?? post.pubDate),
    keywords: post.tags,
    url: post.url,
    mainEntityOfPage: post.url,
    image: post.image,
    author,
  };
}
