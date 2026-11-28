import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The Motion foundation became the Motion section's first page.
  async redirects() {
    return [{ source: "/foundations/motion", destination: "/motion/curves-and-timings", permanent: true }];
  },
  // Every page as Markdown for agents, at its own address plus .md (src/app/md).
  async rewrites() {
    return [{ source: "/:section(library|foundations|motion)/:slug.md", destination: "/md/:section/:slug" }];
  },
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
