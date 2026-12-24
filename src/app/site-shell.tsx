"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import { Frame, type Totals } from "@/app/system/frame"
import type { Place, Thing } from "@/app/system/places"
import type { CatalogueRow } from "@/catalogue"

// Every page stands in the one frame, but the landing, the bare previews and
// the Canvas, which fill the window.
const bare = (pathname: string) => /^\/(library|blocks|patterns)\/[^/]+\/(preview|phone)$/.test(pathname) || pathname === "/" || pathname === "/canvas" || pathname === "/canvas/frame"

function SiteFrame({ heads, places, overviews, search, totals, children }: { heads: Thing[]; places: Place[]; overviews: Thing[]; search: CatalogueRow[]; totals: Totals; children: ReactNode }) {
  const pathname = usePathname()
  if (bare(pathname)) return children
  return (
    <Frame heads={heads} places={places} overviews={overviews} rows={search} totals={totals}>
      {children}
    </Frame>
  )
}

export { SiteFrame }
