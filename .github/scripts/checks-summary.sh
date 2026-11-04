#!/usr/bin/env bash
# Writes the job summary for the Checks job: one row per check, test counts,
# Lighthouse scores, and the log tail of every failed check.
#
# Env: APPS (JSON list), LOG_DIR, and OUTCOME_<CHECK> for each step outcome.
set -uo pipefail
source "$(dirname "$0")/lib.sh"

apps_list="$(jq -r 'map("`" + . + "`") | join(", ")' <<<"$APPS")"
outcomes=("$OUTCOME_INSTALL" "$OUTCOME_FORMAT" "$OUTCOME_LINT" "$OUTCOME_TYPES" "$OUTCOME_UNIT" "$OUTCOME_BUILD" "$OUTCOME_TESTS" "$OUTCOME_LIGHTHOUSE")
failed=false
for outcome in "${outcomes[@]}"; do [[ "$outcome" == failure ]] && failed=true; done

if $failed; then summary "## ❌ Checks failed"; else summary "## ✅ Checks passed"; fi
summary ""
summary "**Apps built and tested:** ${apps_list:-none (no app files changed, so build, tests and Lighthouse were skipped)}"
summary ""

# Playwright counts come from the JSON reporter
tests_detail=""
if [[ -f reports/playwright.json ]]; then
  tests_detail="$(jq -r '.stats | "\(.expected) passed, \(.unexpected) failed, \(.flaky) flaky, \(.skipped) skipped"' reports/playwright.json)"
fi

summary "| Check | Command | Result |"
summary "| --- | --- | --- |"
summary "| Install dependencies | \`pnpm install --frozen-lockfile\` | $(outcome_label "$OUTCOME_INSTALL") |"
summary "| Formatting | \`pnpm format:check\` | $(outcome_label "$OUTCOME_FORMAT") |"
summary "| Lint | \`pnpm lint\` | $(outcome_label "$OUTCOME_LINT") |"
summary "| Types | \`pnpm check\` | $(outcome_label "$OUTCOME_TYPES") |"
summary "| Unit tests | \`pnpm test:unit\` | $(outcome_label "$OUTCOME_UNIT") |"
summary "| Build | \`pnpm --filter <app> build\` | $(outcome_label "$OUTCOME_BUILD") |"
summary "| Tests (Playwright + axe) | \`pnpm test\` | $(outcome_label "$OUTCOME_TESTS")${tests_detail:+ ($tests_detail)} |"
summary "| Lighthouse CI | \`LHCI_APP=<app> pnpm exec lhci autorun\` | $(outcome_label "$OUTCOME_LIGHTHOUSE") |"
summary ""

# Failed tests by title
if [[ -f reports/playwright.json ]] && jq -e '.stats.unexpected > 0' reports/playwright.json >/dev/null; then
  summary "### Failed tests"
  summary ""
  jq -r '[.. | objects | select(has("specs")) | .specs[] | select(.ok == false) | "- `\(.file):\(.line)` \(.title)"] | .[]' \
    reports/playwright.json >>"${GITHUB_STEP_SUMMARY:-/dev/stdout}"
  summary ""
fi

# Lighthouse scores of the representative run per page, and failed assertions
# (blog-posts: the blog built from the fake test posts)
for app in $(jq -r '.[]' <<<"$APPS") blog-posts; do
  manifest=".lighthouseci/$app/manifest.json"
  [[ -f "$manifest" ]] || continue
  summary "### Lighthouse: \`$app\`"
  summary ""
  summary "| Page | Performance | Accessibility | Best practices | SEO |"
  summary "| --- | --- | --- | --- | --- |"
  jq -r '.[] | select(.isRepresentativeRun) | .summary as $s
    | "| `\(.url | sub("^https?://[^/]+"; ""))` | \($s.performance * 100 | round) | \($s.accessibility * 100 | round) | \($s["best-practices"] * 100 | round) | \($s.seo * 100 | round) |"' \
    "$manifest" >>"${GITHUB_STEP_SUMMARY:-/dev/stdout}"
  summary ""
  assertions=".lighthouseci/$app/assertion-results.json"
  if [[ -f "$assertions" ]] && jq -e 'any(.[]; .passed == false)' "$assertions" >/dev/null; then
    summary "**Failed budgets**"
    summary ""
    jq -r '.[] | select(.passed == false)
      | "- `\(.auditId // .name)` on `\(.url | sub("^https?://[^/]+"; ""))`: \(.actual) (needs \(.operator) \(.expected))"' \
      "$assertions" >>"${GITHUB_STEP_SUMMARY:-/dev/stdout}"
    summary ""
  fi
done

# Log tail of each failed check, with the command that fixes or reproduces it
if $failed; then
  summary "### Failure details"
  summary ""
  [[ "$OUTCOME_FORMAT" == failure ]] && log_details "Formatting: run <code>pnpm format</code> to fix" "$LOG_DIR/format.log"
  [[ "$OUTCOME_LINT" == failure ]] && log_details "Lint: run <code>pnpm lint</code> locally (<code>eslint --fix</code> fixes some)" "$LOG_DIR/lint.log"
  [[ "$OUTCOME_TYPES" == failure ]] && log_details "Types: run <code>pnpm check</code> locally" "$LOG_DIR/types.log"
  [[ "$OUTCOME_UNIT" == failure ]] && log_details "Unit tests: run <code>pnpm test:unit</code> locally" "$LOG_DIR/unit.log"
  [[ "$OUTCOME_BUILD" == failure ]] && log_details "Build: run <code>pnpm build</code> locally" "$LOG_DIR/build.log"
  [[ "$OUTCOME_TESTS" == failure ]] && log_details "Tests: run <code>pnpm build &amp;&amp; pnpm test</code> locally" "$LOG_DIR/tests.log"
  [[ "$OUTCOME_LIGHTHOUSE" == failure ]] && log_details "Lighthouse CI log" "$LOG_DIR/lighthouse.log"
fi

summary "Reports (\`playwright-report\` on failure, \`lighthouse\`, \`dist\`) are attached to [this run]($(run_url))."
