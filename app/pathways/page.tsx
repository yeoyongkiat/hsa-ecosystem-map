import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { CategoryCard } from "@/components/category-card";

export const metadata: Metadata = {
  title: "Pathways",
  description:
    "Eight health-product categories and the regulatory pathway each follows in Singapore.",
};

export default function PathwaysPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500">
        <Link href="/" className="focus-ring rounded hover:text-hsa-700">
          Home
        </Link>
        <span className="px-2 text-slate-300">/</span>
        <span className="font-medium text-slate-700">Pathways</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-hsa-900 sm:text-4xl">
          Health-product pathways
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          HSA regulates eight product categories, which fall into three distinct
          pathway types plus tobacco&rsquo;s licensing regime. Select a category
          to open its ecosystem map.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
