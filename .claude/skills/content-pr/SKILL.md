---
name: content-pr
description: Sync the notes marked publish true in the Obsidian vault into content/ and open a content PR into development. Use when Marcel asks to publish, sync or ship vault content to the site.
disable-model-invocation: true
argument-hint: <slug> [what changed]
---

# Content PR

Publishes vault notes (`../knowledge-base`, `publish: true`) to the site through a PR, as described in `../knowledge-base/CLAUDE.md` (Publishing workflow) and [docs/content-structure.md](../../../docs/content-structure.md#content-source-obsidian-vault).

`$ARGUMENTS` is the branch slug, optionally followed by a short summary. If no slug is given, ask for one.

## Steps

1. **Clean start.** `git status --short` must be empty. If not, stop and tell Marcel what is uncommitted.
2. **Branch from `development`:**
   ```sh
   git switch development && git pull --rebase
   git switch -c content/<slug>
   ```
3. **Sync:** `pnpm content:sync`. If it fails (an unpublished wikilink, a schema field, a non-image embed), show the note, line and message, and stop. The fix belongs in the vault, never in `content/`.
4. **Review the diff:** `git status --short content` and `git diff --stat content`. Show Marcel which files were added, changed and listed as having no vault source. Never commit private notes: only files the sync wrote under `content/`.
5. **Check:** `pnpm test:unit` and `pnpm build`. Stop on any failure.
6. **Commit and push:**
   ```sh
   git add content
   git commit -m "content: <what changed>"
   git push -u origin HEAD
   ```
7. **Open the PR** into `development` with a Conventional Commit title, and fill in the PR template (summary, docs changed, checklist):
   ```sh
   gh pr create --base development --title "content: <what changed>" --body "<summary>"
   ```
8. Show Marcel the PR link. **Never merge**; wait for Marcel's yes. After it merges, remind him to set `status: published` on the vault note.
