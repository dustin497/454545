#!/usr/bin/env bash
# Fails CI if non–SecretLayer paths are added to this production monorepo.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

FORBIDDEN_PATHS=(
  "family-testing-services"
  "family-testing-deploy"
  "family-testing-deploy.zip"
  "family-testing-services-godaddy-upload.zip"
  "render.yaml"
)

FORBIDDEN_GREP=(
  "family-testing-services"
  "family-testing-deploy"
  "family-testing.com"
  "mirrorpathai.com"
)

errors=0

for path in "${FORBIDDEN_PATHS[@]}"; do
  if [[ -e "$path" ]]; then
    echo "::error::Forbidden path present: $path (use SecretLayer-Lab repo for experiments)"
    errors=$((errors + 1))
  fi
done

# apps/* must only be web + api
if [[ -d apps ]]; then
  for entry in apps/*; do
    base="$(basename "$entry")"
    if [[ "$base" != "web" && "$base" != "api" ]]; then
      echo "::error::Forbidden app package: apps/$base (allowed: apps/web, apps/api)"
      errors=$((errors + 1))
    fi
  done
fi

# packages/* must only be shared, safety-engine, promotion
if [[ -d packages ]]; then
  for entry in packages/*; do
    base="$(basename "$entry")"
    case "$base" in
      shared|safety-engine|promotion) ;;
      *)
        echo "::error::Forbidden package: packages/$base (allowed: shared, safety-engine, promotion)"
        errors=$((errors + 1))
        ;;
    esac
  done
fi

for pattern in "${FORBIDDEN_GREP[@]}"; do
  if rg -q "$pattern" \
    --glob '!.git/**' \
    --glob '!pnpm-lock.yaml' \
    --glob '!docs/REPO_POLICY.md' \
    --glob '!scripts/verify-repo-scope.sh' \
    . 2>/dev/null; then
    echo "::error::Forbidden reference to '$pattern' in tracked source (see docs/REPO_POLICY.md)"
    errors=$((errors + 1))
  fi
done

if [[ "$errors" -gt 0 ]]; then
  echo ""
  echo "Repo scope check failed ($errors issue(s)). Experiments belong in: https://github.com/dustin497/SecretLayer-Lab"
  exit 1
fi

echo "Repo scope OK — SecretLayer production packages only."
