#!/usr/bin/env node
// generate.mjs - scaffold one complete Next.js app per niche from template/ + niches.json.
//   node scripts/generate.mjs [niches.json] [--only <slug>]
// Writes apps/<slug>/ (a copy of template/ with its own niche.json). Each app keeps the same
// routes (/, /guide, /sitemap.xml, /robots.txt). Refuses a niche whose keyword has fewer than 4 words
// or no monthlySearches field, because the factory only ships keyword-backed niches.
import { cpSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const file = args.find((a) => a.endsWith(".json")) ?? join(root, "niches.json");
const niches = JSON.parse(readFileSync(file, "utf8"));
const project = (slug) => `wotd-${slug}`;

let made = 0;
for (const n of niches) {
  if (only && n.slug !== only) continue;
  const words = n.keyword.trim().split(/\s+/).length;
  if (words < 4 || !(n.monthlySearches > 0)) {
    console.error(`REFUSED ${n.slug}: keyword "${n.keyword}" needs 4+ words and a monthly search read > 0`);
    process.exitCode = 3;
    continue;
  }
  const dest = join(root, "apps", n.slug);
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  cpSync(join(root, "template"), dest, {
    recursive: true,
    filter: (src) => !/node_modules|\.next/.test(src),
  });
  const niche = { ...n, siteUrl: `https://${project(n.slug)}.vercel.app`, proUrl: n.proUrl || "", gumroadProductId: n.gumroadProductId || "" };
  writeFileSync(join(dest, "niche.json"), JSON.stringify(niche, null, 2) + "\n");
  console.log(`GENERATED apps/${n.slug} (${words}-word keyword, ${n.monthlySearches}/mo) -> ${niche.siteUrl}`);
  made++;
}
console.log(`generated ${made} app(s)`);
