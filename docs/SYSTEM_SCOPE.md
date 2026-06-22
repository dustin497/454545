# SecretLayer System Scope

**Domain:** [secretlayer.net](https://secretlayer.net)  
**Product:** Vault-first secrets for builders — projects, encrypted vaults, safety nets, and promotion gates.  
**Repo:** Canonical SecretLayer monorepo (GitHub was historically misspelled `SecretLair-`).

This document defines what belongs to **secretlayer.net**, how it runs, and what has been moved out of scope.

---

## 1. Domain space

| Host | Role | Production target |
|------|------|-------------------|
| `secretlayer.net` | Public web app (landing, vault demo, WWH2 tours) | Railway unified service |
| `www.secretlayer.net` | Optional alias | Railway |
| `api.secretlayer.net` | API (legacy split deploy; unified deploy serves `/api` on same host) | Railway |

**CORS allowlist (API):** `WEB_ORIGIN`, `https://secretlayer.net`, `https://www.secretlayer.net`, `http://localhost:5173`

**Not SecretLayer domains** (moved to `external/`):

| Domain | Project | Location |
|--------|---------|----------|
| `family-testing.com` | Family Testing Services clinic site | `external/family-testing-services/` |
| `mirrorpathai.com` | Prior product; docs described temporary FTS reuse | `external/family-testing-services/` docs |

---

## 2. Architecture (SecretLayer core)

```mermaid
flowchart TB
  subgraph client ["Browser — secretlayer.net"]
    WEB["apps/web React SPA"]
    WWH2["wwh2/ guided tours"]
  end

  subgraph server ["apps/api Express"]
    AUTH["auth + sessions"]
    PROJ["projects + billing stubs"]
    SAFE_API["/safety/report"]
    PROMO_API["/promotion/check"]
    WWH2_API["/wwh2/*"]
    LEADS["/leads/waitlist"]
    STATIC["static.ts → apps/web/dist"]
  end

  subgraph packages ["packages/"]
    SHARED["@secretlayer/shared"]
    SAFETY["@secretlayer/safety-engine"]
    PROMO["@secretlayer/promotion"]
  end

  subgraph data ["Persistence"]
    MEM["In-memory: users, projects, waitlist (dev)"]
    PG["Postgres: WWH2 feedback (prod)"]
    FILE["JSON file: WWH2 fallback (local)"]
  end

  WEB --> WWH2
  WEB -->|"/api/*"| server
  server --> SHARED
  SAFETY --> SHARED
  PROMO --> SAFETY
  WWH2_API --> PG
  WWH2_API --> FILE
  AUTH --> MEM
  PROJ --> MEM
```

### Data model (product vision)

```
Account
 └── Projects (e.g. "SaaS app", "Client ACME")
      └── Vaults (e.g. "Production", "Staging")
           └── Encrypted items (keys, tokens, connection strings)
```

**Implemented today:** auth, projects (in-memory), billing plan limits, vault-items stub, landing vault demo (client-side). Full vault CRUD, Stripe, and CLI are roadmap (see `docs/PRODUCT_VISION.md`).

---

## 3. Monorepo layout (SecretLayer only)

| Path | Package | Purpose |
|------|---------|---------|
| `apps/web` | `@secretlayer/web` | React + Vite SPA |
| `apps/api` | `@secretlayer/api` | Express API + production static hosting |
| `packages/shared` | `@secretlayer/shared` | Shared TypeScript types |
| `packages/safety-engine` | `@secretlayer/safety-engine` | Pre-ship security scanner (CLI + library) |
| `packages/promotion` | `@secretlayer/promotion` | Promotion gate after safety passes |
| `docs/` | — | Product, safety, deploy, and this scope doc |
| `railway.toml` | — | Primary production deploy config |
| `.github/workflows/safety-gate.yml` | — | CI safety scan against production |

**Out of scope:** everything under `external/` — separate client/unrelated products kept in-repo for deploy convenience until extracted to their own repositories.

---

## 4. API surface

Mounted at `/api/*` and at root (dual mount for legacy clients).

| Route | Auth | Purpose |
|-------|------|---------|
| `GET /health` | Public | Health, version, WWH2 store type |
| `GET /wwh2/stats` | Public (rate-limited) | Aggregated WWH2 feedback |
| `POST /wwh2/feedback` | Public (rate-limited) | Save playbook ratings |
| `GET /safety/report` | Public | Run safety engine against target URL |
| `POST /promotion/check` | Public | Safety + promotion gate (dry run) |
| `POST /leads/waitlist` | Public | Email waitlist |
| `GET /leads/waitlist/count` | Public | Waitlist count |
| `POST /auth/signup` | Public (rate-limited) | Create account |
| `POST /auth/login` | Public (rate-limited) | Login |
| `POST /auth/logout` | Auth | Invalidate session |
| `GET /projects` | Auth | List user projects |
| `POST /projects` | Auth | Create project (free limit: 3) |
| `GET /billing/plan` | Auth | Plan limits and usage |
| `GET /vault-items` | Auth | Stub — returns empty list |

**Security middleware:** CORS, rate limits (30/15min auth, 120/15min public), JWT/session auth.

---

## 5. Web app

| Area | Path | Notes |
|------|------|-------|
| Landing page | `apps/web/src/pages/LandingPage.tsx` | Vault demo, pricing, trust FAQ, safety/promotion buttons |
| WWH2 guided help | `apps/web/src/wwh2/` | 7 playbooks, spotlight tours, star ratings — bundled on secretlayer.net |
| Entry | `apps/web/src/App.tsx` | Landing + WWH2 panel |

WWH2 is **in scope** for secretlayer.net (onboarding/help for the product) but is a separately branded sub-surface ("Powered by WWH2"). It could become `@secretlayer/wwh2` later if sold standalone.

**Marketing stubs (no implementation):** "Hadassah Pro reviews" and "developer protection workflows" appear in pricing/playbook copy only — not part of the runtime system. Remove or implement in a future Hadassah product repo.

---

## 6. Safety engine & promotion gate

### Safety checks (`packages/safety-engine`)

- Secret leak patterns (AWS, GitHub, Stripe, DB URLs, JWTs)
- Transport security (HTTPS, HSTS)
- CSP / security headers
- Auth hardening (JWT secret not default)
- Rate limiting, encryption-at-rest, audit logging

**Scoring:** start at 100; critical −25, warn −8. Pass if score ≥ 80 and zero critical blockers.

### Promotion gate (`packages/promotion`)

- Blocks promotion if safety fails
- Builds plan (changelog, marketing-site, social-announcement)
- Optional webhook on pass (`PROMOTION_WEBHOOK_URL`)

### CLI (local & CI)

```bash
pnpm safety:run https://secretlayer.net .
pnpm promote:check https://secretlayer.net 0.2.0
```

---

## 7. What it takes to run SecretLayer

### Local development

```bash
pnpm install
cp .env.example .env
pnpm dev          # web :5173 + api :8787
```

| Service | Port | Command |
|---------|------|---------|
| Web | 5173 | `pnpm dev:web` |
| API | 8787 | `pnpm dev:api` |

Vite proxies `/api/*` → `localhost:8787` (`apps/web/vite.config.ts`).

**Env vars (`.env.example`):**

| Variable | Required | Purpose |
|----------|----------|---------|
| `JWT_SECRET` | Prod | API auth |
| `DATABASE_URL` | Prod (WWH2) | Postgres for WWH2 feedback |
| `WEB_ORIGIN` | Prod | CORS origin |
| `PORT` | — | API port (default 8787) |
| `WWH2_DATA_DIR` | Local | JSON fallback when no Postgres |
| `PROMOTION_WEBHOOK_URL` | Optional | Webhook when promotion passes |

### Production (recommended)

**One Railway service** (`railway.toml`):

1. Build: `pnpm install && pnpm -r build`
2. Start: `node apps/api/dist/index.js`
3. Healthcheck: `/health`
4. API serves `apps/web/dist` statically in production (`apps/api/src/static.ts`)

**Railway env:**

```
WEB_ORIGIN=https://secretlayer.net
JWT_SECRET=<strong-random>
NODE_ENV=production
DATABASE_URL=<postgres plugin>
```

**DNS:** Point `secretlayer.net`, `www`, and optionally `api` to Railway.

See `docs/DEPLOY_LIVE.md` for step-by-step.

### CI

| Workflow | Purpose |
|----------|---------|
| `safety-gate.yml` | Build, test, scan `https://secretlayer.net` on push/PR |
| `deploy.yml` | Build + test SecretLayer on push to `main` |

### Quality gates

```bash
pnpm build
pnpm test
pnpm typecheck
pnpm safety:run https://secretlayer.net .
pnpm promote:check https://secretlayer.net 0.2.0
```

Promotion requires safety score ≥ 80 with zero critical findings.

---

## 8. Implementation vs roadmap

| Capability | Status |
|------------|--------|
| Landing + vault demo UI | Shipped |
| WWH2 guided tours + feedback | Shipped |
| Safety engine + promotion gate | Shipped |
| Auth / projects API | MVP (in-memory) |
| Vault items CRUD | Stub |
| Stripe billing | Roadmap |
| CLI (`secretlayer init`) | Roadmap |
| GitHub Action secret scan | Roadmap |
| Production DB for auth/projects | Roadmap |

---

## 9. Separated scope (`external/`)

The following were **tangled into this repo** but are **not** secretlayer.net:

| Item | Why separated |
|------|---------------|
| `external/family-testing-services/` | Complete clinic website for family-testing.com |
| `external/family-testing-deploy/` | GoDaddy/Render deploy mirror of FTS |
| `external/render.yaml` | Render blueprint for FTS only |
| `external/.github/workflows/*` | FTS GitHub Pages / Netlify deploy workflows |
| `external/scripts/` | FTS deploy zip builder |

**Recommended next step:** Extract `external/` into dedicated GitHub repositories (`family-testing-services`, etc.) and point Render/Netlify/GoDaddy at those repos. Until then, `external/README.md` documents the boundary.

---

## 10. Naming cleanup checklist

| Item | Action |
|------|--------|
| GitHub repo `SecretLair-` / `SecretLayer` | Rename to `secretlayer` (ops) |
| Root `netlify.toml` | Must publish `apps/web/dist` for SecretLayer (not FTS) |
| Hadassah Pro marketing copy | Remove from SecretLayer or implement elsewhere |
| `static.ts` log "WWH2 web dist" | Cosmetic — serves SecretLayer web bundle |

---

## Quick reference: core vs external

```
/workspace
├── apps/                    ← SecretLayer
├── packages/                ← SecretLayer
├── docs/                    ← SecretLayer
├── railway.toml             ← SecretLayer production
├── netlify.toml             ← SecretLayer (optional static host)
├── .github/workflows/
│   ├── safety-gate.yml      ← SecretLayer
│   └── deploy.yml           ← SecretLayer verify only
└── external/                ← NOT SecretLayer — extract to own repos
    ├── family-testing-services/
    ├── family-testing-deploy/
    ├── render.yaml
    └── .github/workflows/
```
