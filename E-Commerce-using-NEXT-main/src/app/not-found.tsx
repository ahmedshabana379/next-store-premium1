import React from "react";

export default function notFound() {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/60 px-6 py-10 text-center shadow-lg shadow-black/40">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        404 • Not Found
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-black">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        The page you are looking for might have been removed, had its name changed,
        or is temporarily unavailable.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-slate-950 shadow-sm shadow-emerald-500/40 hover:bg-emerald-400 transition"
      >
        Back to home
      </a>
    </div>
  );
}
