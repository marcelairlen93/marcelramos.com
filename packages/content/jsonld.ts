// schema.org JSON-LD for both sites (docs/features.md#seo-and-sharing--p0):
// Person on the portfolio home, Blog on the blog home, BlogPosting on posts.
// Always production URLs, so the author is the same entity on both sites.
import { site } from "@marcelramos/config";
import { isoDate } from "./helpers.ts";

const context = "https://schema.org";

// The author everywhere, linked to the Person on the home page by @id
const author = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
};

export function personJsonLd() {
  return {
    "@context": context,
    ...author,
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.company },
    homeLocation: { "@type": "Place", name: site.location },
    sameAs: site.socials.map(({ url }) => url),
  };
}

const blog = { "@type": "Blog", "@id": `${site.blogUrl}/#blog`, url: `${site.blogUrl}/` };

export function blogJsonLd(description: string) {
  return {
    "@context": context,
    ...blog,
    name: `${site.name} · Blog`,
    description,
    inLanguage: site.locale,
    author,
  };
}

interface BlogPostingInput {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  tags: string[];
  // Absolute URLs
  url: string;
  image: string;
}

export function blogPostingJsonLd(post: BlogPostingInput) {
  return {
    "@context": context,
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: post.url,
    mainEntityOfPage: post.url,
    image: post.image,
    datePublished: isoDate(post.pubDate),
    dateModified: isoDate(post.updatedDate ?? post.pubDate),
    keywords: post.tags,
    inLanguage: site.locale,
    author,
    isPartOf: { "@id": blog["@id"] },
  };
}
