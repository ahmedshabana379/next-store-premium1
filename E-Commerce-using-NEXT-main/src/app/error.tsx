"use client";
import React from "react";

interface Props {
  error: Error;
}

export default function error({ error }: Props) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-red-900/60 bg-red-950/40 px-6 py-10 text-center text-sm text-red-100 shadow-lg shadow-red-900/30">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-500/60 bg-red-900/60 text-red-200">
        !
      </div>
      <h1 className="mb-2 text-base font-semibold text-red-100">
        Something went wrong
      </h1>
      <p className="mb-3 max-w-md text-xs text-red-200/80">
        {error.message}
      </p>
      <p className="text-[11px] text-red-200/60">
        Please try again in a moment.
      </p>
    </div>
  );
}
