# webapp-of-the-day

A factory that turns a keyword-backed long-tail niche into one complete single-page web app: a tool, a guide page (pSEO), a sitemap and a robots file.

```
git clone https://github.com/MegaStretch23/webapp-of-the-day && cd webapp-of-the-day
node scripts/generate.mjs            # niches.json -> apps/<slug>/ (refuses a keyword under 4 words or with no search read)
cd apps/<slug> && npm ci && npx next build && npx next start
```

## Live apps

| app | keyword | monthly searches (Keyword Planner read, 2026-12-11) | live |
|---|---|---|---|
| APA Citation Generator | citation generator for apa | 1300 | https://wotd-apa-citation-generator.vercel.app/ |
| Invoice Generator for Freelancers | invoice generator for freelancers | 10 | https://wotd-freelance-invoice-generator.vercel.app/ |
| Free Meal Planning App | free meal planning app | 10 | https://wotd-free-meal-planning-app.vercel.app/ |
| Monthly Budget Calculator | monthly budget calculator free | 10 | https://wotd-monthly-budget-calculator.vercel.app/ |
| Receipt Maker with Items | receipt maker with items | 10 | https://wotd-receipt-maker-with-items.vercel.app/ |

Directory: https://wotd-directory.vercel.app/

## What an app contains
- `/` the tool, with a three-step first-visit guide (stored in the browser only).
- `/guide` the pSEO page: the keyword, the steps, and an example output that the app's own tool produced from the sample inputs.
- `/sitemap.xml` and `/robots.txt`.

## Not in the template yet
- No sign-in. No account system is built.
- No server-enforced paywall. A `Pro version` link appears only when a niche sets `proUrl`; none is set yet.

## Rules
- Nothing here claims a sale, a review or a user count. Numbers in the tables come from a read, dated in the table.
- Keywords are taken from a Keyword Planner read. A niche with volume under 10 a month is a weak test, not a validated market.

## CI
The build workflow is at `ci/build.workflow.yml`. It is not yet under `.github/workflows/`: the GitHub token used to publish this repo has no `workflow` scope, so GitHub refuses that path. Install it with `mkdir -p .github/workflows && git mv ci/build.workflow.yml .github/workflows/build.yml` once the scope is added. Until then each app is built by Vercel at deploy time.
