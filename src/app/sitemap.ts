import type { MetadataRoute } from "next"

import { siteUrl } from "@/app/get-started/install"
import routes from "@/routes.json"
import { packs } from "@/catalogue"

// /sitemap.xml: the landing, Get started and its install page, Credits, the
// Catalogue and the packs, the section indexes and every page in them, from src/routes.json (written before
// every build by scripts/routes.mjs from the sections' own lists).
export default function sitemap(): MetadataRoute.Sitemap {
  const sections = Object.entries(routes) as [string, string[]][]
  const paths = [
    "",
    "/get-started",
    "/get-started/install",
    // The Library and Blocks indexes are the Catalogue now; their pages stay.
    "/catalogue",
    "/packs",
    ...packs.filter(({ slug }) => slug !== "base").map(({ slug }) => `/packs/${slug}`),
    ...sections.flatMap(([section, slugs]) => [...(["library", "blocks"].includes(section) ? [] : [`/${section}`]), ...slugs.map((slug) => `/${section}/${slug}`)]),
    "/credits",
  ]
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
