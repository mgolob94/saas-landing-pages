"use client";

import { useState } from "react";

/** Collapsible on mobile, always open on desktop. */
export default function FilterPanel({ activeCount, children }: { activeCount: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left font-bold lg:pointer-events-none"
      >
        <span>
          Filtri
          {activeCount > 0 ? (
            <span className="ml-2 rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">{activeCount}</span>
          ) : null}
        </span>
        <span className={`text-slate-400 transition lg:hidden ${open ? "rotate-180" : ""}`} aria-hidden>
          ▾
        </span>
      </button>
      <div className={`border-t border-slate-100 p-4 ${open ? "block" : "hidden"} lg:block`}>{children}</div>
    </div>
  );
}
