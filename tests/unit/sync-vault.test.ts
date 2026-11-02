// Runs scripts/sync-vault.mjs against the fixture vaults in tests/fixtures/,
// writing into a temporary folder instead of content/.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const out = mkdtempSync(join(tmpdir(), "sync-vault-"));
after(() => rmSync(out, { recursive: true, force: true }));

function sync(vault: string, contentDir: string) {
  return spawnSync(process.execPath, ["scripts/sync-vault.mjs"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, VAULT_PATH: `tests/fixtures/${vault}`, CONTENT_DIR: contentDir },
  });
}

describe("sync-vault: published links", () => {
  const ok = join(out, "ok");
  const run = sync("vault-ok", ok);
  const post = () => readFileSync(join(ok, "posts", "hello-world.md"), "utf8");

  it("succeeds", () => assert.equal(run.status, 0, run.stderr));

  it("links posts on the blog, with heading anchors and aliases", () => {
    assert.match(post(), /\[Second Post\]\(https:\/\/blog\.marcelramos\.com\/second\/\)/);
    assert.match(post(), /\[alias text\]\(https:\/\/blog\.marcelramos\.com\/second\/\)/);
    assert.match(post(), /\(https:\/\/blog\.marcelramos\.com\/second\/#part-two-details\)/);
    assert.match(post(), /\[Local Heading\]\(#local-heading\)/);
  });

  it("links projects to the archive and turns job links into text", () => {
    assert.match(
      post(),
      /\[Fixture Project\]\(https:\/\/marcelramos\.com\/archive\/#fixture-project\)/,
    );
    assert.match(post(), /Job: my job\./);
  });

  it("leaves code alone and removes comments", () => {
    assert.match(post(), /`\[\[Private Note\]\]`/);
    assert.match(post(), /\[\[Private Note\]\] in a code block stays too/);
    assert.equal(post().match(/Private Note/g)?.length, 2);
    assert.doesNotMatch(post(), /%%|hidden|a comment/);
  });

  it("copies embedded images and drops the repeated H1", () => {
    assert.match(post(), /!\[A diagram\]\(\.\/images\/diagram\.png\)/);
    assert.ok(existsSync(join(ok, "posts", "images", "diagram.png")));
    assert.doesNotMatch(post(), /^# Hello World/m);
  });

  it("resolves caseStudy to the post slug and strips vault-only fields", () => {
    const project = readFileSync(join(ok, "projects", "fixture-project.md"), "utf8");
    assert.match(project, /^caseStudy: hello-world$/m);
    assert.doesNotMatch(post(), /^(publish|collection|status):/m);
  });

  it("writes jobs as frontmatter only, without the note body", () => {
    const job = readFileSync(join(ok, "jobs", "fixture-job.md"), "utf8");
    assert.match(job, /^company: Fixture Co$/m);
    assert.doesNotMatch(job, /Did things/);
  });

  it("never writes unpublished notes", () => {
    assert.ok(!existsSync(join(ok, "posts", "private-note.md")));
  });
});

describe("sync-vault: broken links", () => {
  const broken = join(out, "broken");
  const run = sync("vault-broken", broken);

  it("fails and writes nothing", () => {
    assert.equal(run.status, 1);
    assert.ok(!existsSync(broken));
  });

  it("names the note, line and link for each problem", () => {
    assert.match(run.stderr, /Broken Post\.md:10: \[\[Private Note\]\] is not published/);
    assert.match(run.stderr, /Broken Post\.md:10: \[\[Missing Note\]\] does not exist/);
    assert.match(run.stderr, /Broken Post\.md:11: only images can be embedded/);
    assert.match(
      run.stderr,
      /Bad Project\.md: caseStudy \[\[Private Note\]\] is not a published post/,
    );
  });
});
