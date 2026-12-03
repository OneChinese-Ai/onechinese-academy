import type { NextConfig } from "next";

/**
 * The site is exported as static files (out/) and hosted on GitHub Pages.
 * Static export has no server, so cacheComponents, partialPrefetching,
 * proxy and image optimization are not available.
 */
// On GitHub Pages without a custom domain the site lives at /<repo-name>/.
// The deploy workflow sets PAGES_BASE_PATH ("" once onechinese.app is connected).
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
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
