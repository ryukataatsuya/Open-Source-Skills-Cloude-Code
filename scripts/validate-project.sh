#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
required=("README.md" "SECURITY.md" "LICENSE.md" "SKILL.md")

for file in "${required[@]}"; do
  if [[ ! -f "$root/$file" ]]; then
    printf 'Missing required file: %s\n' "$file" >&2
    exit 1
  fi
done

if command -v node >/dev/null 2>&1; then
  while IFS= read -r file; do
    node --check "$file"
  done < <(find "$root/templates" -name "*.js" -type f -print)
else
  printf 'Node.js unavailable; JavaScript syntax check skipped.\n'
fi

printf 'Validation passed.\n'
