import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The Motion foundation became the Motion section's first page; Marks and
  // Elevation became Selection and Surfaces. 3.0.0
  // folded or moved five Library pages; their old addresses (and .md) follow.
  async redirects() {
    const moved: [string, string][] = [
      ["/library/range-slider", "/library/slider"],
      ["/library/separator-with-label", "/library/separator"],
      ["/library/popup", "/library/inline-select"],
      ["/library/slide-to-confirm", "/motion/slide-to-confirm"],
      ["/library/questionnaire", "/blocks/questionnaire"],
      ["/library/site-column", "/blocks/editorial-page"],
    ];
    // The Changelog left the site: its old addresses open CHANGELOG.md in the repo.
    const changelog = "https://github.com/ruidssimoes-rdss/antonio/blob/main/CHANGELOG.md";
    return [
      { source: "/changelog", destination: changelog, permanent: false },
      { source: "/changelog.md", destination: changelog, permanent: false },
      { source: "/foundations/motion", destination: "/motion/curves-and-timings", permanent: true },
      { source: "/foundations/type", destination: "/foundations/text", permanent: true },
      { source: "/foundations/type.md", destination: "/foundations/text.md", permanent: true },
      { source: "/foundations/marks", destination: "/foundations/selection", permanent: true },
      { source: "/foundations/marks.md", destination: "/foundations/selection.md", permanent: true },
      { source: "/foundations/elevation", destination: "/foundations/surfaces", permanent: true },
      { source: "/foundations/elevation.md", destination: "/foundations/surfaces.md", permanent: true },
      ...[
        ["day-and-night", "theme-switch"],
        ["tooltip-drop-in", "tooltip"],
        ["ticks-ripple", "scroll-wave"],
        ["sidebar-give-back", "sidebar-reflow"],
      ].flatMap(([from, to]) => [
        { source: `/motion/${from}`, destination: `/motion/${to}`, permanent: true },
        { source: `/motion/${from}.md`, destination: `/motion/${to}.md`, permanent: true },
      ]),
      ...moved.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}.md`, destination: `${destination}.md`, permanent: true },
      ]),
    ];
  },
  // Every page as Markdown for agents, at its own address plus .md (src/app/md).
  async rewrites() {
    return [{ source: "/:section(library|foundations|motion|blocks|patterns)/:slug.md", destination: "/md/:section/:slug" }];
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
