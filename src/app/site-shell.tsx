"use client"

import { usePathname } from "next/navigation"
import { useContext, useMemo, useState, type ReactNode } from "react"

import { Bars, sectionOf } from "@/app/system/bars"
import { SystemContext } from "@/app/system/context"
import { DocsIndex, IndexColumns } from "@/app/system/index-columns"
import { PatternTiles } from "@/app/system/pattern-tiles"
import { Frame } from "@/app/system/frame"
import type { Place } from "@/app/system/places"
import type { CatalogueRow } from "@/catalogue"

// António's frame: four bars, and under them eight columns, two to a bar.
// The wall and the documents scroll with the window. Every other page fills
// it: the section's index in the first two columns, the page's head and what is under it in the other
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
  const [group, setGroup] = useState("")
  const system = useMemo(() => ({ openSearch: () => setSearching(true), panel, setPanel, group, setGroup }), [panel, group])

  if (bare(pathname)) return children

  const section = sectionOf(pathname)
  const known = places.some(({ things }) => things.some(({ href }) => href === pathname))
  const wall = pathname === "/" || pathname.startsWith("/packs/")
  const docs = known && section === "docs"
  const framed = known && !wall && !docs
  if (pathname === "/" || (known && pathname.startsWith("/library/")))
    return (
      <SystemContext.Provider value={system}>
        <Frame places={places} rows={search}>
          {children}
        </Frame>
      </SystemContext.Provider>
    )
  return (
    <SystemContext.Provider value={system}>
      <Bars places={places} rows={search} searching={searching} onSearch={setSearching} />
      {wall ? (
        children
      ) : framed ? (
        <div className="flex flex-1 flex-col gap-2 px-4 pb-10 wide:grid wide:h-(--size-site-page) wide:flex-none wide:grid-cols-8 wide:gap-2.5 wide:px-2.5 wide:pb-2.5">
          {section === "patterns" ? <PatternTiles pathname={pathname} /> : <IndexColumns places={places.filter((place) => place.section === section)} pathname={pathname} wall={section === "catalogue"} />}
          <main className="flex min-w-0 flex-col gap-2.5 wide:col-span-6 wide:grid wide:min-h-0 wide:grid-cols-6 wide:grid-rows-[auto_minmax(0,1fr)]">{children}</main>
        </div>
      ) : docs ? (
        <div className="flex flex-1 flex-col gap-2 px-4 pb-24 wide:grid wide:flex-none wide:grid-cols-8 wide:gap-2.5 wide:px-2.5">
          <DocsIndex places={places} pathname={pathname} />
          <main className="w-full max-w-192 min-w-0 pt-4 wide:col-span-6 wide:pt-2">{children}</main>
        </div>
      ) : (
        <main className="mx-auto flex w-full max-w-204 flex-1 flex-col px-4 pt-8 pb-24 md:px-6 md:pt-16 md:pb-40">{children}</main>
      )}
    </SystemContext.Provider>
  )
}

export { SiteFrame, useSiteSearch }
