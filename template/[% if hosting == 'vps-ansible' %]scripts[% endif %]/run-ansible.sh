#!/usr/bin/env bash
# Run with keys: op run --env-file=.env.prod -- pnpm ansible
set -euo pipefail
cd "$(dirname "$0")/../deploy/ansible"
for v in VPS_HOST VPS_SSH_KEY DEPLOY_PUBLIC_KEY_FILE; do
  [[ -n "${!v:-}" ]] || { echo "Missing $v (see @docs/agents/deployment.md)" >&2; exit 1; }
done
export VPS_SSH_KEY="${VPS_SSH_KEY/#\~/$HOME}" DEPLOY_PUBLIC_KEY_FILE="${DEPLOY_PUBLIC_KEY_FILE/#\~/$HOME}"
ansible-galaxy collection install -r requirements.yml -p ./collections >/dev/null
echo "Provisioning ${VPS_USER:-root}@${VPS_HOST}" >&2
exec ansible-playbook site.yml "$@"
