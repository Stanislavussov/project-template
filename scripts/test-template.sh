#!/usr/bin/env bash
# Render every profile in tests/profiles and run the generated project's checks.
# Needs mise, uv and Docker. Usage: scripts/test-template.sh [profile.yml ...]
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
profiles=("$@"); [[ ${#profiles[@]} -gt 0 ]] || profiles=("$root"/tests/profiles/*.yml)
for p in "${profiles[@]}"; do
  name="$(basename "$p" .yml)"; out="$work/$name"
  echo "== $name"
  uvx copier copy -q --data-file "$p" --defaults --vcs-ref HEAD "$root" "$out" >/dev/null
  if grep -rl '\[\[\|\[%' "$out" --include='*.json' --include='*.yml' --include='*.ts' --include='*.md' | grep .; then
    echo "unrendered template markers"; exit 1
  fi
  ( cd "$out" && git init -q && mise trust -q . && mise install -q node pnpm \
    && mise exec -- pnpm install --silent && mise exec -- pnpm check >/dev/null && echo "checks ok" )
  if [[ -f "$out/deploy/Dockerfile.api" ]]; then
    docker build -q -f "$out/deploy/Dockerfile.api" -t "tpl-$name:test" "$out" >/dev/null || { echo "image FAILED"; exit 1; }
    echo "image ok"
    mise exec -C "$out" -- sh -c 'cd deploy/ansible && ansible-galaxy collection install -r requirements.yml -p ./collections >/dev/null \
      && ansible-playbook site.yml --syntax-check 2>&1' | { ! grep -E "WARNING|ERROR"; } || { echo "ansible FAILED"; exit 1; }
    echo "ansible ok"
  fi
  docker run --rm -v "$out:/repo" -w /repo rhysd/actionlint:1.7.7 || { echo "workflows FAILED"; exit 1; }
  echo "workflows ok"
done
echo "All profiles passed"
