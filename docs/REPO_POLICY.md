# SecretLayer repository policy

This monorepo is **production-only** for [secretlayer.net](https://secretlayer.net).

## Allowed packages

| Path | Purpose |
|------|---------|
| `apps/web` | React + Vite frontend |
| `apps/api` | Express API |
| `packages/shared` | Shared TypeScript types |
| `packages/safety-engine` | Pre-ship safety scans |
| `packages/promotion` | Promotion gate |

Nothing else may live under `apps/` or `packages/`.

## Forbidden in this repo

- Client sites (drug testing, clinics, unrelated products)
- One-off deploy folders (`*-deploy`, GoDaddy zips)
- Experimental tools (Chameleon, clones, sandboxes)
- Third-party product `render.yaml` configs unrelated to SecretLayer

Use **[SecretLayer-Lab](https://github.com/dustin497/SecretLayer-Lab)** for all experiments, prototypes, and client one-offs.

## Required checks before merge

1. `pnpm build`
2. `pnpm test`
3. `pnpm typecheck`
4. `bash scripts/verify-repo-scope.sh`
5. `pnpm safety:run https://secretlayer.net .` (CI on `main` / PRs)

Promotion to production marketing/deploy requires `pnpm promote:check` with score ≥ 80 and zero critical findings.

## Branch rules

| Branch | Use |
|--------|-----|
| `main` | Production — protected, merge via PR only |
| `cursor/*` | Agent feature branches — delete after merge |

## Agents & contributors

- Do **not** add new top-level apps or packages without updating this policy.
- Do **not** commit secrets — use `.env` locally, Railway/Netlify env in production.
- WWH2 feedback persists via Postgres (`DATABASE_URL`) in production.
