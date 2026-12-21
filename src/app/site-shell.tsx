"use client"

import { usePathname } from "next/navigation"
import { useContext, useMemo, useState, type ReactNode } from "react"

import { Bars, sectionOf } from "@/app/system/bars"
import { SystemContext } from "@/app/system/context"
import { IndexColumns } from "@/app/system/index-columns"
import { PatternTiles } from "@/app/system/pattern-tiles"
import type { Place } from "@/app/system/places"
import type { CatalogueRow } from "@/catalogue"

// António's frame: four bars, and under them eight columns, two to a bar.
// The wall and the documents scroll with the window. Every other page fills
// it: the section's index in the first two columns, the page in the other
// six, each scrolling on its own.

// Opens Search, from anywhere in a page (the not found page's button).
function useSiteSearch() {
  return useContext(SystemContext)?.openSearch ?? null
}

const bare = (pathname: string) => /^\/(library|blocks|patterns)\/[^/]+\/(preview|phone)$/.test(pathname) || pathname === "/canvas" || pathname === "/canvas/frame"

function SiteFrame({ places, search, children }: { places: Place[]; search: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const [searching, setSearching] = useState(false)
  const [panel, setPanel] = useState("code")
  const system = useMemo(() => ({ openSearch: () => setSearching(true), panel, setPanel }), [panel])

  if (bare(pathname)) return children

  const section = sectionOf(pathname)
  const known = places.some(({ things }) => things.some(({ href }) => href === pathname))
  const wall = pathname === "/" || pathname.startsWith("/packs/")
  const framed = known && !wall && section !== "docs"
  return (
    <SystemContext.Provider value={system}>
      <Bars places={places} rows={search} searching={searching} onSearch={setSearching} />
      {wall ? (
        children
      ) : framed ? (
        <div className="flex flex-col gap-2.5 px-2.5 pb-2.5 wide:grid wide:h-(--size-site-page) wide:grid-cols-8">
          {section === "patterns" ? <PatternTiles pathname={pathname} /> : <IndexColumns places={places.filter((place) => place.section === section)} pathname={pathname} wall={section === "catalogue"} />}
          <main className="flex min-w-0 flex-col gap-2.5 wide:col-span-6 wide:grid wide:min-h-0 wide:grid-cols-6">{children}</main>
        </div>
      ) : (
        <main className="mx-auto flex w-full max-w-204 flex-1 flex-col px-6 pt-20 pb-40 max-md:px-4 max-md:pt-10">{children}</main>
      )}
    </SystemContext.Provider>
  )
}

export { SiteFrame, useSiteSearch }
