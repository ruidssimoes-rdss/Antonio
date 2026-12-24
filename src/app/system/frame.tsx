"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { ChevronRightIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import type { CatalogueRow } from "@/catalogue"

import { SearchContext } from "./context"
import { focus, iconButton } from "./example"
import type { Place, Thing } from "./places"
import { SearchPanel, useSearchKey } from "./search"
import { Tip } from "./tip"

// The frame of every page: the list of everything down the left, a bar along
// the top with where you are, and the page beside them.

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

// A row of the list: its name alone, level with the brand over it. It lights
// under the pointer and on the page it opens.
const row = cn(
  "flex min-h-11 w-full items-center justify-between gap-3 rounded-md text-left site-md text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:font-strong aria-[current]:text-foreground lg:min-h-7 lg:site-sm",
  focus
)

// Where a row starts: under the name of the row it belongs to.
const inset = ["", "pl-4", "pl-8"]

type Go = { pathname: string; onGo?: () => void }

function Item({ href, name, count, pathname, onGo, level = 0 }: { href: string; name: string; count?: number; level?: 0 | 1 | 2 } & Go) {
  return (
    <Link href={href} onClick={onGo} aria-current={pathname === href ? "page" : undefined} className={cn(row, inset[level])}>
      <span className="truncate">{name}</span>
      {count !== undefined && <span className="font-mono text-xs/5 font-normal text-muted-foreground">{count}</span>}
    </Link>
  )
}

const holds = (row: Row, pathname: string) => row.href === pathname || !!row.things?.some(({ href }) => href === pathname)
const inside = (group: Group, pathname: string) => group.href === pathname || group.rows.some((each) => holds(each, pathname))

// A row, and under it what it holds while the page is somewhere in it.
function Branch({ href, name, count, open, level = 0, children, ...go }: { href: string; name: string; count?: number; open: boolean; level?: 0 | 1; children: ReactNode } & Go) {
  return (
    <li>
      <Item href={href} name={name} count={count} level={level} {...go} />
      {open && <ul>{children}</ul>}
    </li>
  )
}

function Rows({ group: { href, name, rows, count }, pathname, onGo }: { group: Group } & Go) {
  const go = { pathname, onGo }
  return (
    <Branch href={href} name={name} count={count} open={inside({ href, name, rows }, pathname)} {...go}>
      {rows.map((each) =>
        each.things ? (
          <Branch key={each.href} href={each.href} name={each.name} level={1} open={holds(each, pathname)} {...go}>
            {each.things.map((thing) => (
              <li key={thing.href}>
                <Item href={thing.href} name={thing.name} level={2} {...go} />
              </li>
            ))}
          </Branch>
        ) : (
          <li key={each.href}>
            <Item href={each.href} name={each.name} level={1} {...go} />
          </li>
        )
      )}
    </Branch>
  )
}

const numbers = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]

