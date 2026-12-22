"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"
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

type Row = { href: string; name: string } | { name: string; things: Thing[] }
type Group = { name: string; rows: Row[] }

function groupsOf(places: Place[]): Group[] {
  const docs = places.find(({ name }) => name === "Docs")
  return [
    { name: "Docs", rows: [{ href: "/", name: "Catalogue" }, ...(docs?.things ?? [])] },
    { name: "Foundations", rows: places.filter(({ section }) => section === "foundations").map(({ name, things }) => ({ name, things })) },
    ...places.filter(({ section }) => section === "catalogue").map(({ name, things }) => ({ name, rows: things })),
    ...places.filter(({ name }) => name === "Patterns" || name === "Packs").map(({ name, things }) => ({ name, rows: things })),
  ]
}

const row = cn(
  "group/row flex w-full items-center gap-1.5 rounded-md px-2.5 py-2 text-left site-md font-strong text-muted-foreground transition-colors duration-quick ease-even hover:bg-muted hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground lg:px-2 lg:py-1.5 lg:site-sm",
  focus
)

// A row's icon takes the name's colour on hover and on the current page.
const rowIcon =
  "text-quiet-foreground transition-colors duration-quick ease-even group-hover/row:text-foreground group-aria-[current]/row:text-foreground"

function Item({ href, name, pathname, onGo, inner = false }: { href: string; name: string; pathname: string; onGo?: () => void; inner?: boolean }) {
  const Icon = navIcons[href]
  return (
    <li>
      <Link href={href} onClick={onGo} aria-current={pathname === href ? "page" : undefined} className={cn(row, inner && "pl-8 lg:pl-7.5")}>
        {Icon && <Icon className={cn("size-4 shrink-0", rowIcon)} />}
        <span className="truncate">{name}</span>
      </Link>
    </li>
  )
}

// A row that opens onto more rows.
function Branch({ name, things, pathname, onGo }: { name: string; things: Thing[]; pathname: string; onGo?: () => void }) {
  const here = things.some(({ href }) => href === pathname)
  const [open, setOpen] = useState(here)
  // It opens when the page moves into it, from Search or the next page.
  const [was, setWas] = useState(here)
  if (was !== here) {
    setWas(here)
    if (here) setOpen(true)
  }
  const Icon = navIcons[name]
  const Chevron = open ? ChevronUpIcon : ChevronDownIcon
  return (
    <li>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={row}>
        {Icon && <Icon className={cn("size-4 shrink-0", rowIcon)} />}
        <span className="flex-1 truncate">{name}</span>
        <Chevron className={cn("size-3", rowIcon)} />
      </button>
      {open && (
        <ul className="mt-0.5 flex flex-col gap-0.5">
          {things.map((thing) => (
            <Item key={thing.href} {...thing} pathname={pathname} onGo={onGo} inner />
          ))}
        </ul>
      )}
    </li>
  )
}

function GroupList({ name, rows, pathname, onGo }: Group & { pathname: string; onGo?: () => void }) {
  const [open, setOpen] = useState(true)
  const Chevron = open ? ChevronUpIcon : ChevronDownIcon
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn("flex w-full items-center justify-between gap-1 rounded-md pt-2 pr-2.5 pb-3 pl-2 text-left site-sm font-strong tracking-wide transition-colors duration-quick ease-even hover:bg-muted lg:px-2 lg:py-1.5 lg:site-xs", focus)}
      >
        {name}
        <Chevron className="size-3 text-quiet-foreground" />
      </button>
      {open && (
        <ul className="mt-0.5 flex flex-col gap-0.5">
          {rows.map((each) =>
            "href" in each ? <Item key={each.href} href={each.href} name={each.name} pathname={pathname} onGo={onGo} /> : <Branch key={each.name} {...each} pathname={pathname} onGo={onGo} />
          )}
        </ul>
      )}
    </div>
  )
}

