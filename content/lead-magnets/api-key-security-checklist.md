# API Key Security Checklist for Builders (2026)

**Free lead magnet from [SecretLayer](https://secretlayer.net?utm_source=checklist&utm_medium=lead-magnet&utm_campaign=launch)**

Use this checklist before you ship, share credentials, or onboard a new client project.

---

## 1. Storage & Access

- [ ] API keys are **not** committed to git (check `.env`, config files, CI logs)
- [ ] `.env` and secret files are in `.gitignore`
- [ ] Production keys are separate from development/staging keys
- [ ] Keys are stored in an **encrypted vault**, not plain notes or spreadsheets
- [ ] Team members only have access to keys they need (least privilege)

## 2. Local Development

- [ ] No secrets in shell history (`export KEY=...` — use a vault or direnv)
- [ ] Docker Compose / local configs use env files, not hardcoded values
- [ ] AI coding assistants (Cursor, Copilot) are not fed live production keys
- [ ] `.env.example` documents required vars without real values

## 3. Rotation & Lifecycle

- [ ] Renewal dates are tracked for paid APIs and domains
- [ ] Old keys are revoked after rotation (not just replaced in one place)
- [ ] Client offboarding includes key revocation checklist
- [ ] Webhook secrets rotated after team member departure

## 4. Multi-Device & Backup

- [ ] Encrypted backup exists for your vault (you hold the master password)
- [ ] Sync is **zero-knowledge** — backend never sees plaintext secrets
- [ ] Recovery notes stored separately from the keys themselves
- [ ] 2FA enabled on provider accounts (GitHub, Stripe, cloud consoles)

## 5. Incident Readiness

- [ ] You know which keys would be exposed if a laptop was stolen
- [ ] Provider billing pages bookmarked for emergency key rotation
- [ ] Audit log or change history for who accessed what (Pro workflows)
- [ ] Run `git log -p` / secret scanners on repos quarterly

## 6. Client & Agency Work

- [ ] Each client project has isolated credential storage
- [ ] Client credentials never mixed with personal/side-project keys
- [ ] Handoff documentation includes vault export (encrypted) not plaintext
- [ ] Contract covers credential custody and rotation responsibilities

---

## Next step

**Try the free vault:** [secretlayer.net](https://secretlayer.net?utm_source=checklist&utm_medium=lead-magnet&utm_campaign=launch)

- 10 secrets, 3 projects — no credit card
- Browser-side AES-GCM encryption (PBKDF2-derived key)
- Local backup import/export
- Upgrade to Personal ($4.99/mo) for encrypted cloud sync

*Built for solo builders, founders, and agencies handling client work.*
