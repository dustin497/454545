# Avoiding Secret Leaks in Local Dev

*Target keywords: secret leaks local development, .env gitignore, developer security*

The most common secret leak isn't a sophisticated attack — it's `git push` with an unignored `.env` file.

## The usual suspects

1. **Committed `.env` files** — Even if removed later, they live in git history
2. **CI logs** — Debug prints that echo environment variables
3. **Screenshots & screen shares** — Terminal with `export STRIPE_KEY=sk_live_...`
4. **AI assistant context** — Pasting credentials into ChatGPT, Cursor, or Copilot chat
5. **Docker images** — Baking secrets into layers instead of runtime env injection

## Prevention checklist

```bash
# Verify nothing sensitive is staged
git diff --cached | grep -iE '(api[_-]?key|secret|password|token|sk_live|sk_test)'

# Scan history (install gitleaks or trufflehog)
gitleaks detect --source . -v
```

Add to `.gitignore`:
```
.env
.env.*
!.env.example
*.pem
credentials.json
```

## Safer workflow

1. Store secrets in an **encrypted vault** (master password unlocks locally)
2. Use `.env.example` with placeholder values only
3. Inject secrets at runtime via your vault CLI or manual copy (never auto-commit)
4. Rotate immediately if a key touches git, Slack, or an AI chat log

## Zero-knowledge vault for devs

[SecretLayer](https://secretlayer.net?utm_source=blog&utm_medium=organic&utm_campaign=avoid-secret-leaks) encrypts in the browser before anything hits localStorage or sync. Free tier: 10 secrets, 3 projects.

**CTA:** [Download the free API Key Security Checklist →](https://secretlayer.net/checklist?utm_source=blog&utm_medium=organic&utm_campaign=avoid-secret-leaks)

---

*Publish targets: r/devops, r/webdev, Lobsters, Hacker News comments*