function Lists({ groups, pathname, onGo, className }: { groups: Group[]; pathname: string; onGo?: () => void; className?: string }) {
  const box = useRef<HTMLElement>(null)
  // The page on screen is in view in the list.
  useEffect(() => {
    const list = box.current
    const current = list?.querySelector<HTMLElement>("[aria-current=page]")
    if (!list || !current) return
    const top = current.offsetTop
    if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 80) list.scrollTop = top - list.clientHeight / 2
  }, [pathname])
  return (
    <nav ref={box} aria-label="António" className={cn("relative flex min-h-0 flex-1 flex-col gap-3 site-side", className)}>
      {groups.map((group, index) => (
        <Fragment key={group.name}>
          {index > 0 && <div aria-hidden="true" className="shrink-0 site-dots" />}
          <GroupList {...group} pathname={pathname} onGo={onGo} />
        </Fragment>
      ))}
    </nav>
  )
}

function Brand({ onGo }: { onGo?: () => void }) {
  return (
    <Link href="/" onClick={onGo} className={cn("flex h-6 items-center gap-2 rounded-md site-md font-strong pointer-coarse:h-11", focus)}>
      <AntonioMark size={22} />
      António
    </Link>
  )
}

// Where the page is: its group, what it sits in there, and its own name. The
// Catalogue's groups lead back to their place on it.
function trailOf(groups: Group[], pathname: string): { href?: string; name: string }[] {
  if (pathname === "/") return [{ href: "/", name: "Catalogue" }]
  for (const group of groups)
    for (const each of group.rows) {
      const page = "href" in each ? (each.href === pathname ? each : undefined) : each.things.find(({ href }) => href === pathname)
      if (!page) continue
      const catalogue = /^\/(library|blocks)\//.test(pathname)
      return [
        ...(catalogue ? [{ href: "/", name: "Catalogue" }] : []),
        { href: catalogue ? `/#${group.name.toLowerCase()}` : undefined, name: group.name },
        ...("href" in each ? [] : [{ name: each.name }]),
        { href: pathname, name: page.name },
      ]
    }
  return [{ href: "/", name: "Catalogue" }]
}

function Frame({ places, rows, children }: { places: Place[]; rows: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const [searching, setSearching] = useState(false)
  const [menu, setMenu] = useState(false)
  useSearchKey(setSearching)
  const groups = groupsOf(places)
  const trail = trailOf(groups, pathname)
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
        <Lists groups={groups} pathname={pathname} className="mt-2 px-5 pt-6 pb-12" />
      </aside>
      <header data-site-header="" className="fixed inset-x-0 top-0 z-30 flex h-16.25 items-center justify-between border-b border-border bg-background pr-3 pl-4 lg:left-(--size-site-side) lg:h-14.25 lg:px-5">
        <div className="lg:hidden">
          <Brand />
        </div>
        <nav aria-label="Where you are" className="min-w-0 max-lg:hidden">
          <ol className="flex items-center gap-1">
            {trail.map(({ href, name }, index) => (
              <li key={name} className="flex items-center gap-1">
                {index > 0 && <ChevronRightIcon className="size-4 text-quiet-foreground" />}
                {href ? (
                  <Link
                    href={href}
                    aria-current={href === pathname ? "page" : undefined}
                    className={cn("rounded-md p-1 site-sm font-strong text-muted-foreground transition-colors duration-quick ease-even hover:bg-muted aria-[current]:bg-muted aria-[current]:text-foreground", focus)}
                  >
                    <span className="px-1">{name}</span>
                  </Link>
                ) : (
                  <span className="px-2 py-1 site-sm font-strong text-muted-foreground">{name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex items-center gap-0.5 max-lg:hidden">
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
            <Lists groups={groups} pathname={pathname} onGo={() => setMenu(false)} className="px-4 pb-12" />
          </SheetContent>
        </Sheet>
      </header>
      {searching && <SearchPanel places={places} rows={rows} onClose={() => setSearching(false)} />}
      <main className="w-full min-w-0 pt-15 lg:pl-(--size-site-side)">
        <SearchContext value={() => setSearching(true)}>
          <PageTransition key={pathname}>
            <div data-page-content="" className="px-4 py-16 lg:px-8 2xl:py-20">
              {children}
            </div>
          </PageTransition>
        </SearchContext>
      </main>
    </div>
  )
}

export { Frame }
