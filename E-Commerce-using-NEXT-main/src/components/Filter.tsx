"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  function handlerFilter(filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("price", filter);
    router.replace(`${pathname}?${params.toString()}`);
  }
  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 shadow-sm shadow-black/30">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
        Filter by price
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="cursor-pointer rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition"
          onClick={() => handlerFilter("all")}
        >
          All
        </button>
        <button
          className="cursor-pointer rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition"
          onClick={() => handlerFilter("expensive")}
        >
          Expensive
        </button>
        <button
          className="cursor-pointer rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition"
          onClick={() => handlerFilter("medium")}
        >
          Medium
        </button>
        <button
          className="cursor-pointer rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition"
          onClick={() => handlerFilter("cheap")}
        >
          Cheap
        </button>
      </div>
    </div>
  );
}
// "use client";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import React from "react";

// export default function Filter() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const pathname = usePathname();

//   function handlerFilter(filter: string) {
//     const params = new URLSearchParams(searchParams);
//     params.set("price", filter);
//     router.replace(`${pathname}?${params.toString()}`);
//   }
//   return (
//     <div className="flex justify-evenly underline text-2xl text-blue-600 border-1 border-blue-500 rounded-[20] p-3 my-3">
//       <button className="cursor-pointer" onClick={() => handlerFilter("all")}>All</button>
//       <button className="cursor-pointer" onClick={() => handlerFilter("expensive")}>Expensive</button>
//       <button className="cursor-pointer" onClick={() => handlerFilter("medium")}>Medium</button>
//       <button className="cursor-pointer" onClick={() => handlerFilter("cheap")}>Cheap</button>
//     </div>
//   );
// }
