// The schema.org JSON-LD builders (packages/content/jsonld.ts).
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { blogJsonLd, blogPostingJsonLd, personJsonLd } from "../../packages/content/jsonld.ts";

const personId = "https://marcelramos.com/#person";

describe("JSON-LD", () => {
  it("Person has the production URL, role and socials", () => {
    const person = personJsonLd();
    assert.equal(person["@type"], "Person");
    assert.equal(person["@id"], personId);
    assert.equal(person.url, "https://marcelramos.com");
    assert.equal(person.jobTitle, "Senior Frontend Engineer");
    assert.ok(person.sameAs.length > 0);
  });

  it("Blog has the portfolio Person as author", () => {
    const blog = blogJsonLd("About things.");
    assert.equal(blog["@type"], "Blog");
    assert.equal(blog.url, "https://blog.marcelramos.com/");
    assert.equal(blog.author["@id"], personId);
  });

  it("BlogPosting uses the updated date as dateModified, else the published one", () => {
    const post = {
      title: "A post",
      description: "What it is about.",
      pubDate: new Date("2026-10-01"),
      tags: ["css"],
      url: "https://blog.marcelramos.com/a-post/",
      image: "https://blog.marcelramos.com/og/a-post.png",
    };
    const posting = blogPostingJsonLd(post);
    assert.equal(posting.datePublished, "2026-10-01");
    assert.equal(posting.dateModified, "2026-10-01");
    assert.equal(posting.author.url, "https://marcelramos.com");
    assert.equal(posting.isPartOf["@id"], "https://blog.marcelramos.com/#blog");
    const updated = blogPostingJsonLd({ ...post, updatedDate: new Date("2026-10-15") });
    assert.equal(updated.dateModified, "2026-10-15");
  });
});
