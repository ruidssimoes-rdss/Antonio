import type { MetadataRoute } from "next"

import { siteUrl } from "@/app/get-started/install"
import routes from "@/routes.json"

// /sitemap.xml: the landing, Get started and its install page, Patterns, Changelog, Credits, the four section
// indexes and every page in them, from src/routes.json (written before
// every build by scripts/routes.mjs from the sections' own lists).
export default function sitemap(): MetadataRoute.Sitemap {
  const sections = Object.entries(routes) as [string, string[]][]
  const paths = [
    "",
    "/get-started",
    "/get-started/install",
    ...sections.flatMap(([section, slugs]) => [`/${section}`, ...slugs.map((slug) => `/${section}/${slug}`)]),
    "/patterns",
    "/changelog",
    "/credits",
  ]
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
