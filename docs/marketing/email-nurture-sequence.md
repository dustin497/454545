# Email Nurture Sequence — SecretLayer

Use with waitlist/newsletter signups. Track opens/clicks with UTM params on all links.

---

## Email 1 — Welcome (Day 0)

**Subject:** Your encrypted vault is ready — start in 2 minutes

Hi {{first_name | default:"there"}},

Welcome to SecretLayer. You signed up because secret sprawl is real — API keys in notes, client creds in Slack, renewal dates nowhere.

**Quick start:**
1. Visit [secretlayer.net](https://secretlayer.net?utm_source=email&utm_medium=nurture&utm_campaign=welcome)
2. Set a master password (encrypted in your browser)
3. Import your first 3 secrets

Free tier: 10 secrets, 3 projects. No credit card.

— The SecretLayer team

---

## Email 2 — Security deep-dive (Day 3)

**Subject:** Can we read your secrets? (No — here's why)

Zero-knowledge isn't a buzzword for us. Your master password derives an AES-GCM key **in the browser**. We only store ciphertext.

Read the architecture: [Trust & Security FAQ](https://secretlayer.net#trust-section?utm_source=email&utm_medium=nurture&utm_campaign=security-deep-dive)

Bonus: [API Key Security Checklist (PDF-ready)](https://secretlayer.net/checklist?utm_source=email&utm_medium=nurture&utm_campaign=security-deep-dive)

---

## Email 3 — Multi-device sync (Day 7)

**Subject:** Same vault, new laptop — encrypted sync

Moving between devices? Personal ($4.99/mo) adds encrypted cloud sync — still zero-knowledge, still ciphertext-only on our servers.

[Compare plans →](https://secretlayer.net#pricing-section?utm_source=email&utm_medium=nurture&utm_campaign=sync-value)

---

## Email 4 — Pro upsell (Day 14)

**Subject:** AI agents + API keys? Hadassah Pro has you covered

If you're using AI coding assistants, Pro ($9.99/mo) adds Hadassah Pro reviews — safe context boundaries so agents help without leaking secrets.

[Upgrade to Pro →](https://secretlayer.net?utm_source=email&utm_medium=nurture&utm_campaign=pro-upsell&utm_content=hadassah)

---

## Email 5 — Social proof (Day 21)

**Subject:** What builders say about SecretLayer

{{user_review_snippet}}

Try WWH2 guided help — free spotlight tours for every feature: [Open guided help](https://secretlayer.net?utm_source=email&utm_medium=nurture&utm_campaign=social-proof#wwh2)

---

*Wire to Mailchimp/ConvertKit/Resend when ready. Capture emails via POST /api/leads/waitlist with source=newsletter.*
