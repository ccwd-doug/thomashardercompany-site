# thomashardercompany.com

Converted from WordPress (Avada + Slider Revolution) in December 2026. Shared rules: `../../CLAUDE.md`, accounts: `../CLAUDE.md`.

- The words match the original except for typo fixes and corrections approved on 2026-12-31. Don't reword anything else without asking.
- `/portfolio_category/water-resource-manegement/` is misspelled on purpose (the existing address).
- Every page has one `<h1>`: the banner title, the logo on the home page, or a hidden one where the original had no heading.
- `heroFixed: true` banners sit behind the header and stay in place on desktop while the page scrolls over them.
- Search is static: `src/pages/search-index.json.ts` builds the index, `src/scripts/search.ts` shows results on `/search/`.
- `wrangler.jsonc` has a placeholder D1 ID until the database is created.
- DNS is at GoDaddy and mail is on Microsoft 365 with a strict SPF record (`-all`). Keep the mail records when the domain
  moves to Cloudflare, and authenticate Brevo by DKIM before sending from `noreply@thomashardercompany.com`.
- `exports/` holds the WordPress export, which includes real form submissions. Never copy those into the project.
