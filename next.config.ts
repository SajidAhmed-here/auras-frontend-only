import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML, CSS, JS and images to out/,
// which Vercel, GitHub Pages, Netlify or any static host can serve.
//
// NEXT_PUBLIC_BASE_PATH is only needed for a GitHub Pages project site served
// under https://<user>.github.io/<repository>/ (the included workflow sets it).
// Leave it empty for Vercel or a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  // /services/websites -> /services/websites/index.html, which every static host serves.
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Images are served as-is; static hosts have no image optimiser.
    unoptimized: true,
  },
};

export default nextConfig;
