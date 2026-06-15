#!/usr/bin/env bash
# Creates a local SecretLayer-Lab folder and prints push instructions.
# Run from SecretLayer repo root: bash scripts/publish-secretlayer-lab.sh [target-dir]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATE="$ROOT/scripts/secretlayer-lab-template"
TARGET="${1:-$HOME/SecretLayer-Lab}"

if [[ ! -d "$TEMPLATE" ]]; then
  echo "Missing template at $TEMPLATE"
  exit 1
fi

rm -rf "$TARGET"
mkdir -p "$TARGET"
cp -a "$TEMPLATE/." "$TARGET/"

cd "$TARGET"
git init -b main
git add -A
git commit -m "Initial SecretLayer-Lab sandbox"

cat <<EOF

SecretLayer-Lab scaffold ready at: $TARGET

Create the GitHub repo (one-time), then push:

  gh repo create SecretLayer-Lab --public --description "SecretLayer experiments sandbox" --source=. --remote=origin --push

Or manually:
  1. https://github.com/new → name: SecretLayer-Lab
  2. cd "$TARGET"
  3. git remote add origin https://github.com/YOUR_USER/SecretLayer-Lab.git
  4. git push -u origin main

EOF
