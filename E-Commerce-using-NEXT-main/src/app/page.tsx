export const metadata = {
  title: "Home"
}

export default function Home() {


  return (
    <section className="flex flex-col items-center justify-center gap-6 py-16">
      <div className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
        Your next favorite store
      </div>

      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-black">
          Welcome to the best{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
            E‑Commerce
          </span>{" "}
          ever
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400">
          Browse products, explore categories, and manage your cart in a clean, modern interface
          powered by Next.js and Tailwind CSS.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <a
          href="/products"
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 transition"
        >
          Start shopping
        </a>
        <a
          href="/categories"
          className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-2.5 text-sm font-medium text-black hover:border-emerald-500 hover:text-emerald-300 transition"
        >
          Explore categories
        </a>
      </div>
    </section>
  )
}
