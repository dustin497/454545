# Daily Posting Checklist — SecretLayer

Aim for 5–15 touchpoints/day across high-signal dev communities. Rotate channels to avoid bans.

## Morning (15 min)

- [ ] Check analytics: Plausible dashboard or `curl https://api.secretlayer.net/analytics/summary`
- [ ] Review referrer traffic from yesterday's posts
- [ ] Pick 1 blog/article to share (rotate `content/blog/`)

## Posting rotation (pick 5–15)

### Tier 1 — High signal (1–3/day)
- [ ] Reddit: r/SaaS, r/indiehackers, r/devops, r/webdev, r/Entrepreneur
- [ ] Hacker News: Show HN or thoughtful comment
- [ ] Dev.to or Hashnode: publish or cross-post article

### Tier 2 — Social (2–4/day)
- [ ] X/Twitter: thread or demo clip
- [ ] LinkedIn: founder/builder story
- [ ] Product Hunt: comment or update

### Tier 3 — Community & directories (2–5/day)
- [ ] Indie Hackers forum
- [ ] Relevant Discord/Slack (dev tools, indie hackers)
- [ ] GitHub discussions / README update
- [ ] AlternativeTo, SaaSHub, dev tool directories
- [ ] Lobsters (technical posts only)
- [ ] r/MachineLearning (AI-key safety angle, sparingly)

### Tier 4 — Deep engagement (1–2/day)
- [ ] Stack Overflow answers (where genuinely helpful)
- [ ] Comment on competitor/alternative threads with value-first take

## Rules

1. **Value first** — problem → insight → soft CTA. No pure spam.
2. **UTM every link** — run `./scripts/marketing/utm-links.sh`
3. **Track conversions** — `waitlist_join`, `signup`, `vault_created` events
4. **Weekly review** — double down on top `utm_source` performers

## Quick metrics commands

```bash
# Generate today's UTM links
./scripts/marketing/utm-links.sh $(date +%Y-%m-%d)

# API summary (when API is running)
curl -s http://localhost:8787/analytics/summary | jq

# Waitlist count
curl -s http://localhost:8787/leads/waitlist/count | jq
```
