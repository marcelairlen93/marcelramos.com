// Copies notes marked `publish: true` from the Obsidian vault into content/<collection>/.
// Usage: pnpm content:sync   (vault path: VAULT_PATH, default ../knowledge-base;
// output: CONTENT_DIR, default content/). See docs/content-structure.md#content-source-obsidian-vault.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { site } from "../packages/config/site.ts";
import { requiredFields } from "../packages/content/required.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const vault = resolve(root, process.env.VAULT_PATH ?? "../knowledge-base");
const contentDir = resolve(root, process.env.CONTENT_DIR ?? "content");

// Required fields per collection, read from the schemas in packages/content
const required = requiredFields();
const vaultOnly = ["publish", "collection", "slug", "status", "type", "source"];
const keepWhenNull = ["end"]; // jobs: `end: null` means "Present"
const skipDirs = new Set(["Templates", "node_modules"]);
const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg"]);

const slugify = (s) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Heading ids as Astro generates them (github-slugger): lowercase, punctuation
// dropped, spaces to hyphens.
const headingId = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || skipDirs.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

function parseNote(path) {
  const text = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return null;
  return {
    data: YAML.parse(match[1]) ?? {},
    body: text.slice(match[0].length),
    // 1-based line of the body's first line in the file, for error messages
    bodyLine: match[0].split("\n").length,
  };
}

// Applies `transform` to the prose parts of each line: fenced code blocks and
// inline code are left as written, and Obsidian comments (`%% … %%`, possibly
// over several lines) are removed.
function mapProse(body, transform) {
  let fence = null;
  let inComment = false;
  return body
    .split("\n")
    .map((line, index) => {
      const fenceMatch = !inComment && line.match(/^\s*(`{3,}|~{3,})/);
      if (fence) {
        if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length)
          fence = null;
        return line;
      }
      if (fenceMatch) {
        fence = fenceMatch[1];
        return line;
      }
      let out = "";
      let rest = line;
      while (rest) {
        if (inComment) {
          const end = rest.indexOf("%%");
          if (end === -1) return out.trimEnd();
          inComment = false;
          rest = rest.slice(end + 2);
          continue;
        }
        const code = rest.match(/(`+)[\s\S]*?\1/);
        const comment = rest.indexOf("%%");
        if (comment !== -1 && (!code || comment < code.index)) {
          out += transform(rest.slice(0, comment), index);
          inComment = true;
          rest = rest.slice(comment + 2);
        } else if (code) {
          out += transform(rest.slice(0, code.index), index) + code[0];
          rest = rest.slice(code.index + code[0].length);
        } else {
          out += transform(rest, index);
          rest = "";
        }
      }
      return out;
    })
    .join("\n");
}

if (!existsSync(vault)) {
  console.error(`Vault not found at ${vault}. Set VAULT_PATH.`);
  process.exit(1);
}

const files = walk(vault);
const filesByName = new Map(files.map((f) => [basename(f).toLowerCase(), f]));
const errors = [];
const outputs = new Map(); // target path -> { data, body, images, source }

// Pass 1: every note by name (Obsidian matches names case-insensitively), and
// where each published one ends up.
const notes = new Map(); // lowercased name or vault path, without .md -> note
for (const file of files.filter((f) => extname(f) === ".md")) {
  const note = parseNote(file);
  const entry = { file, note, published: note?.data.publish === true };
  if (entry.published) {
    const { slug, collection } = note.data;
    entry.collection = collection;
    entry.slug = slug ? String(slug) : slugify(basename(file, ".md"));
  }
  notes.set(basename(file, ".md").toLowerCase(), entry);
  notes.set(relative(vault, file).replace(/\\/g, "/").replace(/\.md$/, "").toLowerCase(), entry);
}

const findNote = (name) => notes.get(name.trim().replace(/\.md$/, "").toLowerCase());

