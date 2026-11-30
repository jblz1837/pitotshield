"use client";
import { useEffect, useState } from "react";

const STORAGE_KEY = "dat_company_visitor_consent_v1";
type Choice = "accept" | "decline" | null;

export default function VisitorConsent() {
  const [choice, setChoice] = useState<Choice | "loading">("loading");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      setChoice(stored === "accept" ? "accept" : stored === "decline" ? "decline" : null);
      setOpen(stored !== "accept" && stored !== "decline");
    } catch {
      setChoice(null);
      setOpen(true);
    }
  }, []);
  function save(next: "accept" | "decline") {
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* consent applies for this visit */ }
    setChoice(next);
    setOpen(false);
    if (next === "accept") window.dispatchEvent(new Event("dat-apollo-consent-granted"));
  }
  if (choice === "loading") return null;
  return <>
    {open && <div role="dialog" aria-label="Website analytics preferences" aria-modal="false" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-xl border border-slate-300 bg-white p-4 text-slate-900 shadow-2xl sm:left-auto sm:right-5 sm:w-[480px]">
      <p className="text-sm font-bold">Website analytics preferences</p>
      <p className="mt-1 text-xs leading-5 text-slate-700">We use optional Apollo company-level visitor analytics to understand which organizations may be interested in our products. You can accept or decline. <a className="underline" href="/privacy/">Privacy details</a>.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => save("accept")} className="rounded-md bg-[#103d63] px-4 py-2 text-sm font-semibold text-white">Accept company analytics</button>
        <button type="button" onClick={() => save("decline")} className="rounded-md border border-slate-400 px-4 py-2 text-sm font-semibold text-slate-900">Decline</button>
      </div>
    </div>}
    {!open && <button type="button" onClick={() => setOpen(true)} className="fixed bottom-2 right-2 z-[80] rounded-md border border-slate-400 bg-white/95 px-2 py-1 text-[11px] text-slate-900 shadow-md">Privacy choices</button>}
  </>;
}
