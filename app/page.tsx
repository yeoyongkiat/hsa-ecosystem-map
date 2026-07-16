import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-hsa-100 bg-hsa-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-hsa-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Partnerships &amp; Ecosystem Development
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-hsa-900 sm:text-6xl">
            HSA Ecosystem Map
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            An interactive view of how health products travel from discovery to
            patients in Singapore — the regulatory pathway, the milestones along
            the way, and the ecosystem of partners at each stage.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/pathways"
              className="focus-ring group inline-flex items-center gap-2 rounded-lg bg-hsa-600 px-6 py-3.5 text-base font-semibold text-white shadow-card transition-all hover:bg-hsa-700 hover:shadow-card-hover"
            >
              Explore the pathways
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-slate-500">
            Jointly developed by the{" "}
            <span className="font-medium text-slate-600">
              Partnerships &amp; Ecosystem Development (PED)
            </span>{" "}
            and{" "}
            <span className="font-medium text-slate-600">
              AI Enablement Office (AEO)
            </span>{" "}
            at the Health Sciences Authority.
          </p>
        </div>
      </section>
    </div>
  );
}
