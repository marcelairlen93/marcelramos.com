# Infrastructure

Repository setup, CI/CD, hosting and deployment. All decisions here were made on 2026-10-29 unless noted.

## Summary

| Concern | Decision |
| --- | --- |
| Hosting | **Cloudflare Workers with static assets**, one Worker per deploy target (not Cloudflare Pages) |
| DNS | `marcelramos.com` zone already on Cloudflare |
| Canonical host | **Apex** `marcelramos.com`; `www.marcelramos.com/*` → apex (301, Cloudflare Redirect Rule) |
| Cloudflare CLI | **`cf`** with a typed `cloudflare.config.ts` per app; no Wrangler config files. Wrangler only via `npx` for commands `cf` lacks (e.g. `tail`) |
| Deploys | **GitHub Actions**: checks must pass, then `cf deploy`. No Cloudflare Git integration (Workers Builds) |
| Previews | **Every PR** gets a `cf previews deploy` for each app it changes; URLs posted as a PR comment |
| Pre-launch | Production serves the **WIP page** until launch; real apps only deploy to previews |
| Repo visibility | **Private now, public at launch** |
| Git workflow | Short-lived branches → PR to `main`, **squash merge only**, Conventional Commit PR titles |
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
| `marcelramos-wip` | `apps/wip` | `marcelramos.com` | From the first deploy until launch |
| `marcelramos-site` | `apps/site` | `marcelramos.com` (moved from `wip` at launch) | Previews until launch |
| `marcelramos-blog` | `apps/blog` | `blog.marcelramos.com` | Previews until the blog launches |

- No Worker script: each config only points at the app's `dist/` as the assets directory. Not-found handling is `404-page` (serves the app's `404.html`).
- `_redirects` and `_headers` files in each app's `public/` folder are supported by Workers static assets. The `/blog/*` → `blog.marcelramos.com/:splat` redirect from [technology.md](technology.md#two-sites-one-repo) lives in `apps/site/public/_redirects`.
- `workers.dev` URLs are disabled for production Workers so the only public hostnames are the custom domains.
- The `www` redirect is a zone-level Redirect Rule, not code, so it works no matter which Worker is attached to the apex.

### Launch switch

