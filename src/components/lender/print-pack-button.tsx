"use client";

export function PrintPackButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
    >
      Download as PDF
    </button>
  );
}
