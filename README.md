# SecretLayer

**[secretlayer.net](https://secretlayer.net)** — zero-knowledge encrypted API key vault for solo builders, founders, and agencies. Organize credentials, avoid secret sprawl, sync encrypted across devices.

> The GitHub repo was previously misspelled as `SecretLair-`. This monorepo is the canonical SecretLayer codebase.

## Why SecretLayer?

- **Zero-knowledge** — AES-GCM encryption in the browser; PBKDF2-derived keys never leave your device
- **Builder-focused** — API keys, client creds, provider links, billing pages, renewal dates
- **Local-first** — Offline vault; encrypted cloud sync on Personal ($4.99/mo)
- **Free tier** — 10 secrets, 3 projects, no credit card

Lightweight alternative to enterprise tools like HashiCorp Vault or Bitwarden Secrets Manager for indie hackers and operators.

## Stack

| Package | Purpose |
|---------|---------|
| `apps/web` | React + Vite frontend |
| `apps/api` | Express API (auth, projects, vault-items) |
| `packages/safety-engine` | Pre-ship safety scans |
| `packages/promotion` | Promotion gate (runs after safety passes) |
| `packages/shared` | Shared types |

## Quick start

```bash
pnpm install
cp .env.example .env
pnpm dev          # web :5173 + api :8787
```

## Commands

```bash
pnpm build        # build all packages
pnpm test         # run tests
pnpm safety:run   # scan secretlayer.net (+ optional source dir)
pnpm promote:check # safety → promotion plan
```

## Live product

Production today runs on **Netlify** (web) and **Railway** (`api.secretlayer.net`). This repo rebuilds and extends that MVP with:

- Safety engine + promotion gate in CI
- Clear vault → project data model
- Path to CLI, GitHub Actions, and automated marketing

See [docs/PRODUCT_VISION.md](docs/PRODUCT_VISION.md) and [docs/SAFETY_NETS.md](docs/SAFETY_NETS.md).

## Marketing & growth

Built-in funnel infrastructure for organic launch:

| Asset | Path |
|-------|------|
| UTM link generator | `scripts/marketing/utm-links.sh` |
| Daily posting checklist | `scripts/marketing/daily-posting-checklist.md` |
| Post templates (Reddit, HN, X, etc.) | `scripts/marketing/post-templates.md` |
| Content calendar | `docs/marketing/content-calendar.md` |
| Email nurture sequence | `docs/marketing/email-nurture-sequence.md` |
| SEO blog drafts | `content/blog/` |
| Lead magnet checklist | `content/lead-magnets/api-key-security-checklist.md` |

**Analytics:** UTM capture + `POST /api/analytics/event` + optional [Plausible](https://plausible.io) via `VITE_PLAUSIBLE_DOMAIN`. Summary at `GET /api/analytics/summary`.

**Email capture:** Newsletter wired to `POST /api/leads/waitlist` with UTM attribution.

## WWH2 guided help

Free on-page guided tours for secretlayer.net — spotlight highlights, 7 playbooks, post-guide star ratings.

- Web: floating launcher + **Powered by WWH2** footer badge
- API: `POST /wwh2/feedback`, `GET /wwh2/stats`
- Production store: **Postgres** via `DATABASE_URL` (Railway); local dev falls back to `data/wwh2-feedback.json`

## Deploy

| Surface | Host | Config |
|---------|------|--------|
| Web + API (recommended) | [secretlayer.net](https://secretlayer.net) on **Railway** | `railway.toml` — one service serves WWH2 + API |
| Web only (optional) | Netlify / Cloudflare Pages | `netlify.toml` |

Push to `main` runs CI. **Railway** rebuilds web + API when connected to this repo. See [docs/DEPLOY_LIVE.md](docs/DEPLOY_LIVE.md) to point DNS from Netlify to Railway (no Netlify payment needed).

**Railway production env (API):**

- `DATABASE_URL` — Postgres plugin connection string
- `WEB_ORIGIN=https://secretlayer.net`
- `JWT_SECRET` — strong random secret
- `NODE_ENV=production`

## Environment

Copy `.env.example` to `.env`. Key variables:

- `JWT_SECRET` — API auth (required in production)
- `DATABASE_URL` — Postgres for WWH2 feedback + future persistence (production)
- `PROMOTION_WEBHOOK_URL` — optional webhook when promotion gate passes
