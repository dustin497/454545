#!/usr/bin/env bash
# Generate UTM-tracked links for SecretLayer marketing channels.
# Usage: ./scripts/marketing/utm-links.sh [campaign]
# Example: ./scripts/marketing/utm-links.sh launch

set -euo pipefail

BASE="https://secretlayer.net"
CAMPAIGN="${1:-launch}"

link() {
  local source="$1"
  local medium="$2"
  local content="${3:-}"
  local url="${BASE}?utm_source=${source}&utm_medium=${medium}&utm_campaign=${CAMPAIGN}"
  if [[ -n "$content" ]]; then
    url="${url}&utm_content=${content}"
  fi
  printf "%-20s %s\n" "$source/$medium" "$url"
}

echo "SecretLayer UTM links — campaign: ${CAMPAIGN}"
echo "================================================"
link "reddit" "organic" "saas"
link "reddit" "organic" "devops"
link "reddit" "organic" "indiehackers"
link "hackernews" "organic" "show-hn"
link "devto" "organic" "api-key-security"
link "hashnode" "organic" "secret-leaks"
link "twitter" "organic" "architecture-thread"
link "linkedin" "organic" "founder-story"
link "producthunt" "organic" "launch"
link "alternativeto" "directory" "listing"
link "saashub" "directory" "listing"
link "github" "organic" "readme"
link "email" "nurture" "welcome"
link "checklist" "lead-magnet" "pdf"
echo ""
echo "Checklist direct: ${BASE}/checklist?utm_source=checklist&utm_medium=lead-magnet&utm_campaign=${CAMPAIGN}"
