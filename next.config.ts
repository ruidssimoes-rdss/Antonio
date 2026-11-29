import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The Motion foundation became the Motion section's first page.
  async redirects() {
    return [{ source: "/foundations/motion", destination: "/motion/curves-and-timings", permanent: true }];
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

// A production build first runs António's rules check (scripts/check-rules.mjs)
// and stops with its list if any rule breaks.
export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) {
    execFileSync(process.execPath, ["scripts/check-rules.mjs"], { stdio: "inherit" });
  }
  return nextConfig;
}