// What António is, over the list.
function Intro({ packs }: { packs: number }) {
  return (
    <div className="flex flex-col gap-3.5 pt-14 pb-9 site-sm leading-5.25 max-lg:hidden">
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

function Lists({ heads, groups, pathname, onGo, className, children }: { heads: Thing[]; groups: Group[]; className?: string; children?: ReactNode } & Go) {
  const box = useRef<HTMLElement>(null)
  // The page on screen is in view in the list.
  useEffect(() => {
    const list = box.current
    const current = list?.querySelector<HTMLElement>("[aria-current=page]")
    if (!list || !current) return
    const top = current.offsetTop
    if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 80) list.scrollTop = top - list.clientHeight / 2
  }, [pathname])
  const go = { pathname, onGo }
  // Patterns and Packs stand apart, after the pieces and the screens.
  const first = groups.findIndex(({ count, href }) => count === undefined && href !== "/foundations")
  return (
    <nav ref={box} aria-label="António" className={cn("relative min-h-0 flex-1 site-side", className)}>
      {children}
      <ul>
        {heads.map((thing) => (
          <li key={thing.href}>
            <Item href={thing.href} name={thing.name} {...go} />
          </li>
        ))}
        {groups.slice(0, first).map((group) => (
          <Rows key={group.href} group={group} {...go} />
        ))}
      </ul>
      <ul className="mt-5">
        {groups.slice(first).map((group) => (
          <Rows key={group.href} group={group} {...go} />
        ))}
      </ul>
    </nav>
  )
}

function Brand({ onGo }: { onGo?: () => void }) {
  return (
    <Link href="/catalogue" onClick={onGo} className={cn("flex h-6 items-center gap-2 rounded-md site-md font-strong pointer-coarse:h-11", focus)}>
      <AntonioMark tile size={22} />
      António
    </Link>
  )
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
  const [menu, setMenu] = useState(false)
  useSearchKey(setSearching)
  const groups = groupsOf(places)
  const trail = trailOf(heads, groups, pathname)
  // Reached from the Catalogue and Search, and not in the list.
  const listed = { heads: heads.filter(({ href }) => href !== "/tinker"), groups: groups.filter(({ href }) => href !== "/catalogue/combinations") }
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-(--size-site-side) flex-col border-r border-border bg-background pt-4.5 lg:flex">
        <div className="flex h-7 shrink-0 items-center justify-between pr-(--size-site-side-end) pl-(--size-site-side-start)">
          <Brand />
          <Tip label="Search">
            <button type="button" aria-label="Search" data-search-trigger="" className={iconButton} onClick={() => setSearching(true)}>
              <SearchIcon />
            </button>
          </Tip>
        </div>
        {/* Tinker puts its own list here: what can be clicked onto its page. */}
        {pathname === "/tinker" ? <div id="site-list" className="mt-2 flex min-h-0 flex-1 flex-col" /> : (
          <>
            <Lists {...listed} pathname={pathname} className="pr-(--size-site-side-end) pb-6 pl-(--size-site-side-start)">
              <Intro packs={totals.packs} />
            </Lists>
            <p className="shrink-0 pr-(--size-site-side-end) pb-8 pl-(--size-site-side-start) site-xs text-muted-foreground">
              {totals.pieces} pieces, {totals.packs} packs
              <br />
              Version {totals.version}
              <br />
              MIT licence
            </p>
          </>
        )}
      </aside>
      <header data-site-header="" className="fixed inset-x-0 top-0 z-30 flex h-16.25 items-center justify-between border-b border-border bg-background pr-3 pl-4 lg:left-(--size-site-side) lg:h-14.25 lg:px-5">
        <div className="lg:hidden">
          <Brand />
        </div>
        <nav aria-label="Where you are" className="min-w-0 max-lg:hidden">
          <ol className="flex items-center gap-1">
            {trail.map(({ href, name }, index) => (
              <li key={href} className="flex items-center gap-1">
                {index > 0 && <ChevronRightIcon className="size-4 text-quiet-foreground" />}
                  <Link
                    href={href}
                    aria-current={href === pathname ? "page" : undefined}
                    className={cn("rounded-md p-1 site-sm font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:text-foreground", focus)}
                  >
                    <span className="px-1">{name}</span>
                  </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex items-center gap-0.5 max-lg:hidden">
          {/* A page puts its own tools here (tools.tsx). */}
          <div id="site-tools" className="flex items-center gap-0.5" />
          <ThemeToggle className="text-muted-foreground [&_svg]:size-4" />
        </div>
        <Sheet open={menu} onOpenChange={setMenu}>
          <SheetTrigger className={cn("inline-flex size-11 items-center justify-center rounded-md text-muted-foreground lg:hidden [&_svg]:size-6", focus)} aria-label="Menu">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="left" showCloseButton={false} className="w-full gap-0 bg-background p-0 lg:hidden">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="flex h-16 shrink-0 items-center justify-between pr-3 pl-4">
              <Brand onGo={() => setMenu(false)} />
              <div className="flex items-center">
                <ThemeToggle className="size-11 text-muted-foreground [&_svg]:size-5" />
                <button type="button" aria-label="Close" className={cn("inline-flex size-11 items-center justify-center rounded-md text-muted-foreground [&_svg]:size-6", focus)} onClick={() => setMenu(false)}>
                  <CloseIcon />
                </button>
              </div>
            </div>
            <div className="px-4 pt-5 pb-6">
              <button
                type="button"
                data-search-trigger=""
                className={cn("flex h-11 w-full items-center gap-2 rounded-lg bg-background px-3 text-left site-md text-muted-foreground shadow-xs inset-ring inset-ring-control-edge", focus)}
                onClick={() => {
                  setMenu(false)
                  setSearching(true)
                }}
              >
                <SearchIcon className="size-5 text-quiet-foreground" />
                Search
              </button>
            </div>
            <Lists {...listed} pathname={pathname} onGo={() => setMenu(false)} className="px-4 pb-12" />
          </SheetContent>
        </Sheet>
      </header>
      {searching && <SearchPanel places={places} heads={heads} overviews={overviews} rows={rows} onClose={() => setSearching(false)} />}
      <main className="w-full min-w-0 pt-15 lg:pl-(--size-site-side)">
        <SearchContext value={() => setSearching(true)}>
          <PageTransition key={pathname}>
            <div data-page-content="" className={pathname === "/tinker" ? undefined : "px-4 py-16 lg:px-8 2xl:py-20"}>
              {children}
            </div>
          </PageTransition>
        </SearchContext>
      </main>
    </div>
  )
}

export { Frame, row }
export type { Totals }
