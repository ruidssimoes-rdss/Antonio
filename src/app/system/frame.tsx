"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { ChevronDownIcon, ChevronRightIcon, ChevronUpIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import type { CatalogueRow } from "@/catalogue"

import { SearchContext } from "./context"
import { focus, iconButton } from "./example"
import { navIcons } from "./nav-icons"
import type { Place, Thing } from "./places"
import { SearchPanel, useSearchKey } from "./search"
import { Tip } from "./tip"

// The frame of every page: the list of everything down the left, a bar along
// the top with where you are, and the page beside them.

type Row = { href: string; name: string; things?: Thing[] }
type Group = { href: string; name: string; rows: Row[] }

function groupsOf(places: Place[]): Group[] {
  return [
    { href: "/foundations", name: "Foundations", rows: places.filter(({ section }) => section === "foundations") },
    ...places.filter(({ section }) => section === "catalogue").map(({ href, name, things }) => ({ href, name, rows: things })),
    ...places.filter(({ name }) => name === "Patterns" || name === "Packs").map(({ href, name, things }) => ({ href, name, rows: things })),
  ]
}

const row = cn(
  "group/row flex w-full items-center gap-1.5 rounded-md px-2.5 py-2 text-left site-md font-strong text-muted-foreground transition-colors duration-quick ease-even hover:bg-muted hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground lg:px-2 lg:py-1.5 lg:site-sm",
  focus
)

// Where a row starts: under the name of the row it belongs to.
const inset = ["", "pl-8.5 lg:pl-7.5", "pl-14.5 lg:pl-13"]

// A row's icon takes the name's colour on hover and on the current page.
const rowIcon =
  "text-quiet-foreground transition-colors duration-quick ease-even group-hover/row:text-foreground group-aria-[current]/row:text-foreground"

function Item({ href, name, pathname, onGo, level = 0 }: { href: string; name: string; pathname: string; onGo?: () => void; level?: 0 | 1 | 2 }) {
  const Icon = navIcons[href]
  return (
    <li>
      <Link href={href} onClick={onGo} aria-current={pathname === href ? "page" : undefined} className={cn(row, inset[level])}>
        {Icon && <Icon className={cn("size-4 shrink-0", rowIcon)} />}
        <span className="truncate">{name}</span>
      </Link>
    </li>
  )
}

// Open or folded. It opens by itself when the page moves into it, from Search
// or the next page.
function useFold(here: boolean, start: boolean) {
  const [open, setOpen] = useState(start)
  const [was, setWas] = useState(here)
  if (was !== here) {
    setWas(here)
    if (here) setOpen(true)
  }
  return [open, setOpen] as const
}

function Fold({ name, open, onFold, className }: { name: string; open: boolean; onFold: () => void; className?: string }) {
  const Chevron = open ? ChevronUpIcon : ChevronDownIcon
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={name}
      onClick={onFold}
      className={cn("absolute top-1/2 right-0 flex h-full min-h-6 w-11 -translate-y-1/2 items-center justify-center rounded-md text-quiet-foreground transition-colors duration-quick ease-even hover:text-foreground lg:w-7", focus, className)}
    >
      <Chevron className="size-3" />
    </button>
  )
}

// A row that opens onto more rows, and those rows. Its name opens its page and
// what is in it; on that page it folds it again. The arrow only folds.
function Branch({ href, name, pathname, onGo, level = 0, open, onOpen, children }: { href: string; name: string; pathname: string; onGo?: () => void; level?: 0 | 1; open: boolean; onOpen: (open: boolean) => void; children: ReactNode }) {
  const at = pathname === href
  const Icon = navIcons[href]
  return (
    <li>
      <div className="relative">
        <Link
          href={href}
          onClick={() => {
            onOpen(at ? !open : true)
            onGo?.()
          }}
          aria-current={at ? "page" : undefined}
          className={cn(row, inset[level], "pr-11 lg:pr-8")}
        >
          {Icon && <Icon className={cn("size-4 shrink-0", rowIcon)} />}
          <span className="truncate">{name}</span>
        </Link>
        <Fold name={`${name}, contents`} open={open} onFold={() => onOpen(!open)} />
      </div>
      {open && <ul className="mt-0.5 flex flex-col gap-0.5">{children}</ul>}
    </li>
  )
}

