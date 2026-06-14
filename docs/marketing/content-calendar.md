# Content Calendar — SecretLayer Launch

Rotate 2–3 funnels weekly. Track all links with UTM params (see `scripts/marketing/utm-links.sh`).

## Week 1 — Content + Communities

| Day | Channel | Asset | UTM campaign |
|-----|---------|-------|--------------|
| Mon | Dev.to | `content/blog/api-key-security-without-enterprise-overhead.md` | `api-key-security-2026` |
| Tue | r/indiehackers | Zero-knowledge vault thread (value-first) | `reddit-indiehackers` |
| Wed | Hacker News | Show HN or comment on secrets thread | `hackernews` |
| Thu | Hashnode | `content/blog/avoiding-secret-leaks-in-local-dev.md` | `avoid-secret-leaks` |
| Fri | X/Twitter | Architecture breakdown thread + demo GIF | `twitter-architecture` |

## Week 2 — Social proof + Directories

| Day | Channel | Asset | UTM campaign |
|-----|---------|-------|--------------|
| Mon | Product Hunt | Launch or update comment | `producthunt` |
| Tue | AlternativeTo | Listing submission | `alternativeto` |
| Wed | SaaSHub | Listing submission | `saashub` |
| Thu | r/devops | Local dev leak prevention tips | `reddit-devops` |
| Fri | LinkedIn | Founder story: "I built this because..." | `linkedin-founder` |

## Week 3 — Partnerships + Retargeting prep

| Day | Channel | Asset | UTM campaign |
|-----|---------|-------|--------------|
| Mon | GitHub README | Link to checklist + vault | `github-readme` |
| Tue | Indie Hackers forum | Case study post | `ih-forum` |
| Wed | Discord/Slack dev communities | Workflow demo | `discord-devtools` |
| Thu | r/SaaS | Pricing transparency post | `reddit-saas` |
| Fri | Lobsters | Technical zero-knowledge post | `lobsters` |

## Weekly review metrics

Check `GET /api/analytics/summary` (or Plausible dashboard):

- Sessions by `utm_source`
- `waitlist_join` and `signup` conversion rates
- Bounce rate on landing (Plausible)
- Top referrers

**Double down** on channels with highest `signup` + `vault_created` events.

## Post format template

```
Problem: [1 sentence on secret sprawl / leak fear]
Solution: Lightweight zero-knowledge vault — encrypts in browser, syncs ciphertext only
Proof: Free tier, inspectable architecture, WWH2 guided onboarding
CTA: https://secretlayer.net?utm_source=X&utm_medium=organic&utm_campaign=Y
```