// Pass 2: validate, rewrite links and collect the outputs
for (const { file, note, published, collection, slug } of new Set(notes.values())) {
  if (!published) continue;

  const source = relative(vault, file);
  const { data } = note;
  if (!(collection in required)) {
    errors.push(`${source}: collection must be one of ${Object.keys(required).join(", ")}`);
    continue;
  }

  const missing = required[collection].filter((key) => data[key] == null || data[key] === "");
  if (collection === "projects" && !data.description && !note.body.trim()) {
    missing.push("description (or a body)");
  }
  if (missing.length) {
    errors.push(`${source}: missing ${missing.join(", ")}`);
    continue;
  }

  const target = join(contentDir, collection, `${slug}.md`);
  if (outputs.has(target)) {
    errors.push(`${source}: slug "${slug}" already used by ${outputs.get(target).source}`);
    continue;
  }

  const images = new Map(); // vault file -> file name in content/<collection>/images/
  const imageRef = (name, where) => {
    const found = filesByName.get(basename(name.trim()).toLowerCase());
    if (!found) {
      errors.push(`${where}: image not found: ${name}`);
      return name;
    }
    if (!imageExtensions.has(extname(found).toLowerCase())) {
      errors.push(`${where}: only images can be embedded: ![[${name}]]`);
      return name;
    }
    const ext = extname(found);
    const out = `${slugify(basename(found, ext))}${ext.toLowerCase()}`;
    images.set(found, out);
    return `./images/${out}`;
  };

  // [[Note]], [[Note|alias]], [[Note#Heading]], [[#Heading]] -> Markdown link or text
  const resolveLink = (raw, where) => {
    const [target, alias] = raw.split("|");
    const [name, heading] = target.split("#");
    const text = alias?.trim() || (name.trim() ? basename(name.trim()) : heading.trim());
    const anchor = heading ? `#${headingId(heading)}` : "";
    if (!name.trim()) return anchor ? `[${text}](${anchor})` : text;

    const linked = findNote(name);
    if (!linked?.published) {
      const why = linked ? "is not published" : "does not exist";
      errors.push(`${where}: [[${raw}]] ${why}; reword it or publish the note first`);
      return text;
    }
    if (linked.collection === "posts") return `[${text}](${site.blogUrl}/${linked.slug}/${anchor})`;
    if (linked.collection === "projects") return `[${text}](${site.url}/archive/#${linked.slug})`;
    return text; // jobs and site notes have no page of their own
  };

  const frontmatter = {};
  for (const [key, value] of Object.entries(data)) {
    if (vaultOnly.includes(key)) continue;
    if (value == null && !keepWhenNull.includes(key)) continue;
    if (value === "" || (Array.isArray(value) && value.length === 0)) continue;
    frontmatter[key] = value;
  }
  if (typeof frontmatter.cover === "string") {
    frontmatter.cover = imageRef(frontmatter.cover.replace(/^!?\[\[|\]\]$/g, ""), source);
  }
  // `caseStudy: "[[Post note]]"` -> the post's slug
  const caseStudy = String(frontmatter.caseStudy ?? "").match(/^\[\[([^\]|#]+)/);
  if (caseStudy) {
    const post = findNote(caseStudy[1]);
    if (post?.published && post.collection === "posts") frontmatter.caseStudy = post.slug;
    else errors.push(`${source}: caseStudy [[${caseStudy[1]}]] is not a published post`);
  }

  // Jobs are frontmatter only: the site shows no job body, and the vault's job
  // notes hold private detail that must not reach the public repo.
  if (collection === "jobs") {
    outputs.set(target, { data: frontmatter, body: "", images, source });
    continue;
  }

  let body = mapProse(note.body, (text, index) => {
    const where = `${source}:${note.bodyLine + index}`;
    return text
      .replace(/!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, name, alt) => {
        return `![${alt ?? ""}](${imageRef(name, where)})`;
      })
      .replace(/\[\[([^\]]+)\]\]/g, (_, raw) => resolveLink(raw, where));
  }).trimStart();
  // The title comes from frontmatter; drop a matching H1 at the top of the note.
  const h1 = body.match(/^# (.+)\n+/);
  if (h1 && data.title && h1[1].trim() === String(data.title).trim())
    body = body.slice(h1[0].length);

  outputs.set(target, { data: frontmatter, body, images, source });
}

if (errors.length) {
  console.error(
    `Nothing written. Fix these notes first:\n${errors.map((e) => `  - ${e}`).join("\n")}`,
  );
  process.exit(1);
}

for (const [target, { data, body, images, source }] of outputs) {
  const dir = join(target, "..");
  mkdirSync(dir, { recursive: true });
  // No fields left (contact.md): write an empty block, not YAML's "{}"
  const yaml = Object.keys(data).length ? YAML.stringify(data) : "";
  writeFileSync(target, `---\n${yaml}---\n\n${body.trimEnd()}\n`);
  for (const [from, name] of images) {
    mkdirSync(join(dir, "images"), { recursive: true });
    copyFileSync(from, join(dir, "images", name));
  }
  console.log(`${source} -> ${relative(root, target)}`);
}
console.log(`${outputs.size} note(s) synced from ${vault}`);

// Report content files that no published note produced (never deleted automatically).
const orphans = Object.keys(required)
  .map((collection) => join(contentDir, collection))
  .filter((dir) => existsSync(dir))
  .flatMap((dir) =>
    readdirSync(dir)
      .filter((name) => /\.mdx?$/.test(name))
      .map((name) => join(dir, name)),
  )
  .filter((path) => !outputs.has(path));
if (orphans.length) {
  console.log(
    `\nNot in the vault (left as is):\n${orphans.map((p) => `  - ${relative(root, p)}`).join("\n")}`,
  );
}
