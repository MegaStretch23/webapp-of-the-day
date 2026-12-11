// Server-only. Asks Gumroad whether a license key belongs to THIS app's product and is still valid.
// Fails closed: no product id, unknown key, other product, refund, chargeback or network error = no Pro.
export type LicenseResult = { ok: true } | { ok: false; reason: string };

export async function verifyLicense(productId: string, licenseKey: string): Promise<LicenseResult> {
  if (!productId) return { ok: false, reason: "Pro is not on sale yet." };
  let res: Response;
  try {
    res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: "false",
      }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, reason: "Could not reach the license service. Try again." };
  }
  const data = await res.json().catch(() => null);
  if (!data || data.success !== true) return { ok: false, reason: "That license key is not valid for this app." };
  const p = data.purchase ?? {};
  if (p.product_id !== productId) return { ok: false, reason: "That license key is for a different product." };
  if (p.refunded || p.chargebacked) return { ok: false, reason: "That purchase was refunded." };
  return { ok: true };
}
