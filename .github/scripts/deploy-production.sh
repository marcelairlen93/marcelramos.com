#!/usr/bin/env bash
# Deploys every affected app that has a production domain with `wrangler deploy`
# and writes the job summary (Worker, version, targets). Fails if any app failed.
#
# Env: APPS and PRODUCTION_APPS (JSON lists), CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID
set -uo pipefail
source "$(dirname "$0")/lib.sh"

mapfile -t targets < <(jq -r --argjson prod "$PRODUCTION_APPS" '.[] | select(IN($prod[]))' <<<"$APPS")

if [[ ${#targets[@]} -eq 0 ]]; then
  summary "## ⏭️ Nothing to deploy"
  summary ""
  summary "Affected apps $(jq -r 'map("`" + . + "`") | join(", ")' <<<"$APPS") have no production domain yet (production apps: $(jq -r 'map("`" + . + "`") | join(", ")' <<<"$PRODUCTION_APPS"))."
  exit 0
fi

rows=()
failed_apps=()
for app in "${targets[@]}"; do
  log="$RUNNER_TEMP/deploy-$app.log"
  output_file="$RUNNER_TEMP/wrangler-$app.ndjson"
  echo "::group::Deploy $app to production"
  (cd "apps/$app" && WRANGLER_OUTPUT_FILE_PATH="$output_file" pnpm exec wrangler deploy 2>&1) | tee "$log"
  status=${PIPESTATUS[0]}
  echo "::endgroup::"

  if [[ $status -eq 0 ]]; then
    # Wrangler writes one JSON object per line; the deploy entry has the version and targets
    entry="$(jq -sc 'map(select(.type == "deploy")) | last // {}' "$output_file" 2>/dev/null || echo '{}')"
    worker="$(jq -r '.worker_name // "?"' <<<"$entry")"
    version="$(jq -r '.version_id // "?"' <<<"$entry")"
    links=()
    while IFS= read -r target; do
      url="$(to_url "$target")"
      [[ -n "$url" ]] || continue
      announce_url "Production: $app" "$url"
      links+=("$(md_link "$url")")
    done < <(jq -r '(.targets // [])[]' <<<"$entry")
    routes="$(printf '%s, ' "${links[@]}")"
    routes="${routes%, }"
    rows+=("| \`$app\` | \`$worker\` | ✅ Deployed | \`$version\` | ${routes:-none} |")
  else
    rows+=("| \`$app\` | | ❌ Failed | | |")
    failed_apps+=("$app")
    echo "::error title=Production deploy of $app failed::See the Wrangler log in the job summary"
  fi
done

if [[ ${#failed_apps[@]} -eq 0 ]]; then summary "## ✅ Deployed to production"; else summary "## ❌ Production deploy failed"; fi
summary ""
summary "Commit ${GITHUB_SHA::7} on \`${GITHUB_REF_NAME:-main}\`."
summary ""
summary "| App | Worker | Status | Version | Targets |"
summary "| --- | --- | --- | --- | --- |"
for row in "${rows[@]}"; do summary "$row"; done
summary ""
for app in "${failed_apps[@]}"; do
  log_details "Wrangler log for $app" "$RUNNER_TEMP/deploy-$app.log"
done
if [[ ${#failed_apps[@]} -gt 0 ]]; then
  summary "Production still serves the previous version of the failed apps. Fix the cause and re-run this job."
fi

[[ ${#failed_apps[@]} -eq 0 ]]
