// Copies notes marked `publish: true` from the Obsidian vault into content/<collection>/.
// Usage: pnpm content:sync   (vault path: VAULT_PATH, default ../knowledge-base)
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

const root = fileURLToPath(new URL("..", import.meta.url));
const vault = resolve(root, process.env.VAULT_PATH ?? "../knowledge-base");
const contentDir = join(root, "content");

// Required fields per collection, from docs/content-structure.md
const required = {
  jobs: ["company", "title", "start"],
  projects: ["title", "date", "tech"],
  posts: ["title", "description", "pubDate"],
  site: [],
};
const vaultOnly = ["publish", "collection", "slug", "status", "type"];
const keepWhenNull = ["end"]; // jobs: `end: null` means "Present"
const skipDirs = new Set(["Templates", "node_modules"]);

const slugify = (s) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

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
  return { data: YAML.parse(match[1]) ?? {}, body: text.slice(match[0].length) };
}

if (!existsSync(vault)) {
  console.error(`Vault not found at ${vault}. Set VAULT_PATH.`);
  process.exit(1);
}

const files = walk(vault);
const filesByName = new Map(files.map((f) => [basename(f), f]));
const errors = [];
const outputs = new Map(); // target path -> { data, body, images, source }

for (const file of files.filter((f) => extname(f) === ".md")) {
  const note = parseNote(file);
  if (note?.data.publish !== true) continue;

  const source = relative(vault, file);
  const { data } = note;
  const collection = data.collection;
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

  const slug = data.slug ? String(data.slug) : slugify(basename(file, ".md"));
  const target = join(contentDir, collection, `${slug}.md`);
  if (outputs.has(target)) {
    errors.push(`${source}: slug "${slug}" already used by ${outputs.get(target).source}`);
    continue;
  }

  const images = new Map(); // vault file -> file name in content/<collection>/images/
  const imageRef = (name) => {
    const found = filesByName.get(basename(name.trim()));
    if (!found) {
      errors.push(`${source}: image not found: ${name}`);
      return name;
    }
    const ext = extname(found);
    const out = `${slugify(basename(found, ext))}${ext.toLowerCase()}`;
    images.set(found, out);
    return `./images/${out}`;
  };

  const frontmatter = {};
  for (const [key, value] of Object.entries(data)) {
    if (vaultOnly.includes(key)) continue;
    if (value == null && !keepWhenNull.includes(key)) continue;
    if (value === "" || (Array.isArray(value) && value.length === 0)) continue;
    frontmatter[key] = value;
  }
  if (typeof frontmatter.cover === "string") {
    frontmatter.cover = imageRef(frontmatter.cover.replace(/^\[\[|\]\]$/g, ""));
  }

  let body = note.body.trimStart();
  // The title comes from frontmatter; drop a matching H1 at the top of the note.
  const h1 = body.match(/^# (.+)\n+/);
  if (h1 && data.title && h1[1].trim() === String(data.title).trim())
    body = body.slice(h1[0].length);
  body = body
    .replace(
      /!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g,
      (_, name, alt) => `![${alt ?? ""}](${imageRef(name)})`,
    )
    .replace(
      /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,
      (_, name, alias) => alias ?? basename(name.trim()),
    );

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
  writeFileSync(target, `---\n${YAML.stringify(data)}---\n\n${body.trimEnd()}\n`);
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