const holds = (row: Row, pathname: string) => row.href === pathname || !!row.things?.some(({ href }) => href === pathname)

// A part of Foundations, with its own pages in it.
function Part({ pathname, onGo, ...part }: Row & { things: Thing[]; pathname: string; onGo?: () => void }) {
  const here = holds(part, pathname)
  const [open, setOpen] = useFold(here, here)
  return (
    <Branch href={part.href} name={part.name} pathname={pathname} onGo={onGo} level={1} open={open} onOpen={setOpen}>
      {part.things.map((thing) => (
        <Item key={thing.href} href={thing.href} name={thing.name} pathname={pathname} onGo={onGo} level={2} />
      ))}
    </Branch>
  )
}

function Lists({ heads, groups, pathname, onGo, className }: { heads: Thing[]; groups: Group[]; pathname: string; onGo?: () => void; className?: string }) {
  const box = useRef<HTMLElement>(null)
  // One group is open at a time: the one the page is in, or the one last
  // opened. On a page in no group they are all closed.
  const home = groups.find((group) => group.href === pathname || group.rows.some((each) => holds(each, pathname)))?.href ?? null
  const [open, setOpen] = useState(home)
  const [was, setWas] = useState(home)
  if (was !== home) {
    setWas(home)
    setOpen(home)
  }
  // The page on screen is in view in the list.
  useEffect(() => {
    const list = box.current
    const current = list?.querySelector<HTMLElement>("[aria-current=page]")
    if (!list || !current) return
    const top = current.offsetTop
    if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 80) list.scrollTop = top - list.clientHeight / 2
  }, [pathname])
  return (
    <nav ref={box} aria-label="António" className={cn("relative min-h-0 flex-1 site-side", className)}>
      <ul className="flex flex-col gap-0.5">
        {heads.map((thing) => (
          <Item key={thing.href} href={thing.href} name={thing.name} pathname={pathname} onGo={onGo} />
        ))}
        {groups.map(({ href, name, rows }) => (
          <Branch key={href} href={href} name={name} pathname={pathname} onGo={onGo} open={open === href} onOpen={(next) => setOpen(next ? href : null)}>
            {rows.map((each) => (each.things ? <Part key={each.href} {...each} things={each.things} pathname={pathname} onGo={onGo} /> : <Item key={each.href} href={each.href} name={each.name} pathname={pathname} onGo={onGo} level={1} />))}
          </Branch>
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

function Frame({ heads, places, overviews, rows, children }: { heads: Thing[]; places: Place[]; overviews: Thing[]; rows: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const [searching, setSearching] = useState(false)
  const [menu, setMenu] = useState(false)
  useSearchKey(setSearching)
  const groups = groupsOf(places)
  const trail = trailOf(heads, groups, pathname)
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-(--size-site-side) flex-col border-r border-border bg-background pt-4 lg:flex">
        <div className="flex h-7 shrink-0 items-center justify-between px-5">
          <Brand />
          <Tip label="Search">
            <button type="button" aria-label="Search" data-search-trigger="" className={iconButton} onClick={() => setSearching(true)}>
              <SearchIcon />
            </button>
          </Tip>
        </div>
        {/* Tinker puts its own list here: what can be clicked onto its page. */}
        {pathname === "/tinker" ? <div id="site-list" className="mt-2 flex min-h-0 flex-1 flex-col" /> : <Lists heads={heads} groups={groups} pathname={pathname} className="mt-2 px-5 pt-6 pb-12" />}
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
                    className={cn("rounded-md p-1 site-sm font-strong text-muted-foreground transition-colors duration-quick ease-even hover:bg-muted aria-[current]:bg-muted aria-[current]:text-foreground", focus)}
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
          <ThemeToggle className="text-quiet-foreground" />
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
            <Lists heads={heads} groups={groups} pathname={pathname} onGo={() => setMenu(false)} className="px-4 pb-12" />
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

export { Fold, Frame, row, rowIcon }
