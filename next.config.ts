import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages (free hosting, no server).
  // NOTE (Next 16): cacheComponents / partialPrefetching are NOT supported
  // with `output: 'export'` — they must stay off (see dist/docs static-exports).
  output: "export",
  trailingSlash: true,
  images: {
    // Default image optimization needs a server; static export serves
    // pre-compressed images as-is.
    unoptimized: true,
  },
  // Scaffold default: Tailwind v4 CSS goes through its Turbopack loader.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
