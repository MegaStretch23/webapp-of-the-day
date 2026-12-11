"use client";

import { useEffect, useState } from "react";

// Three-step first visit. Stored in this browser only (localStorage). Nothing is sent anywhere.
export default function Onboarding({ slug }: { slug: string }) {
  const key = `onboarded:${slug}`;
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    setStep(localStorage.getItem(key) ? null : 0);
  }, [key]);

  if (step === null) return null;

  const steps = [
    "Fill in the fields. Each one is used exactly as you type it.",
    "Press Generate. The result is built from your inputs only.",
    "Copy or print the result. Use Load example to see a filled-in run first.",
  ];

  function next() {
    if (step! < steps.length - 1) setStep(step! + 1);
    else {
      localStorage.setItem(key, "1");
      setStep(null);
    }
  }

  return (
    <div className="onboard" role="dialog" aria-label="Quick start">
      <p>
        <strong>Step {step! + 1} of {steps.length}.</strong> {steps[step!]}
      </p>
      <div className="row">
        <button type="button" onClick={next}>{step! < steps.length - 1 ? "Next" : "Got it"}</button>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            localStorage.setItem(key, "1");
            setStep(null);
          }}
        >
          Skip
        </button>
      </div>
    </div>
  );
}
