// Checks every file in content/ against the shared schemas, plus the helpers.
// Run with `pnpm test:unit` (Node's test runner, TypeScript stripped by Node).
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import YAML from "yaml";
import { formatRange, taglineParts } from "../../packages/content/helpers.ts";
import { plainSchemas, requiredFields, type Collection } from "../../packages/content/required.ts";

const contentDir = new URL("../../content/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");

function entries(collection: Collection) {
  const dir = join(contentDir, collection);
  return readdirSync(dir)
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => {
      const text = readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n");
      const match = text.match(/^---\n([\s\S]*?)\n?---\n?/);
      assert.ok(match, `${collection}/${name}: missing frontmatter`);
      return {
        id: name.replace(/\.mdx?$/, ""),
        file: join(dir, name),
        data: YAML.parse(match[1]) ?? {},
        body: text.slice(match[0].length),
      };
    });
}

describe("content/", () => {
  for (const collection of Object.keys(plainSchemas) as Collection[]) {
    it(`${collection}: every entry matches the schema`, () => {
      for (const entry of entries(collection)) {
        const result = plainSchemas[collection].safeParse(entry.data);
        assert.ok(result.success, `${collection}/${entry.id}: ${result.error?.message}`);
      }
    });
  }

  it("projects: a description or a body, existing covers and case studies", () => {
    const posts = new Set(entries("posts").map((post) => post.id));
    for (const { id, file, data, body } of entries("projects")) {
      assert.ok(data.description || body.trim(), `projects/${id}: needs a description or a body`);
      if (data.cover)
        assert.ok(existsSync(join(dirname(file), data.cover)), `projects/${id}: cover not found`);
      if (data.caseStudy)
        assert.ok(posts.has(data.caseStudy), `projects/${id}: unknown post ${data.caseStudy}`);
    }
  });

  it("site: hero, about and contact exist", () => {
    const ids = entries("site").map((entry) => entry.id);
    for (const id of ["hero", "about", "contact"])
      assert.ok(ids.includes(id), `site/${id}.md missing`);
  });
});

describe("site: taglineAccent", () => {
  const tagline = "Building products with impact, and lifting the people around me.";
  it("accepts the end of the tagline", () => {
    const data = { tagline, taglineAccent: "lifting the people around me." };
    assert.ok(plainSchemas.site.safeParse(data).success);
  });
  it("rejects text that does not end the tagline", () => {
    const data = { tagline, taglineAccent: "lifting the people around us." };
    assert.equal(plainSchemas.site.safeParse(data).success, false);
  });
});

describe("required fields", () => {
  it("match docs/content-structure.md", () => {
    assert.deepEqual(requiredFields(), {
      jobs: ["company", "title", "start"],
      projects: ["title", "date", "tech"],
      posts: ["title", "description", "pubDate"],
      site: [],
    });
  });
});

describe("formatRange", () => {
  it("ends in now for a current job", () => {
    assert.equal(formatRange(new Date("2023-01-01")), "2023–now");
    assert.equal(formatRange(new Date("2023-01-01"), null), "2023–now");
  });
  it("reads both years in UTC", () => {
    assert.equal(formatRange(new Date("2019-01-01"), new Date("2021-12-31")), "2019–2021");
  });
});

describe("taglineParts", () => {
  it("splits off the accent end", () => {
    const data = { tagline: "Fast sites, and kind teams.", taglineAccent: "kind teams." };
    assert.deepEqual(taglineParts({ data }), { lead: "Fast sites, and ", accent: "kind teams." });
  });
  it("keeps the whole tagline without an accent", () => {
    assert.deepEqual(taglineParts({ data: { tagline: "Fast sites." } }), {
      lead: "Fast sites.",
      accent: "",
    });
  });
});
