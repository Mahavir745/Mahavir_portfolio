# Security notes

Static React/Vite site on Vercel. No backend, no database, no login, no forms.

## What is in place
- **Headers** (`vercel.json`): CSP with no inline scripts, HSTS, nosniff, frame-ancestors none, strict Referrer/Permissions/COOP/CORP policies.
- **Human check**: Cloudflare Turnstile in the Contact section. `api/contact.js` verifies the token server-side and only then returns email and phone, which live in Vercel env vars (not in the repo or bundle).
- **robots.txt**: disallows AI training and scraper crawlers. Voluntary for the bot.
- **Dependencies**: `npm audit` is 0 vulnerabilities; CI fails on high severity; Dependabot opens weekly PRs.
- **Secrets**: `.env*` is git-ignored. Never put secrets in `VITE_*` variables or anywhere in client code, the browser can read them. Only `TURNSTILE_SITE_KEY` is public by design.

## Do these in Vercel (cannot be done from code)
1. Project > Firewall: turn on Bot Protection / Vercel BotID, and add a rate-limit rule.
2. Project > Settings > Security: enable Attack Challenge Mode if traffic spikes.
3. Enable 2FA on the Vercel, GitHub and domain accounts.

## Update checklist
Add a project or job: edit `src/data/portfolioData.js` only. New external domain: add it to the CSP in `vercel.json`. Before pushing: `npm audit` and `npm run build`.
