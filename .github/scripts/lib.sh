#!/usr/bin/env bash
# Shared helpers for the workflow scripts. Source it, don't run it.

# Appends a line to the job summary (or stdout when run locally).
summary() {
  printf '%s\n' "$*" >>"${GITHUB_STEP_SUMMARY:-/dev/stdout}"
}

# Maps a step outcome (success, failure, skipped, cancelled, empty) to a label.
outcome_label() {
  case "$1" in
    success) echo "✅ Passed" ;;
    failure) echo "❌ Failed" ;;
    cancelled) echo "🚫 Cancelled" ;;
    *) echo "⏭️ Skipped" ;;
  esac
}

# Prints the last lines of a log, without ANSI colors, inside a collapsible block.
log_details() {
  local title="$1" file="$2" lines="${3:-60}"
  [[ -s "$file" ]] || return 0
  summary "<details><summary>${title}</summary>"
  summary ""
  summary '```'
  summary "$(tail -n "$lines" "$file" | sed 's/\x1b\[[0-9;?]*[a-zA-Z]//g')"
  summary '```'
  summary "</details>"
  summary ""
}

# Link to this workflow run, where artifacts are listed.
run_url() {
  echo "${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY:-}/actions/runs/${GITHUB_RUN_ID:-}"
}

# Turns a URL, host or Wrangler target ("marcelramos.com (custom domain)",
# "example.com/*") into an https URL. Prints nothing for an empty input.
to_url() {
  local target="${1%% *}"
  target="${target%/\*}"
  [[ -n "$target" ]] || return 0
  [[ "$target" == http*://* ]] || target="https://$target"
  echo "$target"
}

# Prints a Markdown link to a URL, labelled with its host.
md_link() {
  local url="$1" host="${1#*://}"
  echo "[${host%%/*}]($url)"
}

# Adds a notice annotation, so the URL shows at the top of the run page.
announce_url() {
  local title="$1" url="$2"
  echo "::notice title=${title}::${url}"
}
