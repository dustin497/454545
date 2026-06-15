# SecretLayer-Lab

Sandbox repo for **experiments, prototypes, and client one-offs** — not production.

Production SecretLayer: **[dustin497/454545](https://github.com/dustin497/454545)**

## What goes here

| Use this lab for | Examples |
|------------------|----------|
| New product spikes | Chameleon clone tool, receipt scanners |
| Client websites | Clinic sites, landing pages |
| Deploy experiments | GoDaddy zips, Render configs |
| AI / tooling trials | Continue configs, local Ollama workflows |

## Start a new experiment

```bash
cp -r templates/vite-react experiments/my-idea
cd experiments/my-idea
npm install && npm run dev
```

## Promoting to production

Port only the code that belongs in `apps/web`, `apps/api`, or `packages/*` — open a PR on the main SecretLayer repo with `pnpm verify:scope` passing.
