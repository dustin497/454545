# Daily Posting Templates — 5–15 Sites

Copy, customize, post. **Always include UTM links.** Run `./scripts/marketing/utm-links.sh launch` for fresh URLs.

---

## Reddit (r/SaaS, r/indiehackers, r/devops, r/webdev)

**Title:** I got tired of API keys scattered across Notes, Slack, and `.env` files — built a zero-knowledge vault

**Body:**
Managing keys across 4+ projects was chaos. Enterprise vaults felt like overkill for a solo builder.

So I built SecretLayer — browser-side AES-GCM encryption, local-first, encrypted sync on paid tier. Free tier: 10 secrets, 3 projects.

Architecture is inspectable (no "trust us" black box). WWH2 guided help walks you through setup.

Not trying to replace HashiCorp Vault for teams — this is for founders/operators who need a command center, not a platform migration.

Free tier: https://secretlayer.net?utm_source=reddit&utm_medium=organic&utm_campaign=saas

Happy to answer security architecture questions in comments.

---

## Hacker News (Show HN)

**Title:** Show HN: SecretLayer – zero-knowledge encrypted API key vault for builders

**Body:**
SecretLayer organizes API keys, client credentials, provider links, and renewal dates in one encrypted vault.

- Encrypts in browser (PBKDF2 + AES-GCM) before localStorage or sync
- Backend stores ciphertext only
- Free tier for solo builders; $4.99/mo for encrypted cloud sync
- WWH2 guided onboarding with spotlight highlights

https://secretlayer.net?utm_source=hackernews&utm_medium=organic&utm_campaign=show-hn

Would love feedback on the security model and onboarding flow.

---

## Dev.to / Hashnode (article intro)

Use full articles from `content/blog/`. Add canonical link back to secretlayer.net with UTM.

---

## X/Twitter (thread opener)

Secret sprawl is the #1 security risk for indie builders.

Not hackers — it's the Stripe key in Apple Notes, the OpenAI token in a committed .env, the client AWS cred in a 6-month-old Slack DM.

I built SecretLayer to fix this:
→ Zero-knowledge (encrypts in browser)
→ Free tier, no credit card
→ Encrypted sync when you need multi-device

https://secretlayer.net?utm_source=twitter&utm_medium=organic&utm_campaign=architecture-thread

---

## LinkedIn

After years of juggling API keys across client projects, I finally built the tool I wished existed.

SecretLayer is a local-first, zero-knowledge vault for builders — not enterprise overhead, just encrypted organization.

Free to try: https://secretlayer.net?utm_source=linkedin&utm_medium=organic&utm_campaign=founder-story

---

## Product Hunt / AlternativeTo / SaaSHub

**Tagline:** Encrypted API key command center for solo builders

**Description:** Organize API keys, client credentials, billing pages, and recovery notes. Browser-side encryption, encrypted cloud sync, offline-first. Free tier available.

**URL:** https://secretlayer.net?utm_source=producthunt&utm_medium=organic&utm_campaign=launch

---

## Stack Overflow / GitHub Discussions (answer format)

When asked about API key management for solo devs:

> For lightweight zero-knowledge storage, SecretLayer encrypts client-side before sync. Free tier covers small projects. Not a replacement for team secret managers, but good for indie/solo workflows: [link with UTM]

---

## Monitoring after each post

1. Check Plausible or `GET /api/analytics/summary` within 24h
2. Note traffic spike source in weekly review (`docs/marketing/content-calendar.md`)
3. A/B test headline on underperforming channels
