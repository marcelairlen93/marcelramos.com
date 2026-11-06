#!/usr/bin/env bash
# Deploys every affected app that has a production domain with `wrangler deploy`
# and writes the job summary (Worker, version, targets). Fails if any app failed.
#
# Env: APPS and PRODUCTION_APPS (JSON lists), CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID
set -uo pipefail
source "$(dirname "$0")/lib.sh"

# Requests a path that can't exist and checks that the app's own 404 page comes
# back, not the plain "Not found" served when `not_found_handling` isn't applied.
# Retries for about 30s while the new version propagates. Prints why it failed.
check_404() {
  local url="${1%/}/smoke-404-${GITHUB_SHA:-local}/" body status attempt
  for attempt in 1 2 3 4 5 6; do
    body="$(curl -sS --max-time 10 -w '\n%{http_code}' "$url" 2>&1)"
    status="${body##*$'\n'}"
    if [[ "$status" == "404" && "$body" == *"This page doesn"* ]]; then
      return 0
    fi
    [[ $attempt -lt 6 ]] && sleep 5
  done
  echo "$url returned $status without the 404 page"
  return 1
}

mapfile -t targets < <(jq -r --argjson prod "$PRODUCTION_APPS" '.[] | select(IN($prod[]))' <<<"$APPS")

if [[ ${#targets[@]} -eq 0 ]]; then
  summary "## ⏭️ Nothing to deploy"
  summary ""
  summary "Affected apps $(jq -r 'map("`" + . + "`") | join(", ")' <<<"$APPS") have no production domain yet (production apps: $(jq -r 'map("`" + . + "`") | join(", ")' <<<"$PRODUCTION_APPS"))."
  exit 0
fi

rows=()
failed_apps=()
smoke_failed_apps=()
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
    smoke="✅"
    while IFS= read -r target; do
      url="$(to_url "$target")"
      [[ -n "$url" ]] || continue
      announce_url "Production: $app" "$url"
      links+=("$(md_link "$url")")
      if ! reason="$(check_404 "$url")"; then
        smoke="❌"
        echo "::error title=404 page check of $app failed::$reason"
      fi
    done < <(jq -r '(.targets // [])[]' <<<"$entry")
    routes="$(printf '%s, ' "${links[@]}")"
    routes="${routes%, }"
    [[ ${#links[@]} -gt 0 ]] || smoke="⏭️"
    rows+=("| \`$app\` | \`$worker\` | ✅ Deployed | \`$version\` | ${routes:-none} | $smoke |")
    [[ "$smoke" != "❌" ]] || smoke_failed_apps+=("$app")
  else
    rows+=("| \`$app\` | | ❌ Failed | | | |")
    failed_apps+=("$app")
    echo "::error title=Production deploy of $app failed::See the Wrangler log in the job summary"
  fi
done

if [[ ${#failed_apps[@]} -gt 0 ]]; then
  summary "## ❌ Production deploy failed"
elif [[ ${#smoke_failed_apps[@]} -gt 0 ]]; then
  summary "## ⚠️ Deployed to production, but the 404 page check failed"
else
  summary "## ✅ Deployed to production"
fi
summary ""
summary "Commit ${GITHUB_SHA::7} on \`${GITHUB_REF_NAME:-main}\`."
summary ""
summary "| App | Worker | Status | Version | Targets | 404 page |"
summary "| --- | --- | --- | --- | --- | --- |"
for row in "${rows[@]}"; do summary "$row"; done
summary ""
for app in "${failed_apps[@]}"; do
  log_details "Wrangler log for $app" "$RUNNER_TEMP/deploy-$app.log"
done
if [[ ${#failed_apps[@]} -gt 0 ]]; then
  summary "Production still serves the previous version of the failed apps. Fix the cause and re-run this job."
fi
if [[ ${#smoke_failed_apps[@]} -gt 0 ]]; then
  summary "The new version of $(printf '`%s` ' "${smoke_failed_apps[@]}")is live, but unknown URLs don't return its 404 page. Check \`not_found_handling\` in its \`wrangler.jsonc\` and that \`404.html\` is in \`dist/\`."
fi

[[ ${#failed_apps[@]} -eq 0 && ${#smoke_failed_apps[@]} -eq 0 ]]
