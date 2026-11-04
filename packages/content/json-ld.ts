// JSON-LD (schema.org) nodes for search engines, sent by BaseHead as one
// @graph: WebSite and Person on the portfolio home, WebSite and Blog on the
// blog home, BlogPosting on posts. Every author and publisher points at the
// same Person @id, so both sites name one person.
// See docs/features.md#seo-and-sharing--p0.
import { site } from "@marcelramos/config";
import { isoDate } from "./helpers.ts";

type JsonLd = Record<string, unknown>;

const personId = `${site.url}/#person`;
const author = { "@type": "Person", "@id": personId, name: site.name, url: site.url };

function website(url: string, name: string): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url: `${url}/`,
    name,
    inLanguage: site.locale,
    publisher: { "@id": personId },
  };
}

// `image`: absolute URL of the portrait
export function personLd(image: string): JsonLd[] {
  return [
    website(site.url, site.name),
    {
      ...author,
      image,
      jobTitle: site.role,
      worksFor: { "@type": "Organization", name: site.company },
      homeLocation: { "@type": "Place", name: site.location },
      sameAs: site.socials.map(({ url }) => url),
    },
  ];
}

export function blogLd(description: string): JsonLd[] {
  const name = `${site.name} · Blog`;
  return [
    website(site.blogUrl, name),
    {
      "@type": "Blog",
      "@id": `${site.blogUrl}/#blog`,
      name,
      description,
      url: `${site.blogUrl}/`,
      author,
    },
  ];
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

export function blogPostingLd(post: PostLd): JsonLd[] {
  return [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: isoDate(post.pubDate),
      dateModified: isoDate(post.updatedDate ?? post.pubDate),
      keywords: post.tags,
      url: post.url,
      mainEntityOfPage: post.url,
      image: post.image,
      isPartOf: { "@id": `${site.blogUrl}/#blog` },
      author,
    },
  ];
}
