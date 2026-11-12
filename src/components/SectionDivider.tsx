import React from "react";

/** Thin gold rule with a small diamond ornament, drawn in CSS only (no image). */
export default function SectionDivider() {
  return (
    <div
      aria-hidden
      className="print:hidden flex items-center justify-center gap-3 max-w-md mx-auto px-6 text-amber-600"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-500/60" />
      <span className="block w-2 h-2 rotate-45 border border-current opacity-70" />
      <span className="block w-2.5 h-2.5 rotate-45 bg-current opacity-80" />
      <span className="block w-2 h-2 rotate-45 border border-current opacity-70" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-500/60" />
    </div>
  );
}
