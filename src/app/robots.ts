import type { MetadataRoute } from "next"

import { siteUrl } from "@/app/get-started/install"

// /robots.txt: every page may be read; the sitemap lists them.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
