// Sätteri hast plugin: gives every heading in a post its id and turns the
// text of each h2 into a link to itself, so a reader can copy a link to a
// section (components.md#postlayout). The TOC links to the same ids.
//
// Ids are set here for every level, with one slugger per document, so they
// can't collide with the ids Astro's heading-ids plugin would add later (it
// keeps existing ids and reads them into `headings`).
import type { ElementContent } from "hast";
import GithubSlugger from "github-slugger";
import { defineHastPlugin } from "satteri";

function hasLink(node: Readonly<ElementContent>): boolean {
  if (node.type !== "element") return false;
  return node.tagName === "a" || node.children.some(hasLink);
}

export const headingAnchors = () => {
  const slugger = new GithubSlugger();
  return defineHastPlugin({
    name: "heading-anchors",
    element: {
      filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
      visit(node, ctx) {
        const existing = node.properties?.id;
        const id = typeof existing === "string" ? existing : slugger.slug(ctx.textContent(node));
        // An h2 that already holds a link keeps it (no nested <a>)
        if (node.tagName !== "h2" || hasLink(node)) {
          ctx.setProperty(node, "id", id);
          return;
        }
        return {
          ...node,
          properties: { ...node.properties, id },
          children: [
            {
              type: "element",
              tagName: "a",
              properties: { className: ["anchor"], href: `#${id}` },
              children: [...node.children],
            },
          ],
        };
      },
    },
  });
};
