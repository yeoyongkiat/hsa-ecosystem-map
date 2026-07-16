export type PathwayFamily =
  | "Full clinical pipeline"
  | "Listing / notification"
  | "Self-certified, post-market only"
  | "Licensing & supply-chain control";

export interface Category {
  slug: string;
  name: string;
  /** Short-form regulatory descriptor, as on the category board. */
  descriptor: string;
  /** The pathway "type" this category belongs to. */
  family: PathwayFamily;
  /** One-line characterisation of the pathway weight. */
  tagline: string;
  /** Whether an ecosystem map has been built for this category yet. */
  available: boolean;
}

/**
 * The eight health-product categories (PDF p.3), grouped into the three
 * distinct pathway types plus tobacco's licensing regime.
 * Order mirrors the source board, TP first.
 */
export const CATEGORIES: Category[] = [
  {
    slug: "therapeutic-products",
    name: "Therapeutic Products",
    descriptor: "Full registration — NDA / GDA",
    family: "Full clinical pipeline",
    tagline: "Longest, most capital-intensive pathway",
    available: true,
  },
  {
    slug: "cell-tissue-gene-therapy",
    name: "Cell, Tissue & Gene Therapy Products",
    descriptor: "Class 1 notification / Class 2 full registration",
    family: "Full clinical pipeline",
    tagline: "Most complex — dedicated framework",
    available: false,
  },
  {
    slug: "medical-devices",
    name: "Medical Devices",
    descriptor: "Class A notification / Class B–D registration",
    family: "Full clinical pipeline",
    tagline: "Design-led, ISO-driven",
    available: false,
  },
  {
    slug: "chinese-proprietary-medicines",
    name: "Chinese Proprietary Medicines",
    descriptor: "Product listing + manufacturer / importer licence",
    family: "Listing / notification",
    tagline: "Product listing — no clinical trials",
    available: false,
  },
  {
    slug: "cosmetic-products",
    name: "Cosmetic Products",
    descriptor: "ASEAN Cosmetic Directive — notification",
    family: "Listing / notification",
    tagline: "Notification only — no clinical trials",
    available: false,
  },
  {
    slug: "traditional-medicines",
    name: "Traditional Medicines",
    descriptor: "Labelling compliance — no pre-market registration",
    family: "Self-certified, post-market only",
    tagline: "Lightest pathway — post-market only",
    available: false,
  },
  {
    slug: "health-supplements",
    name: "Health Supplements",
    descriptor: "Safety & quality standards — no pre-market registration",
    family: "Self-certified, post-market only",
    tagline: "No pre-market gate — self-certified",
    available: false,
  },
  {
    slug: "tobacco",
    name: "Tobacco Regulation",
    descriptor: "Retailer / importer licensing — no product registration",
    family: "Licensing & supply-chain control",
    tagline: "Licensing & supply-chain control only",
    available: false,
  },
];

export const FAMILIES: {
  name: PathwayFamily;
  blurb: string;
}[] = [
  {
    name: "Full clinical pipeline",
    blurb:
      "Clinical evidence, GMP manufacturing, HSA registration, ACE HTA and ALPS procurement.",
  },
  {
    name: "Listing / notification",
    blurb: "A product listing or notification — no clinical-trial data required.",
  },
  {
    name: "Self-certified, post-market only",
    blurb:
      "No pre-market filing with HSA; the company self-certifies and HSA enforces post-market.",
  },
  {
    name: "Licensing & supply-chain control",
    blurb:
      "Outside the product-development pipeline — a licensing and supply-chain regime.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
