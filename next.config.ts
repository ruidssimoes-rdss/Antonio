import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Every build compiles from nothing. The cache kept between builds can
  // bring back the stylesheet of an older theme (scripts/check-built.mjs).
  experimental: { turbopackFileSystemCacheForBuild: false },
  // Old addresses come from the catalogue (src/catalogue/catalogue.json):
  // each item's aliases send to it; an archived item's page sends to the
  // item that replaced it, an internal one's to where it lives now. The .md
  // copies follow. The pieces and the ready screens have no page of
  // their own: both open the Catalogue.
  async redirects() {
    const catalogue = JSON.parse(readFileSync(join(import.meta.dirname, "src/catalogue/catalogue.json"), "utf8")) as {
      items: { kind: string; path: string; status: string; aliases: string[]; supersededBy?: string; redirectTo?: string }[];
    };
    const section: Record<string, string> = { piece: "library", block: "blocks", pattern: "patterns", foundation: "foundations", motion: "motion" };
    const pairs: [string, string][] = [];
    for (const item of catalogue.items) {
      if (item.kind === "rule") continue;
      const live = item.status === "stable" || item.status === "experimental";
      const to = live ? item.path : item.redirectTo ?? `/${section[item.kind]}/${item.supersededBy}`;
      if (!live) pairs.push([item.path, to]);
      for (const alias of item.aliases) pairs.push([`/${alias}`, to]);
    }
    // The Changelog left the site: its old addresses open CHANGELOG.md in the repo.
    const changelog = "https://github.com/ruidssimoes-rdss/antonio/blob/main/CHANGELOG.md";
    return [
      // The install guide and the credits are parts of Get started. What
      // follows a # in the old address goes along.
      { source: "/get-started/install", destination: "/get-started", permanent: true },
      { source: "/get-started/install.md", destination: "/get-started.md", permanent: true },
      { source: "/credits", destination: "/get-started#licences", permanent: true },
      { source: "/changelog", destination: changelog, permanent: false },
      { source: "/changelog.md", destination: changelog, permanent: false },
      ...["/library", "/blocks"].map((source) => ({ source, destination: "/catalogue", permanent: false })),
      ...pairs.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}.md`, destination: `${destination}.md`, permanent: true },
      ]),
    ];
  },
  // Every page as Markdown for agents, at its own address plus .md (src/app/md).
  async rewrites() {
    return [{ source: "/:section(library|foundations|motion|blocks|patterns|combinations)/:slug.md", destination: "/md/:section/:slug" }];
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
