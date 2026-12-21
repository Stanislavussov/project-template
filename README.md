# project-template

Starting point for new TypeScript projects. Rendered by [Copier](https://copier.readthedocs.io); the
`new-project` skill writes the answers from its questionnaire, so nothing is asked twice.

```bash
uvx copier copy --data-file answers.yml --defaults gh:Stanislavussov/project-template my-project
uvx copier update   # later, inside a project: brings template changes as a diff
```

| Layer | Files | When |
|---|---|---|
| Base | `mise.toml` (all tool versions), pnpm workspace, TypeScript, Biome, knip, dependency-cruiser, Vitest, `AGENTS.md`, CI | always |
| Ports and adapters | `packages/core` (rules, ports), `packages/adapters/*`, `apps/api` with a composition root | always |
| VPS | `deploy/`: Dockerfile, compose with Caddy (automatic HTTPS), Ansible host setup; deploy from GHCR with keys from 1Password, one check request, rollback | `hosting: vps-ansible` |
| Cloud, managed platform | not yet: `infra/README.md` placeholder | `cloud-terraform`, `paas` |

No healthchecks or uptime polling: they cost compute and wake sleeping databases. The deploy checks once.

Test every change: `scripts/test-template.sh` renders each profile in `tests/profiles` and runs the generated
project's checks, image build, Ansible syntax check and actionlint.
