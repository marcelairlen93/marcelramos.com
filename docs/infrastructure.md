# Infrastructure

Repository setup, CI/CD, hosting and deployment. All decisions here were made on 2026-10-29 unless noted.

## Summary

| Concern | Decision |
| --- | --- |
| Hosting | **Cloudflare Workers with static assets**, one Worker per deploy target (not Cloudflare Pages) |
| DNS | `marcelramos.com` zone already on Cloudflare |
| Canonical host | **Apex** `marcelramos.com`; `www.marcelramos.com/*` → apex (301, Cloudflare Redirect Rule) |
| Cloudflare CLI | **Wrangler** with a `wrangler.jsonc` per app, as in the [Astro deploy guide](https://docs.astro.build/en/guides/deploy/cloudflare/) (switched from `cf` on 2026-10-29, see [Cloudflare CLI](#cloudflare-cli)) |
| Deploys | **GitHub Actions**: checks must pass, then `wrangler deploy`. No Cloudflare Git integration (Workers Builds) |
| Previews | **Every PR** gets a `wrangler preview` for each app it changes; URLs posted as a PR comment, previews deleted when the PR closes. Pushes to `development` update a stable `development` preview (2026-10-30). Every preview and production URL is linked in the workflow run (notice + job summary) |
| Launch | The portfolio (`apps/site`) serves `marcelramos.com` since **2026-12-05** (L.6); before that, production served the WIP page. The blog deploys to previews only until its first post (L.8) |
| Repo visibility | **Public since launch** (2026-12-05); private before |
| Git workflow | **Every change goes to `development` first** (features, docs, CI, tooling, dependency updates); `development` → `main` only when Marcel decides, as a **rebase merge** (2026-10-30). Claude asks before every merge. **Linear history**: squash merges, no merge commits (2026-10-30); feature branches are rebased only when they conflict (2026-12-04). See [Git workflow](#git-workflow). Conventional Commit PR titles |
| Dependency updates | **Renovate** |
| Node | **Node 24 (Active LTS)**, pinned in `.nvmrc`, `engines` and CI |
| Package manager | pnpm, version pinned in the root `package.json` `packageManager` field |
| Task runner | **Plain pnpm** (`pnpm -r`, `pnpm --filter`), no Turborepo |
| Git hooks | **Lefthook**, pre-commit only: Prettier + ESLint on staged files |
| Lighthouse CI | Runs on the **built `dist/` output** in CI, fails the PR on budget regressions |
| Analytics | **Cloudflare Web Analytics** (cookieless, no consent banner) |
| License | **MIT for code; content reserved** (posts, bio, photos, résumé) |

## Hosting

Both sites are fully static Astro builds served as [Workers static assets](https://developers.cloudflare.com/workers/static-assets/). Cloudflare recommends Workers over Pages for new projects, and it's free for this traffic level with no bandwidth limit.

| Worker | Source | Custom domain | When |
| --- | --- | --- | --- |
| `marcelramos-wip` | `apps/wip` | None since launch | Served `marcelramos.com` from the first deploy until launch (2026-12-05); deleted in L.7 |
| `marcelramos-site` | `apps/site` | `marcelramos.com` (moved from `wip` at launch) | Production since 2026-12-05 |
| `marcelramos-blog` | `apps/blog` | `blog.marcelramos.com` | Previews until its first post, after the site's launch (L.8) |

- No Worker script: each `wrangler.jsonc` only points `assets.directory` at the app's `dist/`. Not-found handling is `404-page` (serves the app's `404.html`). Preview URLs ignore it: an unknown path there returns a 404 with Cloudflare's plain `Not found` body, even though Wrangler sends the setting and the API echoes it back (checked 2026-11-06 on all three apps; the same WIP build serves its 404 page on `marcelramos.com`). So the 404 page can't be checked on a preview. The `deploy` job checks it on production instead.
- Workers static assets read `_redirects` and `_headers` from each app's `dist/`. `_headers` is shared: the `headersFile()` integration in `packages/config/headers.ts` writes the same file into every app's build: `nosniff`, `Referrer-Policy` and `Permissions-Policy` on every path, and `Cache-Control: public, max-age=31536000, immutable` on `/_astro/*`, whose file names carry content hashes (2026-11-06). The `/blog/*` → `blog.marcelramos.com/:splat` redirect from [technology.md](technology.md#two-sites-one-repo) lives in `apps/site/public/_redirects`; the file is removed until the blog launches (L.5c) and comes back with it (L.8).
- `workers_dev: false`, so production is only reachable on the custom domains. `preview_urls: true` enables the `pr-<number>-<worker>.<subdomain>.workers.dev` Preview URLs; Cloudflare adds `X-Robots-Tag: noindex` to those.
- The `www` redirect is a zone-level Redirect Rule, not code, so it works no matter which Worker is attached to the apex.

### Git workflow

Decided 2026-10-30, so the site and blog can grow feature by feature without touching production:

| Branch | Receives | Deploys |
| --- | --- | --- |
| `main` | Only `development`, when Marcel decides to promote it | Production (the portfolio since launch) |
| `development` | **Every PR**: features, docs, CI, tooling, Renovate updates and content. Branches start from `development` and merge back into it | The stable `development` preview (`development-<worker>.<subdomain>.workers.dev`) on every push |

- **Linear history, no merge commits** (2026-10-30). The repo allows squash and rebase merges only.
- Every PR targets `development` and is **squash** merged (PR title = commit). Nothing goes straight to `main` (2026-10-30).
- **Rebase only on conflict** (2026-12-04). A squash merge always lands as one commit on top of `development`, so history stays linear without rebasing first. Each rebase re-runs CI on the single runner ([Runners](#runners)), so a branch that is merely behind `development` is merged as it is; the CI run on the push to `development` tests the combined result. A branch with conflicts is rebased onto `development` and pushed with `--force-with-lease`. When several PRs are ready, merge them one after another rather than waiting for CI in between.
- `main` only moves when `development` is promoted, so `development` always sits on top of `main`. A rebase merge gives the promoted commits new IDs on `main`, so reset `development` to `main`'s tip right after: `git push --force-with-lease origin origin/main:development` (admin bypass; check `git diff origin/main origin/development` is empty first). `development` can't be deleted, not even by "delete head branch on merge" or an admin ([Repository settings](#repository-settings)).
- **Merging needs Marcel's yes, every time** (2026-10-30). Claude opens PRs and waits for CI, then asks before `gh pr merge`; Claude Code's user settings make `gh pr merge` always prompt. Passing CI is not permission. Rebases and `--force-with-lease` pushes are allowed (`.claude/settings.local.json`).
- **Docs are part of every change** (2026-10-30): a PR updates every doc it makes outdated. Claude Code's docs guard hook blocks opening a PR (or finishing work) when code changed but docs didn't, and its `docs-sync` skill is the checklist. Both live in the user's `~/.claude/`, so they apply to every project.
- **PR template** (2026-10-30): `.github/pull_request_template.md` asks for a summary, the [preparation assessment](frontend-guidelines.md#before-coding-preparation-assessment) written before coding (semantic HTML, accessibility, componentization, SEO; added 2026-11-04), the docs changed, and the [frontend guidelines](frontend-guidelines.md#review-checklist) checklist. The repo `CLAUDE.md` points Claude Code at the same guidelines.
- Placeholder content lived only on `development` and was replaced by synced vault notes in phase 2 (2026-11-04), so `main` never gets fake content. The fake posts the tests build from live in `tests/fixtures/posts/` and never reach `content/`.
- The `development` preview isn't removed by `preview-cleanup.yml` (that only runs for PRs). Delete it by hand after launch: `wrangler preview delete --name development` per app.

### Launch switch

1. Real site is ready on the `development` preview and passes the quality targets, with no placeholder content left (phase 2). Rebase `development` onto `main`, then merge the `development` → `main` PR as a **rebase merge**: every feature commit lands on `main` in order, with no merge commit. Then reset `development` to `main` ([Git workflow](#git-workflow)).
2. Move the `marcelramos.com` custom domain route from `apps/wip/wrangler.jsonc` to `apps/site/wrangler.jsonc`, and set `PRODUCTION_APPS` in `ci.yml` to `["site"]` (deployed by CI). The portfolio's links to the blog are already hidden (L.5c).
3. Make the repo public, turn on rulesets (see [Repository settings](#repository-settings)), and in Settings → Actions → General require approval for workflow runs from all outside collaborators. The approval setting is what keeps fork pull requests off the self-hosted runner, because a fork can edit its own workflow files ([Runners](#runners)).
4. Delete the `marcelramos-wip` Worker and `apps/wip` in a follow-up PR.

Steps 1–3 were done on 2026-12-05 (L.6). In CI, `wrangler deploy` moves a Custom Domain from another Worker without asking (it overrides the existing origin when there is no terminal), so the first `site` deploy took `marcelramos.com` from `marcelramos-wip` in one step. The Cloudflare secrets stayed repository secrets (see [Secrets and environments](#secrets-and-environments)).

The blog launches later, with its first post (decided 2026-12-04, replacing the 2026-11-05 plan to launch it with the site): add the `blog.marcelramos.com` route to `apps/blog/wrangler.jsonc`, add `blog` to `PRODUCTION_APPS`, and bring back the portfolio's blog links, in one PR ([L.8](README.md#launch-breakdown)): drop `blogLinks={false}` from `apps/site/src/layouts/BaseLayout.astro`, then the `blogLinks` switch in PageShell, SiteHeader and Footer and the `blog` parameter of `siteNav`, since nothing else turns them off; restore `apps/site/public/_redirects` and the repo README's blog link; update the site tests that check the links are gone; and remove the L.5c notes in components.md, content-structure.md, features.md, technology.md and this file.

## Cloudflare CLI

[Wrangler](https://developers.cloudflare.com/workers/wrangler/), configured the way the [Astro Cloudflare guide](https://docs.astro.build/en/guides/deploy/cloudflare/) does it for fully static sites:

- Wrangler is a dev dependency of each deployable app, next to its `wrangler.jsonc` (`name`, `compatibility_date`, `assets`, `workers_dev`, `preview_urls`, an empty `previews` block that `wrangler preview` requires, custom domain `routes`).
- No Astro adapter. `@astrojs/cloudflare` is only for on-demand rendering; Wrangler uploads the static `dist/` as is.
- Commands: `astro build`, then `wrangler deploy` (production) or `wrangler preview --name pr-<number>` (PRs). `wrangler deploy --dry-run` validates the config without credentials.
- `WRANGLER_SEND_METRICS=false` in CI.

**Why not `cf`** (the original choice): a prototype on 2026-10-29 showed that `cf build` detects Astro and expects Astro to emit Cloudflare's Build Output, which only the `@astrojs/cloudflare` adapter does. Its automatic configuration installed the adapter and Wrangler and wrote a `wrangler.jsonc` anyway. The adapter-free route (`assetsDirectory` in an experimental `wrangler.config.ts`) is skipped once Astro is detected. Wrangler is stable, needs no adapter, and matches Astro's own docs. Revisit `cf` when it leaves beta.

## CI/CD (GitHub Actions)

Three workflows. Actions are pinned to major versions; Renovate keeps them current. pnpm comes from `pnpm/action-setup` (reads `packageManager`), Node from `.nvmrc`.

### Runners

The jobs that need time run on `vars.RUNNER`, or on `ubuntu-latest` when the variable is unset (2026-11-19, after the private-repo Actions minutes ran out): `checks` and the `preview` and `deploy` jobs. Pull requests from forks always get `ubuntu-latest` (L.5b): `checks` only takes `vars.RUNNER` for pushes and same-repo pull requests, and `preview` and `deploy` never run for fork pull requests.

The short jobs always run on `ubuntu-latest` (2026-12-04): `changes` in `ci.yml`, `pr-title.yml` and `preview-cleanup.yml`. They take seconds, but on the single runner they waited behind every queued `checks` job (the PR title check waited up to 40 minutes), and `checks` itself queued twice, once for `changes` and again for itself. They cost about one GitHub-hosted minute per run (two for `preview-cleanup`), well within the free plan's monthly minutes.

- With the repository variable `RUNNER=self-hosted`, jobs run on Marcel's always-on Windows PC: one self-hosted Linux runner (Ubuntu in WSL2, as a systemd service, started at boot by a Windows scheduled task), so jobs run one at a time. The runner user has passwordless `sudo`, like GitHub-hosted runners, so `playwright install --with-deps` works.
- One runner, not two (2026-11-23): two runners on one PC share its home directory and `localhost`. One job's pnpm setup replaced the binary under another runner's tests (`pnpm: not found`, 2026-11-20), and parallel Playwright runs clashed on the fixed ports 4320–4324 (`localhost:4323 is already used`, 2026-11-22). `pnpm/action-setup` still installs pnpm into the runner's own `runner.temp` (`dest`) instead of the default `~/setup-pnpm`, so a second runner wouldn't bring back the first clash.
- Delete the variable to go back to GitHub-hosted `ubuntu-latest`. If the PC is off, jobs wait in the queue; they don't fall back on their own.
- Self-hosted runners run any workflow code a pull request brings. In a private repo only collaborators can open one; since the repo went public at launch, anyone can, from a fork. The `runs-on` rule above keeps fork pull requests off the PC, but on its own it isn't enough: a `pull_request` run uses the workflow files from the pull request itself, so a fork can edit `runs-on` back to `self-hosted`. The gate is the Actions setting that requires approval for workflow runs from all outside collaborators ([launch switch](#launch-switch) step 3, on since 2026-12-05). Before approving a fork's run, check that its diff doesn't touch `.github/`. Without that setting, delete the variable or remove the runner before making the repo public.

### `ci.yml`: on pull request and push to `main` or `development`

```
changes ──► checks ──► preview   (PR from a same-repo branch → pr-<number>;
                  │                push to development → development)
                  └──► deploy    (push to main only)
```

| Job | What it does |
| --- | --- |
| `changes` | `dorny/paths-filter` decides which apps are affected. A change in `packages/`, `content/`, the root lockfile or root config counts for every app; `apps/<name>/` and `tests/<name>/` count for that app, `tests/site-posts/` and `tests/blog-posts/` for `site` and `blog`, and the fake posts (`tests/fixtures/posts/`, `scripts/build-fixtures.mjs`) for both. Pushes to `main` compare with the previous commit, pushes to `development` with `main`. Outputs a JSON list such as `["wip"]` |
| `checks` | `pnpm install --frozen-lockfile` (pnpm store cached) → `prettier --check` → `eslint` → `astro check` / `tsc` → `pnpm test:unit` → build affected apps, then `site` and `blog` again from the fake posts into `dist-fixtures/` (`pnpm build:fixtures`; a failure fails the build step) → Playwright + axe (and the JS budget) on both builds → Lighthouse CI on each app's `dist/`, plus the blog's `dist-fixtures/` as `blog-posts`, the only build with post and tag pages until the first real post (scores, LCP, CLS, page weight). Format, lint, type checks and unit tests always run; the rest is skipped when no app is affected (e.g. docs-only PRs) |
| `preview` | `wrangler preview --name pr-<number>` (PRs) or `--name development` (pushes to `development`) per affected app. PRs also get one sticky comment with the URLs. Skipped for fork PRs, which get no secrets, and for Renovate PRs (`renovate/…` branches), where nobody looks at a preview and the job only takes runner time |
| `deploy` | `wrangler deploy` per affected app listed in `PRODUCTION_APPS` (`site` since launch; `blog` joins at L.8; `wip` before launch), then a 404 page check on each of its domains: a path that can't exist must return 404 with the app's "This page doesn't exist." page (retried for about 30 s while the version propagates). A failed check fails the job; the new version stays live. Uses `concurrency: production` so deploys never overlap; runs in the `production` GitHub environment, which only accepts deployments from `main` |

Every preview and production URL is shown as a link in the job summary and as a **notice annotation**, which GitHub lists at the top of the run page. Since launch, the `preview` and `deploy` jobs also run in a GitHub environment (`preview`, `production`) with its `url`, so the link appears in the run graph and the PR's "Deployments" box too. The preview's `url` is the site's Preview URL, or the first app's when the site didn't change.

Build artifacts from `checks` are uploaded and reused by `preview`/`deploy`, so what was tested is what ships. Only `dist/` is uploaded, never `dist-fixtures/`, and kept for 1 day: only `preview`/`deploy` in the same run read it, so re-run the whole workflow rather than one deploy job after that. Playwright reports (on failure) and Lighthouse reports are uploaded as artifacts too, kept for 7 days, and a failed report upload (such as a full artifact storage quota) doesn't fail the job.

New apps: add a filter to `changes`, a project entry to `playwright.config.ts` and tests in `tests/<name>/`.

### `preview-cleanup.yml`: on pull request closed

Runs `wrangler preview delete --name pr-<number>` for every app. An app without a preview for that PR only logs a warning. Skipped for fork and Renovate PRs, which never get previews.

### `pr-title.yml`: on pull request opened/edited

Checks the PR title is a [Conventional Commit](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`, `test:`, `perf:`, and `content:` for vault syncs; optional scope such as `feat(blog):`). Feature PRs are squash merged, so the PR title becomes the commit on `development` or `main` (and, after the launch rebase merge, on `main`).

### Secrets and environments

| Name | Kind | Scope |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Secret | Account-owned token. Account: *Workers: Admin* (only Admin can create Workers, and the first deploy of each app creates one); Zone `marcelramos.com`: *Workers Routes: Edit* (Custom Domains). Nothing else: Custom Domains create their own DNS records, so no *DNS: Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | Required so Wrangler never prompts for an account |
| `production` | GitHub environment | Created at launch (2026-12-05), when the repo went public (environments aren't available for private repos on the free plan). Deployments from `main` only. It holds **no secrets**: both Cloudflare secrets stay repository secrets, used only by the `preview` and `deploy` steps (Marcel, 2026-12-05). The `preview` job needs them too, and a token that can upload previews can also deploy, so moving them into `production` would only break previews. The `preview` environment has no rules; it only shows the link |

Token permissions were checked against the [Workers roles](https://developers.cloudflare.com/workers/authorization/workers/) docs on 2026-10-29 (they apply to Wrangler and `cf` alike). The rule is least privilege: once every app's Worker exists, *Workers: Admin* can drop to *Workers: Editor* (deploys only, no create or delete). Add *DNS: Edit* only if a deploy fails with a DNS authorization error.

## Repository settings

| Setting | Value |
| --- | --- |
| Visibility | Public since launch (2026-12-05) |
| Description, homepage, topics | Set 2026-12-05: a one-line description, `https://marcelramos.com`, and topics (`portfolio`, `astro`, `accessibility`, `cloudflare-workers`…) |
| Merge methods | **Squash** for every PR (default commit message = PR title + description); **rebase** only for the `development` → `main` promotion; merge commits off |
| Delete head branch on merge | On |
| Auto-merge | On since launch (2026-12-05). Renovate still merges on its own (`platformAutomerge: false`); since `development` requires CI (2026-12-05) it could switch to GitHub auto-merge |
| Branch names | `feat/…`, `fix/…`, `docs/…`, `chore/…`, `ci/…` |
| Rulesets on `main` | **Active since launch** (2026-12-05; unavailable for private repos on the free plan): require a PR, require the `Checks` and `PR title` checks to pass, linear history, block force pushes and deletion. Admin bypass allowed for emergencies |
| Ruleset on `development` | **Active since 2026-12-05**, the same rules as `main`: require a PR (squash or rebase), require the `Checks` and `PR title` checks, linear history, block force pushes. Admin bypass allowed, for resetting `development` to `main` after a promotion. Deletion is blocked by a separate ruleset, "development: no deletion", with **no bypass**: on 2026-12-05 "delete head branch on merge" deleted `development` after a promotion, because it runs as the admin who merged and the first ruleset lets admins bypass it. Rules from every ruleset apply, so the admin bypass in one doesn't lift the other |
| Security | Secret scanning and push protection on, private vulnerability reporting on ([SECURITY.md](../SECURITY.md)) (2026-12-05). Dependabot alerts on; Dependabot security updates off, because their PRs target `main`: Renovate fixes alerts through `development` |
| Issues | Issue forms in `.github/ISSUE_TEMPLATE/` (bug report only, no blank issues); Projects and Wiki off |
| Fork pull request workflows | Require approval for all outside collaborators (since launch, 2026-12-05), so fork code never reaches the self-hosted runner unreviewed ([Runners](#runners)) |

Before launch nothing was enforced; now the rulesets block direct pushes to `main` and `development`.

## Dependency updates (Renovate)

- Renovate GitHub App (installed 2026-10-29), config in `renovate.json` extending `config:recommended`. Run logs are on the [Mend developer portal](https://developer.mend.io/github/marcelairlen93/marcelramos.com); pending updates are listed in the Dependency Dashboard issue.
- `baseBranchPatterns: ["development"]`: Renovate PRs target `development`, like every other change (2026-10-30). Renovate reads `renovate.json` from the default branch, so this takes effect once it reaches `main`; until then Renovate keeps targeting `main`.
- `:semanticCommits` is forced on so Renovate PR titles (`chore(deps): …`, `fix(deps): …`) pass the `pr-title` check.
- Weekly schedule (`schedule:weekly`: Monday before 4 am, UTC); groups: Astro + integrations, lint/format tooling, test tooling, GitHub Actions, Wrangler.
- **Dev dependencies in one PR** (2026-12-04): every patch and minor update of a dev dependency (except `0.x` packages and Astro) goes into one weekly "dev dependencies" PR, which overrides the lint, test and Wrangler groups for those updates; the groups still apply to their majors and `0.x` updates. Why: Renovate only auto-merges a branch that is up to date with `development`, so every merge into `development` rebases each auto-merge PR and restarts its CI. With five PRs on the single runner ([Runners](#runners)) that meant 16 cancelled CI runs in 45 minutes on 2026-12-04; with one PR, each merge restarts one run.
- `minimumReleaseAge: "3 days"`: Renovate waits before proposing a release. It also keeps Renovate PRs clear of pnpm's own release-age check (see [Local tooling](#local-tooling)).
- Patch and minor updates of dev dependencies auto-merge into `development` once CI passes (Renovate merges them, not Claude); majors, runtime deps and `0.x` packages (where a minor can break, e.g. `eslint-plugin-jsx-a11y-x`) need review. Renovate merges them itself (`platformAutomerge: false`), chosen when `development` had no rule that required checks; it has one since 2026-12-05.
- Lockfile maintenance monthly (first day of the month). Node and `@types/node` major updates disabled (moved manually between LTS lines).

## Local tooling

| Tool | Setup |
| --- | --- |
| Node | 24 LTS in `.nvmrc`; `engines.node: ">=24 <25"`. Locally switch with `nvm use 24` (nvm-windows has 24.22.2 installed; machine default is currently 26) |
| pnpm | `packageManager: "pnpm@12.18.0"` in root `package.json`; install with `corepack enable pnpm` (Corepack ships with Node 24, not with 25+) |
| Supply chain | pnpm 12 refuses packages published less than a day ago and dependency install scripts by default. Allowed install scripts are listed under `allowBuilds` in `pnpm-workspace.yaml`; a release needed before it is a day old goes under `minimumReleaseAgeExclude` there, and comes out once the lockfile moves past it (none listed since 2026-11-08). `packageExtensions` there adds `@emnapi/runtime` 1.11.3 to `@astrojs/astro2tsx` 0.1.3, which pins the matching `@emnapi/core` but not the runtime; without it a lockfile refresh can give it rolldown's 2.0 beta runtime, and `astro check` crashes on load (2026-11-08). Remove it once `@astrojs/check` ships an `astro2tsx` that declares the runtime |
| Lefthook | `lefthook.yml`; pre-commit runs `prettier --write` and `eslint --fix` on staged files and re-stages them. Installed by the `prepare` script on `pnpm install`. No commit-msg hook (PR titles are checked in CI) |
| Lint | ESLint 10 flat config: `@eslint/js`, `typescript-eslint`, `eslint-plugin-astro` with its `jsx-a11y-recommended` rules. Uses the `eslint-plugin-jsx-a11y-x` fork because `eslint-plugin-jsx-a11y` doesn't support ESLint 10 yet |
| TypeScript | 6.x, because `@astrojs/check` doesn't support TypeScript 7 yet |
| Editor | `.editorconfig`; `.vscode/extensions.json` recommends Astro, ESLint, Prettier |
| Line endings | `.gitattributes` with `* text=auto eol=lf` (developing on Windows) |

### Claude Code

Project-level Claude Code config, committed so it applies on any machine (added 2026-10-31). Personal permissions stay in the gitignored `.claude/settings.local.json`; the docs guard hook, `docs-sync` and the design plugins live in the user's `~/.claude/`.

| File | What it does |
| --- | --- |
| `.mcp.json` | Astro docs MCP server (`https://mcp.docs.astro.build/mcp`), for Astro 7 APIs that general doc indexes may lag on |
| `.claude/settings.json` | Hooks: `PreToolUse` asks before an edit to `content/**` (synced from the vault) or `pnpm-lock.yaml`; `PostToolUse` runs Prettier on the edited file with the same file types as Lefthook |
| `.claude/hooks/*.mjs` | The two hook scripts (`guard-generated.mjs`, `format-on-edit.mjs`) |
| `.claude/skills/content-pr/` | `/content-pr <slug>`: sync the vault, check, commit and open a `content:` PR into `development` (user-invoked only; never merges) |
| `.claude/skills/new-component/` | `/new-component <Name>`: build a component per the frontend guidelines and its spec, starting from `template.astro` |
| `.claude/agents/design-system-reviewer.md` | Read-only reviewer that checks a UI diff against the guidelines and design-system specs |
| `DESIGN.md` | Index of `docs/design-system/`, so design tools that read a `DESIGN.md` use the real spec |
| `PRODUCT.md` | Product record for Impeccable and other design tools: audiences, purpose, positioning, public facts, evidence on hand, principles. Written by `/impeccable init` (2026-11-02) |
| `apps/site/.impeccable/critique/` | Saved `/impeccable critique` reports, which `/impeccable polish` reads for its priorities |

## Analytics

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/), cookieless, so no consent banner. Set up in the dashboard, not in the repo (checked 2026-11-05):

- One Web Analytics site for the `marcelramos.com` zone, with **automatic setup**: Cloudflare injects the beacon into HTML responses at the edge. Its rule matches every host and path, so `marcelramos.com` and `blog.marcelramos.com` both report to it once their Workers have the custom domains; filter by hostname in the dashboard to split them.
- EU visitor data is excluded (the dashboard's "Enable, excluding visitor data in the EU" option).
- No snippet in the apps: adding one would load the beacon twice and count visits twice. To move to a manual snippet, turn automatic setup off first.
- Preview URLs are on `workers.dev`, outside the zone, so previews get no beacon and don't count as visits.
- The beacon (`static.cloudflareinsights.com/beacon.min.js`, about 10 KB gzipped) is a third-party script outside the 5 KB home JS budget ([quality targets](technology.md#quality-targets)). The budget tests run against `astro preview`, which never has it.

## License

- `LICENSE`: MIT, covering the code.
- The README and `content/README.md` state that everything in `content/`, plus images in `apps/*/src/assets/` and the résumé PDF, is © Marcel Ramos, all rights reserved.
- No design credit in the footer since Paper (2026-11-02); the repo README names the earlier direction's references under Credits ([Attribution](README.md#attribution)).

## Files this adds to the repo

```
.
├── .github/
│   ├── ISSUE_TEMPLATE/            # bug report form; blank issues off, security reports go to private reporting
│   ├── pull_request_template.md   # summary, preparation assessment, docs changed, frontend checklist
│   └── workflows/
│       ├── ci.yml
│       ├── preview-cleanup.yml
│       └── pr-title.yml
├── .vscode/extensions.json
├── apps/
│   ├── wip/                    # the pre-launch "new site in progress" page (no domain since launch; deleted in L.7)
│   │   └── wrangler.jsonc
│   ├── site/                   # marcelramos.com (since launch, 2026-12-05)
│   │   └── wrangler.jsonc
│   └── blog/                   # blog.marcelramos.com (previews only until its first post, L.8)
│       └── wrangler.jsonc
├── tests/<app>/                # Playwright + axe specs per app
├── tests/site-posts/, tests/blog-posts/  # specs against dist-fixtures/ (the fake posts)
├── tests/budgets.ts            # shared JS budget check, used by tests/<app>/budgets.spec.ts
├── tests/unit/                 # Node unit tests (pnpm test:unit)
├── tests/fixtures/             # fixture vaults for the sync tests; posts/: the fake posts
├── scripts/build-fixtures.mjs  # pnpm build:fixtures
├── .claude/                    # Claude Code: settings.json (hooks), hooks/, skills/, agents/
├── .mcp.json                   # project MCP servers (Astro docs)
├── CLAUDE.md                   # instructions for Claude Code: workflow, guidelines, commands
├── DESIGN.md                   # index of docs/design-system/ for design tools
├── PRODUCT.md                  # product record: audiences, purpose, positioning, evidence
├── .editorconfig
├── .gitattributes
├── .nvmrc
├── .prettierrc.json, .prettierignore
├── eslint.config.js
├── lefthook.yml
├── lighthouserc.cjs            # LHCI_APP=<app> picks the app, LHCI_DIST the build
├── playwright.config.ts
├── package.json, pnpm-workspace.yaml, tsconfig.json
├── renovate.json
├── CONTRIBUTING.md             # what contributions fit a personal site, how to report a bug
├── SECURITY.md                 # private vulnerability reporting
└── LICENSE
```

## Setup checklist (manual, outside the repo)

- [x] Create the Cloudflare API token and add `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` as repository secrets (done 2026-10-29)
- [x] Set repo merge settings: squash (title = PR title, body = PR description), delete branch on merge (done 2026-10-29); rebase merge allowed, merge commits off (2026-10-30)
- [x] Register the account's `workers.dev` subdomain **`marcelramos`**, which Preview URLs need (`<preview>-<worker>.marcelramos.workers.dev`); without it `wrangler preview` returns no URL (done 2026-10-30)
- [x] Install the Renovate GitHub App on the repo (done 2026-10-29)
- [x] Merge the Renovate onboarding PR ("Configure Renovate"), which carries the project `renovate.json` (done 2026-10-29)
- [x] Before the first production deploy: remove any existing DNS record on the apex `marcelramos.com`, so the Worker Custom Domain can create its own (checked 2026-12-04: the only apex web record is the Worker's)
- [x] Add the `www` → apex Redirect Rule (and a proxied `www` DNS record so it resolves) (checked 2026-12-04: "www to apex", 301, path and query kept)
- [x] Enable Web Analytics for the `marcelramos.com` zone with automatic setup, which covers both hostnames ([Analytics](#analytics), done 2026-10-03)
- [x] Create the `development` branch from `main` (done 2026-10-30)
- [x] Run one `wrangler deploy` of `apps/site` so the `marcelramos-site` Worker exists and gets Preview URLs (no route, so nothing public) (done 2026-10-30)
- [x] The `marcelramos-blog` Worker exists and gets Preview URLs (no route, so nothing public); confirmed by the first blog preview in PR #37 (2026-11-03)
- [x] At launch: make the repo public, require approval for fork pull request workflows from all outside collaborators, create the `main` ruleset, enable auto-merge, create the `production` environment (`main` only; the secrets stay repository secrets), and add `environment: { name, url }` to the `preview` and `deploy` jobs (done 2026-12-05)
- [x] After launch: the `development` ruleset, the repo description, homepage and topics, secret scanning with push protection, private vulnerability reporting, Projects off (done 2026-12-05)
