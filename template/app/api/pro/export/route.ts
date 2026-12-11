import { NextResponse } from "next/server";
import { N } from "@/lib/niche";
import { run, type Values } from "@/lib/kinds";
import { verifyLicense } from "@/lib/license";

// Pro export: the result as a .txt file. Enforced on the server: the license is checked with
// Gumroad on every request, and the output is produced here, not trusted from the browser.
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { licenseKey?: unknown; values?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  if (!N.gumroadProductId) return NextResponse.json({ error: "Pro is not on sale yet." }, { status: 403 });
  const key = typeof body.licenseKey === "string" ? body.licenseKey.trim() : "";
  if (!key || key.length > 200) return NextResponse.json({ error: "Enter your license key." }, { status: 401 });

  const lic = await verifyLicense(N.gumroadProductId, key);
  if (!lic.ok) return NextResponse.json({ error: lic.reason }, { status: 403 });

  // Only this niche's declared fields, strings only, capped length.
  const raw = (body.values && typeof body.values === "object" ? body.values : {}) as Record<string, unknown>;
  const values: Values = {};
  for (const f of N.fields) {
    const v = raw[f.name];
    if (typeof v === "string") values[f.name] = v.slice(0, 5000);
  }
  const r = run(N.kind, values);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: 400 });
  return new NextResponse(r.output, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "content-disposition": `attachment; filename="${N.slug}.txt"`,
      "cache-control": "no-store",
    },
  });
}
