// A home section's copy from content/site/<id>.md (written in the vault): the
// heading (`title`), the other fields and the rendered body. Fails the build
// when the note or its title is missing.
import { getEntry, render } from "astro:content";

export async function sectionCopy(id: "about" | "experience" | "impact" | "stack" | "writing") {
  const entry = await getEntry("site", id);
  const title = entry?.data.title;
  if (!entry || !title) throw new Error(`content/site/${id}.md is missing or has no title`);
  const { Content } = await render(entry);
  return { ...entry.data, title, Content };
}
