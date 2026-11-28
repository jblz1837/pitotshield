"use client";
import { useEffect, useState } from "react";

export default function AutoHideHeader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const difference = currentY - previousY;
      if (currentY < 100) setHidden(false);
      else if (difference > 5) setHidden(true);
      else if (difference < -5) setHidden(false);
      previousY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-20 border-b border-slate-200 bg-white/95 text-slate-900 shadow-sm backdrop-blur-md motion-safe:transition-transform motion-safe:duration-300 ${hidden ? "-translate-y-full" : "translate-y-0"}`} onFocusCapture={() => setHidden(false)}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 sm:flex-row sm:gap-4 sm:py-2 lg:gap-8 lg:px-10">
        <a href="#" aria-label="DeGroff Aviation Technologies homepage" className="inline-flex w-fit shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/degroff-header-white.svg`} alt="DeGroff Aviation Technologies™ official logo" width={362} height={172} className="h-20 w-auto max-w-full object-contain brightness-0 sm:h-24 lg:h-28" />
        </a>
        <nav className="flex w-full min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold tracking-wide text-slate-900 sm:w-auto sm:flex-1 sm:justify-end sm:gap-x-4 sm:text-sm lg:gap-x-6 lg:text-base" aria-label="Main navigation">
          <a href="#how">Technology</a><a href="#applications">Applications</a><a href="#roi">ROI</a><a href="#demo">Demonstration</a><a href="#contact">Contact</a>
          <a href="https://www.degroffaviation.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit DeGroff Aviation Technologies main website (opens in a new tab)" className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-amber-300/70 bg-amber-300 px-3 py-2 text-xs font-extrabold tracking-wide text-[#081d30] shadow-sm transition hover:border-amber-200 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:px-4 sm:text-sm">DeGroff Aviation ↗</a>
        </nav>
      </div>
    </header>
  );
}
