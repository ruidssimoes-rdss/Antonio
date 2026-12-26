"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { AppShell, appShellListRow, type AppShellNavItem } from "@/components/ui/app-shell"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import type { CatalogueRow } from "@/catalogue"

import { SearchContext } from "./context"
import { focus } from "./example"
import type { Place, Thing } from "./places"
import { SearchPanel, useSearchKey } from "./search"

// The frame of every page: App Shell's list look, with António's own list,
// where the page is and its tools in it. The page scrolls the window.

type Row = { href: string; name: string; things?: Thing[] }
// count: how many pieces or screens a group of the Catalogue holds.
type Group = { href: string; name: string; rows: Row[]; count?: number }
type Totals = { pieces: number; packs: number; version: string }

function groupsOf(places: Place[]): Group[] {
  return [
    { href: "/foundations", name: "Foundations", rows: places.filter(({ section }) => section === "foundations") },
    ...places.filter(({ section }) => section === "catalogue").map(({ href, name, things }) => ({ href, name, rows: things, count: things.length })),
    ...places.filter(({ name }) => name === "Patterns" || name === "Packs").map(({ href, name, things }) => ({ href, name, rows: things })),
  ]
}

// A row of the list, for Tinker's own rows: App Shell's, at both its sizes.
const row = cn(appShellListRow, "min-h-11 site-md lg:min-h-7 lg:site-sm")

const numbers = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]

// What António is, over the list.
function Intro({ packs }: { packs: number }) {
  return (
    <div className="flex flex-col gap-3.5 pt-14 pb-9 site-sm leading-5.25">
      <p>A component library with every piece, its code, the foundations and the motion.</p>
      <p className="text-muted-foreground">
        Day and Night.
        <br />
        Base plus {numbers[packs - 1] ?? packs - 1} packs.
        <br />
        Works with agents.
      </p>
      <p className="font-strong">
        <Link href="/get-started" className={cn("-my-0.5 inline-block rounded-sm py-0.5", focus)}>
          Get started with one command.
        </Link>
      </p>
    </div>
  )
}

// The list, as App Shell takes it. Patterns and Packs stand apart, after the
// pieces and the screens.
function navOf(heads: Thing[], groups: Group[], pathname: string): AppShellNavItem[] {
  const item = ({ href, name }: { href: string; name: string }): AppShellNavItem => ({ label: name, href, active: href === pathname })
  const first = groups.findIndex(({ count, href }) => count === undefined && href !== "/foundations")
  return [
    ...heads.map((thing) => ({ ...item(thing), group: "Catalogue" })),
    ...groups.map((group, index) => ({
      ...item(group),
      group: index < first ? "Catalogue" : "Patterns and packs",
      count: group.count === undefined ? undefined : String(group.count),
      items: group.rows.map((each) => ({ ...item(each), items: each.things?.map(item) })),
    })),
  ]
}

// Where the page is: its group, what it sits in there, and its own name, each
// of them a way to its page.
function trailOf(heads: Thing[], groups: Group[], pathname: string): { href: string; name: string }[] {
  const [catalogue] = heads
  const head = heads.find(({ href }) => href === pathname)
  if (head) return [head]
  for (const group of groups) {
    const start = [...(group.href.startsWith("/catalogue/") ? [catalogue] : []), { href: group.href, name: group.name }]
    if (group.href === pathname) return start
    for (const each of group.rows) {
      if (each.href === pathname) return [...start, each]
      const page = each.things?.find(({ href }) => href === pathname)
      if (page) return [...start, each, page]
    }
  }
  return [catalogue]
}

function Frame({ heads, places, overviews, rows, totals, children }: { heads: Thing[]; places: Place[]; overviews: Thing[]; rows: CatalogueRow[]; totals: Totals; children: ReactNode }) {
  const pathname = usePathname()
  const [searching, setSearching] = useState(false)
  useSearchKey(setSearching)
  const groups = groupsOf(places)
  const tinker = pathname === "/tinker"
  // Tinker and Combinations are reached from the Catalogue and Search, and
  // are not in the list.
  const nav = navOf(heads.filter(({ href }) => href !== "/tinker"), groups.filter(({ href }) => href !== "/catalogue/combinations"), pathname)
  return (
    <>
      <AppShell
        id="antonio"
        look="list"
        scroll="page"
        contentAlign="fill"
        foldable={false}
        brand={{ name: "António", logo: <AntonioMark tile size={22} />, square: true, href: "/catalogue" }}
        nav={nav}
        navLabel="António"
        list={{
          width: "wide",
          heading: false,
          top: <Intro packs={totals.packs} />,
          foot: (
            <p className="site-xs text-muted-foreground">
              {totals.pieces} pieces, {totals.packs} packs
              <br />
              Version {totals.version}
              <br />
              MIT licence
            </p>
          ),
          // Tinker puts its own list here: what can be clicked onto its page.
          content: tinker ? <div id="site-list" className="mt-2 flex min-h-0 flex-1 flex-col" /> : undefined,
        }}
        trail={trailOf(heads, groups, pathname).map(({ href, name }) => ({ label: name, href }))}
        // A page puts its own tools here (tools.tsx).
        stripActions={<div id="site-tools" className="flex items-center gap-0.5" />}
        stripEnd={<ThemeToggle className="text-muted-foreground [&_svg]:size-4" />}
        phoneLayout={{ title: false }}
        labels={{ breadcrumb: "Where you are" }}
        linkComponent={Link}
        onSearch={() => setSearching(true)}
      >
        <SearchContext value={() => setSearching(true)}>
          <PageTransition key={pathname}>
            {/* The first of the page is 67 under the bar, 59 on a phone. */}
            <div data-page-content="" className={tinker ? "max-lg:-mt-1.25 lg:pt-0.75" : "px-4 pt-14.75 pb-16 lg:px-8 lg:pt-16.75 2xl:pt-20.75 2xl:pb-20"}>
              {children}
            </div>
          </PageTransition>
        </SearchContext>
      </AppShell>
      {searching && <SearchPanel places={places} heads={heads} overviews={overviews} rows={rows} onClose={() => setSearching(false)} />}
    </>
  )
}

export { Frame, row }
export type { Totals }
