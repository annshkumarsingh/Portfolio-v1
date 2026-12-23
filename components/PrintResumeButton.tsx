"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
    >
      <Printer className="w-4 h-4" aria-hidden />
      Print / Save as PDF
    </button>
  );
}

