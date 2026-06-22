# External projects (not SecretLayer)

This folder holds **unrelated products** that were previously tangled into the SecretLayer monorepo. They do **not** belong to [secretlayer.net](https://secretlayer.net).

| Path | Domain | Description |
|------|--------|-------------|
| `family-testing-services/` | [family-testing.com](https://family-testing.com) | Drug/alcohol testing clinic website (Bessemer, AL) |
| `family-testing-deploy/` | family-testing.com | Standalone GoDaddy/Render deploy package |
| `render.yaml` | family-testing.com | Render Blueprint for FTS |
| `scripts/create-family-testing-deploy-zip.sh` | — | Builds deploy zip from services → deploy |
| `.github/workflows/` | — | FTS GitHub Pages deploy workflows |

## Running locally

```bash
cd external/family-testing-services
python3 -m http.server 8080 --bind 0.0.0.0
# or: node server.js (Express)
```

## Deploy

See README files inside each project folder. **Do not** use the SecretLayer root `netlify.toml` or `railway.toml` for these sites.

## Extract to own repos (recommended)

1. Create `family-testing-services` GitHub repo
2. Copy `external/family-testing-services/` and `external/family-testing-deploy/` into it
3. Move `external/render.yaml` and `external/.github/workflows/` to that repo root
4. Point Render / Netlify / GoDaddy at the new repo
5. Delete this folder from SecretLayer once DNS is migrated

Full SecretLayer scope: [docs/SYSTEM_SCOPE.md](../docs/SYSTEM_SCOPE.md)
