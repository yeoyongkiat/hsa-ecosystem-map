import Link from "next/link";
import type { Category } from "@/lib/categories";

function CardInner({ category }: { category: Category }) {
  const { name, descriptor, tagline, available } = category;
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
            available
              ? "bg-hsa-50 text-hsa-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {category.family}
        </span>
        {available ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-semibold text-gold-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Live
          </span>
        ) : (
          <span className="rounded-full px-2.5 py-1 text-[11px] font-medium text-slate-400">
            Coming soon
          </span>
        )}
      </div>

      <h3
        className={`mt-4 text-lg font-semibold leading-snug ${
          available ? "text-hsa-900" : "text-slate-700"
        }`}
      >
        {name}
      </h3>
      <p className="mt-1.5 text-sm leading-snug text-slate-500">{descriptor}</p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <p className="text-xs font-medium text-slate-500">{tagline}</p>
        {available && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-hsa-600 transition-transform group-hover:translate-x-0.5">
            View
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </div>
    </>
  );
}

export function CategoryCard({ category }: { category: Category }) {
  const base =
    "relative flex h-full flex-col rounded-card border bg-white p-5 transition-all";

  if (category.available) {
    return (
      <Link
        href={`/pathways/${category.slug}`}
        className={`focus-ring group border-slate-200 shadow-card hover:-translate-y-0.5 hover:border-hsa-200 hover:shadow-card-hover ${base}`}
      >
        <span className="absolute inset-x-0 top-0 h-1 rounded-t-card bg-gold-400" />
        <CardInner category={category} />
      </Link>
    );
  }

  return (
    <div
      className={`border-slate-200/70 bg-slate-50/50 ${base}`}
      aria-disabled
    >
      <CardInner category={category} />
    </div>
  );
}
