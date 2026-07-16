import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { THERAPEUTICS_OVERVIEW } from "@/lib/therapeutics";
import { TherapeuticsMap } from "@/components/therapeutics-map";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Not found" };
  return {
    title: category.name,
    description: `${category.name} — ${category.descriptor}. ${category.tagline}.`,
  };
}

function Breadcrumb({ name }: { name: string }) {
  return (
    <nav className="text-sm text-slate-500">
      <Link href="/" className="focus-ring rounded hover:text-hsa-700">
        Home
      </Link>
      <span className="px-2 text-slate-300">/</span>
      <Link href="/pathways" className="focus-ring rounded hover:text-hsa-700">
        Pathways
      </Link>
      <span className="px-2 text-slate-300">/</span>
      <span className="font-medium text-slate-700">{name}</span>
    </nav>
  );
}

export default async function PathwayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  // Prototype: only Therapeutic Products has a full map.
  if (slug !== "therapeutic-products") {
    return (
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Breadcrumb name={category.name} />
        <div className="mt-10 flex flex-col items-start gap-4 rounded-card border border-slate-200 bg-slate-50 p-10">
          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
            Map coming soon
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-hsa-900">
            {category.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            {category.descriptor}. {category.tagline}. The ecosystem map for this
            category has not been built yet — this prototype covers{" "}
            <span className="font-semibold text-hsa-700">
              Therapeutic Products
            </span>
            .
          </p>
          <Link
            href="/pathways/therapeutic-products"
            className="focus-ring mt-2 inline-flex items-center gap-2 rounded-lg bg-hsa-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-hsa-700"
          >
            View the Therapeutic Products map
          </Link>
        </div>
      </div>
    );
  }

  const o = THERAPEUTICS_OVERVIEW;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <Breadcrumb name={category.name} />

      {/* Header */}
      <header className="mt-6">
        <span className="inline-block rounded-full bg-hsa-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-hsa-700">
          {category.family}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-hsa-900 sm:text-4xl">
          {o.title}
        </h1>
      </header>

      {/* Swim-lane map */}
      <div className="mt-8">
        <TherapeuticsMap />
      </div>
    </div>
  );
}
