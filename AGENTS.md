# AGENTS.md

Guidance for Cursor Cloud agents working on **SecretLayer** ([secretlayer.net](https://secretlayer.net)).

## Production scope — read first

This repo is **SecretLayer production only**. Allowed code:

| Package | Path |
|---------|------|
| Web | `apps/web` |
| API | `apps/api` |
| Shared types | `packages/shared` |
| Safety engine | `packages/safety-engine` |
| Promotion gate | `packages/promotion` |

**Do not add** client sites, unrelated products, deploy zips, or experimental tools here.

For prototypes, clones, client sites, and spikes → **[SecretLayer-Lab](https://github.com/dustin497/SecretLayer-Lab)**.

See [docs/REPO_POLICY.md](docs/REPO_POLICY.md).

## Cursor Cloud specific instructions

### Services

| Service | Port | Command | Required |
|---------|------|---------|----------|
| API | 8787 | `pnpm dev:api` | Yes (for full stack) |
| Web | 5173 | `pnpm dev:web` | Yes (for UI) |

Run both: `pnpm dev` (parallel).

### Dependencies

VM update script: `pnpm install`

### Lint / test / build

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm verify:scope
```

### Safety & promotion

```bash
pnpm safety:run https://secretlayer.net .
pnpm promote:check https://secretlayer.net 0.2.0
```

Promotion is blocked unless safety score ≥ 80 with zero critical findings.

### Non-obvious notes

- Web proxies `/api/*` → `localhost:8787` via Vite config.
- API uses in-memory stores in dev; production uses Railway + persistent DB.
- Product name is **SecretLayer** (GitHub repo may be `454545` or `SecretLayer`).
