import React from "react";

export default function Loading() {
  return (
    <div className="flex min-h-[260px] items-center justify-center">
      <div className="inline-flex flex-col items-center gap-3 text-xs text-slate-300">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
          Loading
        </p>
      </div>
    </div>
  );
}
