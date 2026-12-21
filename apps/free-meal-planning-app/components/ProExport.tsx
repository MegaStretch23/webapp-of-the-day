"use client";

import { useState } from "react";
import { N } from "@/lib/niche";

// Pro export panel. The license check and the output both happen on the server (/api/pro/export).
export default function ProExport({ values }: { values: Record<string, string> }) {
  const [key, setKey] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function exportPro() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/pro/export", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ licenseKey: key, values }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({ error: "Export failed." }));
        setMsg(j.error ?? "Export failed.");
        return;
      }
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `${N.slug}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setMsg("Export failed. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="pro">
      <summary>Pro export (license key)</summary>
      <p className="lede">
        Pro saves the result as a .txt file. It needs a license key, checked online each time you export.
        {N.proUrl && (
          <>
            {" "}
            <a href={N.proUrl} rel="noopener">Get a license key on Gumroad</a>.
          </>
        )}
      </p>
      <label className="field">
        <span>License key</span>
        <input value={key} onChange={(e) => setKey(e.target.value)} autoComplete="off" />
      </label>
      <div className="row">
        <button type="button" onClick={exportPro} disabled={busy || !key.trim()}>
          {busy ? "Checking..." : "Download .txt"}
        </button>
      </div>
      {msg && <p className="error">{msg}</p>}
    </details>
  );
}
