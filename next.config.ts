import type { NextConfig } from "next";

// For GitHub Pages (a project site served from a subpath), the CI build sets
// PAGES_BASE_PATH="/hsa-ecosystem-map". Locally it is unset, so dev/preview run
// at the root and are unaffected.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Static HTML export — GitHub Pages serves plain files (no Node server).
  output: "export",
  // Pages has no image-optimization server; the logo uses next/image.
  images: { unoptimized: true },
  // Serve under /hsa-ecosystem-map on Pages; internal links & assets are
  // prefixed automatically.
  basePath,
  assetPrefix: basePath || undefined,
  // Cleaner static routing (each route becomes a folder with index.html).
  trailingSlash: true,
};

export default nextConfig;
