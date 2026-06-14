# Marketing Monitoring — SecretLayer

## Built-in tracking

| Endpoint | Purpose |
|----------|---------|
| `POST /api/analytics/event` | Page views, signups, vault creation, checklist downloads, CTA clicks |
| `GET /api/analytics/summary` | Aggregated events by type, UTM source, campaign, top referrers |
| `GET /api/leads/waitlist/count` | Newsletter/waitlist size |

UTM params (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `ref`) are captured on first page load and attached to all events.

## Plausible (recommended)

1. Create a site at [plausible.io](https://plausible.io) for `secretlayer.net`
2. Set `VITE_PLAUSIBLE_DOMAIN=secretlayer.net` in Railway/build env
3. Rebuild and deploy web

Plausible receives custom events (`signup`, `vault_created`, etc.) with UTM props.

## Weekly review

1. Run `./scripts/marketing/utm-links.sh` before each campaign
2. Check `GET /api/analytics/summary` — double down on top `bySource`
3. Compare `waitlist_join` vs `signup` conversion by campaign
4. Update `docs/marketing/content-calendar.md` based on results

## Goals to track

- **Top-of-funnel:** `page_view` by `utm_source`
- **Lead capture:** `waitlist_join`, `checklist_download`
- **Activation:** `vault_created`, `signup`
- **Intent:** `plan_select`, `cta_click`
