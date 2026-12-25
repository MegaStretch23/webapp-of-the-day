# webapp-of-the-day

A factory that turns a keyword-backed long-tail niche into one complete single-page web app: a tool, a guide page (pSEO), a sitemap and a robots file.

```
git clone https://github.com/MegaStretch23/webapp-of-the-day && cd webapp-of-the-day
node scripts/generate.mjs            # niches.json -> apps/<slug>/ (refuses a keyword under 4 words or with no search read)
cd apps/<slug> && npm ci && npx next build && npx next start
```

## Live apps

| app | keyword | monthly searches (Keyword Planner read, 2026-12-11) | live | Pro export key ($5, one-time) |
|---|---|---|---|---|
| APA Citation Generator | citation generator for apa | 1300 | https://wotd-apa-citation-generator.vercel.app/ | https://vedovino.gumroad.com/l/inush?utm_source=github&utm_medium=readme&utm_campaign=webapp-of-the-day |
| Invoice Generator for Freelancers | invoice generator for freelancers | 10 | https://wotd-freelance-invoice-generator.vercel.app/ | https://vedovino.gumroad.com/l/vnpfjh?utm_source=github&utm_medium=readme&utm_campaign=webapp-of-the-day |
| Free Meal Planning App | free meal planning app | 10 | https://wotd-free-meal-planning-app.vercel.app/ | https://vedovino.gumroad.com/l/eikdro?utm_source=github&utm_medium=readme&utm_campaign=webapp-of-the-day |
| Monthly Budget Calculator | monthly budget calculator free | 10 | https://wotd-monthly-budget-calculator.vercel.app/ | https://vedovino.gumroad.com/l/tdhvvi?utm_source=github&utm_medium=readme&utm_campaign=webapp-of-the-day |
| Receipt Maker with Items | receipt maker with items | 10 | https://wotd-receipt-maker-with-items.vercel.app/ | https://vedovino.gumroad.com/l/xoxenpn?utm_source=github&utm_medium=readme&utm_campaign=webapp-of-the-day |

Directory: https://wotd-directory.vercel.app/

## Traffic reads

| read date (UTC) | window | visits (six sites) | Pro keys sold (five products) | source |
|---|---|---|---|---|
| 2026-12-22 | 2026-12-11 to 2026-12-22 | not measured | 0 | Gumroad API sales count per product. Visits: no counter was installed in this window, so there is no number, not a zero. |

Visit counting started on 2026-12-22: Vercel Web Analytics (cookieless) is on for all six sites and each page loads `/_vercel/insights/script.js`. The first 7-day read with a visit number is due 2026-12-29. The targets set for the test were 2,000 organic visits and 10 paid keys in 7 days; the first window ended with 0 keys sold and no visit number.

## What an app contains
- `/` the tool, with a three-step first-visit guide (stored in the browser only).
- `/guide` the pSEO page: the keyword, the steps, and an example output that the app's own tool produced from the sample inputs.
- `/sitemap.xml` and `/robots.txt`.
- A cookieless visit counter (Vercel Web Analytics). Nothing typed into a tool is sent to it.

## Pro export
Each app is free. Pro adds one thing: the result as a downloadable .txt file. It is sold as a Gumroad license key, one product per app (links in the table above; set on 2026-12-21). The key is checked on the server with Gumroad on every export (`app/api/pro/export/route.ts`, `lib/license.ts`); an app with no `gumroadProductId` in `niches.json` answers 403. No sale has been made yet, so the export has been exercised with a stubbed Gumroad answer and with real invalid keys, not with a purchased key.

## Not in the template yet
- No sign-in. No account system is built.
- No user accounts: Pro is unlocked by a license key, not a sign-in.

## Rules
- Nothing here claims a sale, a review or a user count. Numbers in the tables come from a read, dated in the table.
- Keywords are taken from a Keyword Planner read. A niche with volume under 10 a month is a weak test, not a validated market.

## CI
`.github/workflows/build.yml` runs on every push to main and on pull requests: it re-scaffolds the apps from `niches.json` (fails if `apps/` is stale) and builds every app.
