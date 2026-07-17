import Image from "next/image";
import Link from "next/link";
// Static import so the asset URL is resolved with the correct basePath
// (needed for the GitHub Pages subpath deployment).
import hsaLogo from "@/public/hsa-logo.png";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <div className="brand-rule h-1 w-full" />
      <div className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="focus-ring flex items-center gap-3 rounded-md py-1"
            aria-label="HSA Ecosystem Map — home"
          >
            <Image
              src={hsaLogo}
              alt="Health Sciences Authority"
              priority
              className="h-8 w-auto"
            />
            <span className="hidden h-6 w-px bg-slate-200 sm:block" />
            <span className="hidden text-sm font-semibold tracking-tight text-hsa-800 sm:block">
              Ecosystem Map
            </span>
          </Link>

          <nav className="flex items-center gap-1 text-sm font-medium text-slate-600">
            <Link
              href="/pathways"
              className="focus-ring rounded-md px-3 py-2 transition-colors hover:bg-slate-100 hover:text-hsa-700"
            >
              Pathways
            </Link>
            <a
              href="https://www.hsa.gov.sg/"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-md px-3 py-2 transition-colors hover:bg-slate-100 hover:text-hsa-700"
            >
              hsa.gov.sg
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
