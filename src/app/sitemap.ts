import type { MetadataRoute } from "next"

import { siteUrl } from "@/app/get-started/install"
import routes from "@/routes.json"
import { packs } from "@/catalogue"

// /sitemap.xml: the Catalogue, the overviews, Get started and its install
// page, the packs, Credits and every page of every section, from src/routes.json (written
// before every build by scripts/routes.mjs from the sections' own lists).
export default function sitemap(): MetadataRoute.Sitemap {
  const { parts, ...sections } = routes
  const paths = [
    "",
    ...["docs", "foundations", "motion", "patterns", "packs"].map((overview) => `/${overview}`),
    "/get-started",
    "/get-started/install",
    ...packs.filter(({ slug }) => slug !== "base").map(({ slug }) => `/packs/${slug}`),
    ...Object.entries(sections).flatMap(([section, slugs]) => slugs.map((slug) => `/${section}/${slug}`)),
    ...parts.map((part) => `/foundations/${part}`),
    "/credits",
  ]
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