1. Real site is ready on a preview URL and passes the quality targets.
2. Detach `marcelramos.com` from `marcelramos-wip`, attach it to `marcelramos-site` (in `cloudflare.config.ts`, deployed by CI).
3. Make the repo public, turn on rulesets (see [Repository settings](#repository-settings)).
4. Delete the `marcelramos-wip` Worker and `apps/wip` in a follow-up PR.

The blog launches the same way by attaching `blog.marcelramos.com` to `marcelramos-blog`.

## Cloudflare CLI

New project with no Wrangler file, so we use [`cf`](https://developers.cloudflare.com/cf/) (beta) per the [cf-for-agents guidance](https://developers.cloudflare.com/cf/agents/):

- `cf` is a dev dependency of the root workspace; each deployable app has its own `cloudflare.config.ts` (`defineConfig`, `worker.name`, `compatibilityDate`, assets directory, custom domain).
- Commit `cloudflare.config.ts`. Without it, `cf` runs automatic configuration in CI and edits files without review.
- Never add a `wrangler.jsonc`. Product docs that show Wrangler config are translated to `cf` using the [Wrangler → cf reference](https://developers.cloudflare.com/cf/wrangler/reference/).
- Beta risk is accepted: the project only uses `build`, `deploy` and `previews deploy`. Previews "can change during the beta"; if they break, the preview job is the only thing affected.
- `CF_SEND_TELEMETRY=false` in CI.

## CI/CD (GitHub Actions)

Two workflows. Actions are pinned to major versions; Renovate keeps them current.

### `ci.yml`: on pull request and push to `main`

```
changes ──► checks ──► preview   (PR, same-repo branches only)
                  └──► deploy    (push to main only)
```

| Job | What it does |
| --- | --- |
| `changes` | `dorny/paths-filter` decides which apps are affected. A change in `packages/`, `content/`, the root lockfile or root config counts for every app; `apps/<name>/` counts for that app |
| `checks` | `pnpm install --frozen-lockfile` (pnpm store cached) → `prettier --check` → `eslint` → `astro check` → build affected apps → Playwright + axe → Lighthouse CI on each app's `dist/` |
| `preview` | `cf previews deploy` per affected app (preview named after the branch), then one sticky PR comment with the URLs. Skipped for fork PRs, which get no secrets |
| `deploy` | `cf deploy --prebuilt --mode production` per affected app that has a production domain (pre-launch: only `wip`). Uses `concurrency: production` so deploys never overlap; runs in the `production` GitHub environment once the repo is public |

Build artifacts from `checks` are uploaded and reused by `preview`/`deploy`, so what was tested is what ships.

### `pr-title.yml`: on pull request opened/edited

Checks the PR title is a [Conventional Commit](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`, `test:`, `perf:`; optional scope such as `feat(blog):`). Because merges are squash-only, the PR title becomes the commit on `main`.

### Secrets and environments

| Name | Kind | Scope |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Secret | Account-owned token. Account: *Workers: Admin* (only Admin can create Workers, and the first deploy of each app creates one); Zone `marcelramos.com`: *Workers Routes: Edit* (Custom Domains). Nothing else: Custom Domains create their own DNS records, so no *DNS: Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | Required so `cf` never prompts |
| `production` | GitHub environment | **After going public** (environments aren't available for private repos on the free plan). Until then both secrets are repository secrets, used only by the `preview` and `deploy` steps. At launch they move into this environment, restricted to `main` |

Token permissions were checked against the [Workers roles](https://developers.cloudflare.com/workers/authorization/workers/) and [`cf` CI](https://developers.cloudflare.com/cf/ci/) docs on 2026-10-29. The rule is least privilege: once every app's Worker exists, *Workers: Admin* can drop to *Workers: Editor* (deploys only, no create or delete). Add *DNS: Edit* only if a deploy fails with a DNS authorization error.

## Repository settings

| Setting | Value |
| --- | --- |
| Visibility | Private until launch, then public |
| Merge methods | **Squash only**; default commit message = PR title + description |
| Delete head branch on merge | On |
| Auto-merge | Enable after going public (GitHub only allows it with branch protection, so it stays off while private). Renovate merges on its own until then |
| Branch names | `feat/…`, `fix/…`, `docs/…`, `chore/…`, `ci/…` |
| Rulesets on `main` | **After going public** (unavailable for private repos on the free plan): require a PR, require `checks` + `pr-title` to pass, linear history, block force pushes and deletion. Admin bypass allowed for emergencies |

Until the repo is public nothing is enforced, so the habit is: never push to `main` directly.

## Dependency updates (Renovate)

- Renovate GitHub App (installed 2026-10-29), config in `renovate.json` extending `config:recommended`. Run logs are on the [Mend developer portal](https://developer.mend.io/github/marcelairlen93/marcelramos.com); pending updates are listed in the Dependency Dashboard issue.
- `:semanticCommits` is forced on so Renovate PR titles (`chore(deps): …`, `fix(deps): …`) pass the `pr-title` check.
- Weekly schedule (`schedule:weekly`: Monday before 4 am, UTC); groups: Astro + integrations, lint/format tooling, test tooling, GitHub Actions, `cf`.
- Patch and minor updates of dev dependencies auto-merge once CI passes; majors, runtime deps and `0.x` packages (where a minor can break, e.g. `cf` while in beta) need review. While the repo is private, Renovate merges them itself (`platformAutomerge: false`) because GitHub auto-merge is unavailable.
- Lockfile maintenance monthly (first day of the month). Node and `@types/node` major updates disabled (moved manually between LTS lines).

## Local tooling

| Tool | Setup |
| --- | --- |
| Node | 24 LTS in `.nvmrc`; `engines.node: ">=24 <25"`. Locally switch with `nvm use` (nvm-windows is installed; machine default is currently 26) |
| pnpm | `packageManager: "pnpm@<version>"` in root `package.json`; install with `corepack enable` (Corepack ships with Node 24) |
| Lefthook | `lefthook.yml`; pre-commit runs `prettier --write` and `eslint --fix` on staged files and re-stages them. No commit-msg hook (PR titles are checked in CI) |
| Editor | `.editorconfig`; `.vscode/extensions.json` recommends Astro, ESLint, Prettier |
| Line endings | `.gitattributes` with `* text=auto eol=lf` (developing on Windows) |

## Analytics

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/): one site per hostname (`marcelramos.com`, `blog.marcelramos.com`), the JS beacon snippet added to `BaseLayout` of each app in production builds only. Cookieless, so no consent banner. Counts against the JS budget as a third-party script loaded with `defer`.

## License

- `LICENSE`: MIT, covering the code.
- The README and `content/README.md` state that everything in `content/`, plus images in `apps/*/src/assets/` and the résumé PDF, is © Marcel Ramos, all rights reserved.
- Credits to Brittany Chiang and Hamish Williams stay in the footer and README (see [README.md](README.md#attribution)).

## Files this adds to the repo

```
.
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── pr-title.yml
├── apps/
│   ├── wip/                    # temporary "new site in progress" page
│   │   └── cloudflare.config.ts
│   ├── site/cloudflare.config.ts
│   └── blog/cloudflare.config.ts
├── .editorconfig
├── .gitattributes
├── .nvmrc
├── lefthook.yml
├── lighthouserc.cjs
├── renovate.json
└── LICENSE
```

## Setup checklist (manual, outside the repo)

- [x] Create the Cloudflare API token and add `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` as repository secrets (done 2026-10-29)
- [x] Set repo merge settings: squash only (title = PR title, body = PR description), delete branch on merge (done 2026-10-29)
- [x] Install the Renovate GitHub App on the repo (done 2026-10-29)
- [ ] Merge the Renovate onboarding PR ("Configure Renovate"), which carries the project `renovate.json`
- [ ] Add the `www` → apex Redirect Rule (and a proxied `www` DNS record so it resolves)
- [ ] Enable Web Analytics for both hostnames
- [ ] At launch: make the repo public, create the `main` ruleset, enable auto-merge, and move the Cloudflare secrets into the `production` environment
