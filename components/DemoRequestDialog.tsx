"use client";

import LeadForm from "./LeadForm";

const dialogId = "demo-request-dialog";

export function RequestDemoButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls={dialogId}
      onClick={() => {
        const dialog = document.getElementById(dialogId);
        if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
      }}
    >
      Request a Live Demo
    </button>
  );
}

export function DemoRequestDialog() {
  return (
    <dialog
      id={dialogId}
      aria-labelledby="demo-request-title"
      aria-describedby="demo-request-description"
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-white/30 bg-[#0c293f] p-0 text-slate-100 shadow-2xl backdrop:bg-slate-950/75"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="demo-request-title" className="text-2xl font-black leading-tight text-white sm:text-3xl">Request a Live Demo</h2>
          <button
            type="button"
            aria-label="Close demo request form"
            className="shrink-0 rounded-lg border border-white/40 px-3 py-2 text-sm font-bold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <p id="demo-request-description" className="mb-6 mt-3 text-sm leading-6 text-slate-200 sm:text-base">
          Discuss aircraft compatibility, technical evaluations, and purchasing options with DeGroff Aviation Technologies™.
        </p>
        <LeadForm />
      </div>
    </dialog>
  );
}
