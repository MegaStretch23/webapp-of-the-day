// The tool logic for each niche kind. Pure functions: no network, no storage.
// Every output is computed from the user's own inputs. Nothing here invents a sale, a user count or a review.

export type Values = Record<string, string>;
export type Result = { ok: true; output: string } | { ok: false; error: string };

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const num = (s: string | undefined) => {
  const v = Number((s ?? "").replace(/[^0-9.\-]/g, ""));
  return Number.isFinite(v) ? v : NaN;
};

// "Name | a | b" lines -> rows of trimmed cells; blank lines are dropped.
export function rowsOf(text: string | undefined): string[][] {
  return (text ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split("|").map((c) => c.trim()));
}

// APA 7 reference for a web page or a book, from the fields the user typed.
function citation(v: Values): Result {
  const author = (v.author ?? "").trim();
  const year = (v.year ?? "").trim() || "n.d.";
  const title = (v.title ?? "").trim();
  const site = (v.site ?? "").trim();
  const url = (v.url ?? "").trim();
  if (!author || !title) return { ok: false, error: "Add an author and a title." };
  const parts = [`${author} (${year}).`, `${title}.`];
  if (site) parts.push(`${site}.`);
  if (url) parts.push(url);
  return { ok: true, output: parts.join(" ") };
}

// Invoice or receipt: "description | quantity | unit price" lines, optional tax %.
function invoice(v: Values): Result {
  const rows = rowsOf(v.items);
  if (rows.length === 0) return { ok: false, error: "Add at least one line: description | quantity | unit price." };
  let subtotal = 0;
  const lines: string[] = [];
  for (const [desc, qRaw, pRaw] of rows) {
    const q = num(qRaw ?? "1");
    const p = num(pRaw ?? "");
    if (!desc || !Number.isFinite(q) || !Number.isFinite(p)) {
      return { ok: false, error: `Line "${desc || "?"}" needs a number for quantity and unit price.` };
    }
    const amount = q * p;
    subtotal += amount;
    lines.push(`${desc} — ${q} × ${money(p)} = ${money(amount)}`);
  }
  const taxRate = num(v.tax || "0");
  const tax = Number.isFinite(taxRate) ? (subtotal * taxRate) / 100 : 0;
  const head = (v.to ?? "").trim() ? `To: ${v.to.trim()}\n` : "";
  return {
    ok: true,
    output: `${head}${lines.join("\n")}\nSubtotal: ${money(subtotal)}\nTax (${taxRate || 0}%): ${money(tax)}\nTotal: ${money(subtotal + tax)}`,
  };
}

// Budget: monthly income, then "expense | amount" lines.
function budget(v: Values): Result {
  const income = num(v.income);
  if (!Number.isFinite(income) || income <= 0) return { ok: false, error: "Enter your monthly income." };
  const rows = rowsOf(v.expenses);
  let spent = 0;
  const lines: string[] = [];
  for (const [name, amtRaw] of rows) {
    const a = num(amtRaw);
    if (!name || !Number.isFinite(a)) return { ok: false, error: `Expense "${name || "?"}" needs an amount.` };
    spent += a;
    lines.push(`${name}: ${money(a)} (${((a / income) * 100).toFixed(1)}% of income)`);
  }
  const left = income - spent;
  return {
    ok: true,
    output: `${lines.join("\n") || "No expenses added."}\nTotal spent: ${money(spent)} (${((spent / income) * 100).toFixed(1)}%)\nLeft over: ${money(left)}${left < 0 ? " — you are over budget" : ""}`,
  };
}

// Meal plan: "meal name | ingredient, ingredient" lines -> shopping list with duplicates merged.
function mealPlan(v: Values): Result {
  const rows = rowsOf(v.meals);
  if (rows.length === 0) return { ok: false, error: "Add at least one meal: name | ingredients separated by commas." };
  const meals = rows.map(([name]) => name);
  const seen = new Map<string, number>();
  for (const [, ing] of rows) {
    for (const item of (ing ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)) {
      seen.set(item, (seen.get(item) ?? 0) + 1);
    }
  }
  const shop = [...seen.keys()].sort().map((i) => `- ${i}${seen.get(i)! > 1 ? ` (used in ${seen.get(i)} meals)` : ""}`);
  return { ok: true, output: `Meals (${meals.length}):\n${meals.map((m, i) => `${i + 1}. ${m}`).join("\n")}\n\nShopping list:\n${shop.join("\n")}` };
}

export const KINDS = { citation, invoice, budget, "meal-plan": mealPlan } as const;
export type Kind = keyof typeof KINDS;

export function run(kind: Kind, v: Values): Result {
  const f = KINDS[kind];
  if (!f) return { ok: false, error: `Unknown kind ${kind}` };
  return f(v);
}
