"use client";

import { useState } from "react";
import { N } from "@/lib/niche";
import { run, type Values } from "@/lib/kinds";
import Onboarding from "./Onboarding";
import ProExport from "./ProExport";

export default function Tool() {
  const [values, setValues] = useState<Values>({});
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = run(N.kind, values);
    setCopied(false);
    setResult(r.ok ? { ok: true, text: r.output } : { ok: false, text: r.error });
  }

  async function copy() {
    if (!result?.ok) return;
    await navigator.clipboard.writeText(result.text);
    setCopied(true);
  }

  return (
    <>
      <Onboarding slug={N.slug} />
      <div className="card">
      <form onSubmit={submit}>
        {N.fields.map((f) => (
          <label key={f.name} className="field">
            <span>{f.label}</span>
            {f.type === "textarea" ? (
              <textarea
                rows={5}
                placeholder={f.placeholder}
                value={values[f.name] ?? ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
              />
            ) : (
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={values[f.name] ?? ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div className="row">
          <button type="submit">Generate</button>
          <button type="button" className="ghost" onClick={() => setValues(N.sample)}>
            Load example
          </button>
        </div>
      </form>

      {result && (
        <section className="result" aria-live="polite">
          {result.ok ? (
            <>
              <pre>{result.text}</pre>
              <div className="row">
                <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
                <button type="button" className="ghost" onClick={() => window.print()}>Print</button>
                {N.proUrl && (
                  <a className="ghost" href={N.proUrl} rel="noopener">Pro version</a>
                )}
              </div>
              <ProExport values={values} />
            </>
          ) : (
            <p className="error">{result.text}</p>
          )}
        </section>
      )}
      </div>
    </>
  );
}
