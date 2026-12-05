#!/usr/bin/env bash
# Deploys a Worker Preview per affected app with `wrangler preview`, then writes
# the PR comment ($COMMENT_FILE) and the job summary. Fails if any app failed.
#
# Outputs `url` for the job's environment: the site's Preview URL, or the first
# one when the site didn't change.
#
# Env: APPS (JSON list), PREVIEW_NAME, COMMENT_FILE, CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID
set -uo pipefail
source "$(dirname "$0")/lib.sh"

rows=()
failed_apps=()
first_url=""
for app in $(jq -r '.[]' <<<"$APPS"); do
  log="$RUNNER_TEMP/preview-$app.log"
  echo "::group::Deploy preview $PREVIEW_NAME of $app"
  # --json prints upload progress first, then the result (or an error) as JSON on stdout
  out="$(cd "apps/$app" && pnpm exec wrangler preview --name "$PREVIEW_NAME" --json 2>"$log")"
  status=$?
  echo "$out"
  cat "$log"
  echo "::endgroup::"
  json="$(sed -n '/^{/,$p' <<<"$out")"

  link=""
  if [[ $status -eq 0 ]]; then
    url="$(jq -r '.preview.urls[0] // empty' <<<"$json" 2>/dev/null)"
    # A Worker gets Preview URLs from its first `wrangler deploy` (preview_urls: true)
    if [[ -n "$url" ]]; then
      announce_url "Preview $PREVIEW_NAME of $app" "$url"
      link="$(md_link "$url")"
      [[ -n "$first_url" && "$app" != site ]] || first_url="$url"
    fi
    rows+=("| \`$app\` | ✅ Deployed | ${link:-No Preview URL until the first production deploy of this Worker} |")
  else
    error="$(jq -r '.error // empty' <<<"$json" 2>/dev/null)"
    [[ -n "$error" ]] || error="$(grep -m1 -E 'ERROR|✘' "$log" | sed 's/\x1b\[[0-9;?]*[a-zA-Z]//g')"
    rows+=("| \`$app\` | ❌ Failed | ${error:-see the job log} |")
    failed_apps+=("$app")
    echo "::error title=Preview of $app failed::${error:-see the log above}"
  fi
done

{
  if [[ ${#failed_apps[@]} -eq 0 ]]; then echo "### ✅ Previews deployed"; else echo "### ❌ Some previews failed"; fi
  echo
  echo "| App | Status | Preview URL |"
  echo "| --- | --- | --- |"
  printf '%s\n' "${rows[@]}"
  echo
  echo "Preview \`$PREVIEW_NAME\`, built from ${GITHUB_SHA::7}. [Workflow run]($(run_url))"
} >"$COMMENT_FILE"

cat "$COMMENT_FILE" >>"${GITHUB_STEP_SUMMARY:-/dev/stdout}"
for app in "${failed_apps[@]}"; do
  log_details "Wrangler log for $app" "$RUNNER_TEMP/preview-$app.log"
done
[[ -z "$first_url" ]] || echo "url=$first_url" >>"${GITHUB_OUTPUT:-/dev/null}"

[[ ${#failed_apps[@]} -eq 0 ]]
