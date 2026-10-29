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
