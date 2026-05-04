#!/usr/bin/env bash
set -euo pipefail

fail=0

required_phrase="Unofficial student-created study material"

while IFS= read -r file; do
  if [[ "$file" == templates/* || "$file" == prompts/* || "$file" == README.md || "$file" == CONTRIBUTING.md ]]; then
    continue
  fi

  if ! grep -q "$required_phrase" "$file"; then
    echo "Missing disclaimer in $file"
    fail=1
  fi

  if grep -Eiq "(answer key|real test|leaked|teacher gossip|full name:|student id|password)" "$file"; then
    echo "Possible unsafe content in $file"
    fail=1
  fi
done < <(find schools -name '*.md' -type f)

exit "$fail"

