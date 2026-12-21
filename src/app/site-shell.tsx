"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { SiteMarkMenu } from "@/app/site-mark-menu"
import { ChangeTag } from "@/components/change-tag"
import {
  LayersIcon,
  LibraryIcon,
  MoreHorizontalIcon,
  type IconComponent,
} from "@/components/icons"
import { BoxIcon, MotionRingIcon, RocketIcon, RulerIcon } from "@/components/site-icons"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PageHeader } from "@/components/ui/page-header"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { CatalogueSearch } from "@/app/catalogue/search"
import type { CatalogueRow } from "@/catalogue"

// A section of the site: its index, its count and its pages A to Z.
type SitePage = { href: string; name: string; group?: string }
type SiteSection = {
  href: string
  name: string
  count?: number
  hint?: string
  // Other addresses that belong to the section (the Catalogue's piece and
  // block pages, listed in its sidebar or not).
  match?: string[]
  pages: SitePage[]
}

// A piece or block page the sidebar may not list: its name and job for the
// top strip's trail.
type SiteCrumbs = Record<string, { name: string; job: string }>

// Pages no section lists, by address: what the top row's trail calls them.
const outsidePages: Record<string, { parent?: { href: string; name: string }; name: string }> = {
  "/get-started/install": { parent: { href: "/get-started", name: "Get started" }, name: "Full install guide" },
  "/credits": { name: "Credits" },
}

// The sections' icons, for the folded rail.
const sectionIcons: Record<string, IconComponent> = {
  "/get-started": RocketIcon,
  "/foundations": LayersIcon,
  "/motion": MotionRingIcon,
  "/catalogue": LibraryIcon,
  "/packs": BoxIcon,
  "/patterns": RulerIcon,
}

const within = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`)

function sectionOf(sections: SiteSection[], pathname: string) {
  return sections.find(({ href, match = [] }) => [href, ...match].some((base) => within(pathname, base)))
}

// Where a page puts its own end of the top row. WIRE: a page renders
// <TopRowActions> anywhere in its tree; the content is portalled into the
// top row's end slot, so its state stays with the page (the Library's filter).
const TopRowSlot = createContext<HTMLElement | null>(null)

// The top row's start: the page's quiet line (PageIntro), so a page's line
// and its buttons share one row and nothing stacks above the content.
const TopRowStartSlot = createContext<HTMLElement | null>(null)

// Opens the site's one Search, from anywhere in a page (the not found
// page's button, the landing's).
const SiteSearchOpen = createContext<(() => void) | null>(null)

function useSiteSearch() {
  return useContext(SiteSearchOpen)
}

// A page the shell cannot name by its address (the not found page) gives
// the top row's trail its name while it is on screen.
const PageNameSlot = createContext<((name: string | null) => void) | null>(null)

function PageName({ name }: { name: string }) {
  const set = useContext(PageNameSlot)
  useEffect(() => {
    set?.(name)
    return () => set?.(null)
  }, [set, name])
  return null
}

function TopRowActions({ children }: { children: ReactNode }) {
  const slot = useContext(TopRowSlot)
  return slot
    ? createPortal(
        <div data-page-actions="" className="contents">
          {children}
        </div>,
        slot,
      )
    : null
}

// Both words of a button that says one thing, then another for a moment
// ("Install", then "Copied"), stacked in one cell with the one not showing
// invisible, so the button is always as wide as its longer word and the
// buttons beside it never move.
function Swap({ showing, first, then }: { showing: boolean; first: string; then: string }) {
  return (
    <span className="inline-grid *:[grid-area:1/1]">
      <span className={cn(showing && "invisible")}>{first}</span>
      <span className={cn(!showing && "invisible")}>{then}</span>
    </span>
  )
}

// The top row's buttons for a page with Copy prompt and Install (or Install
// alone): drawn by the page once it runs, and by the shell before that.
function ActionButtons({
  prompt,
  promptCopied = false,
  installCopied = false,
  onPrompt,
  onInstall,
}: {
  prompt: boolean
  promptCopied?: boolean
  installCopied?: boolean
  onPrompt?: () => void
  onInstall?: () => void
}) {
  return (
    <>
      {prompt && (
        <>
          <Button variant="secondary" onClick={onPrompt} className="hidden @md/page-header:inline-flex">
            <Swap showing={promptCopied} first="Copy prompt" then="Copied" />
          </Button>
          <div className="@md/page-header:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="secondary" size="icon" aria-label="More actions" />}>
                <MoreHorizontalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={onPrompt}>{promptCopied ? "Copied" : "Copy prompt"}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </>
      )}
      <Button onClick={onInstall}>
        <Swap showing={installCopied} first="Install" then="Copied" />
      </Button>
    </>
  )
}

// What a page's own buttons will be, by its address: Copy prompt and
// Install on a page of Foundations, Motion and the Library, Install alone on
// a block and a pattern (the block it starts from), none on the rules. The page's buttons arrive with its scripts, seconds after the
// first paint on a slow phone; until then the shell draws the same buttons,
// inert and hidden from assistive tech, so nothing in the top row moves when
// the page's own replace them (the slot hides these once they are in).
function actionsFor(sections: SiteSection[], pathname: string): "prompt" | "install" | null {
  // Piece and Motion pages hold their buttons in a row of their own, over the stage.
  if (/^\/(library|motion)\/[^/]+$/.test(pathname)) return null
  if (/^\/blocks\/[^/]+$/.test(pathname)) return "install"
  const section = sectionOf(sections, pathname)
  if (!section?.pages.some(({ href }) => href === pathname)) return null
  if (section.href === "/patterns") return pathname === "/patterns/rules" ? null : "install"
  return section.href === "/blocks" ? "install" : "prompt"
}

// Copy prompt (Secondary, filled) and Install (Primary), two plain Buttons
// in the top row's end, each reading "Copied" for a moment. Below 448 of
// the row's own width Copy prompt moves into a Dropdown Menu behind a More
// icon Button, and Install stays. With no prompt (block pages, which keep
// their own Copy prompt in their code header) Install shows alone. WIRE:
// each page type passes its own install command, from
// src/app/get-started/install.ts.
function PageActions({ prompt, install }: { prompt?: string; install: string }) {
  const promptCopy = useCopied()
  const installCopy = useCopied()
  return (
    <TopRowActions>
      <ActionButtons
        prompt={prompt !== undefined}
        promptCopied={promptCopy.copied}
        installCopied={installCopy.copied}
        onPrompt={prompt === undefined ? undefined : () => void promptCopy.copy(prompt)}
        onInstall={() => void installCopy.copy(install)}
      />
    </TopRowActions>
  )
}

// The site's frame is App Shell's sidebar look, as an app would use it: the
// mark, Search and the six sections as a tree with their pages in the
// sidebar (folded, a rail of their icons with each section's pages on
// hover), the theme switch at its foot, and the panel's tab (the fold
// button and the breadcrumb) at the start of its top row. The
// page's own actions (Copy prompt, Install, the Library's filter) sit in the
// panel's top row, portalled from the page into its end.
function SiteShell({ sections, crumbs, search, children }: { sections: SiteSection[]; crumbs: SiteCrumbs; search: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [start, setStart] = useState<HTMLElement | null>(null)
  const viewport = useRef<HTMLDivElement>(null)

  // A new page starts at the top of the panel; Back and Forward return to
  // where the page was left. Each address keeps its last scroll position
  // while the tab is open.
  const scrolls = useRef(new Map<string, number>())
  const here = useRef("")
  const popped = useRef(false)
  useEffect(() => {
    const onPop = () => {
      popped.current = true
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])
  useEffect(() => {
    const element = viewport.current
    if (!element) return
    const onScroll = () => {
      if (here.current) scrolls.current.set(here.current, element.scrollTop)
    }
    element.addEventListener("scroll", onScroll, { passive: true })
    return () => element.removeEventListener("scroll", onScroll)
  }, [])
  useLayoutEffect(() => {
    const element = viewport.current
    here.current = window.location.pathname + window.location.search
    if (!element) return
    const back = popped.current ? scrolls.current.get(here.current) : undefined
    popped.current = false
    element.scrollTop = back ?? 0
    // A list that fills in after the first paint gets a second try.
    if (back) requestAnimationFrame(() => (element.scrollTop = back))
  }, [pathname])

  const ghost = actionsFor(sections, pathname)
  const [searching, setSearching] = useState(false)
  const [openSearch] = useState(() => () => setSearching(true))
  const crumb = crumbs[pathname]
  const listed = sections.some(({ pages }) => pages.some(({ href }) => href === pathname))
  // The page's own name when it has one to give (the not found page), else
  // a page outside the sidebar's lists by its address, else a piece or block
  // the sidebar does not list, named under the Catalogue.
  const [named, setNamed] = useState<string | null>(null)
  const parted: { parent?: { href: string; name: string }; name: string } | undefined = named
    ? { name: named }
    : (outsidePages[pathname] ?? (crumb && !listed ? { parent: { href: "/catalogue", name: "Catalogue" }, name: crumb.name } : undefined))
  // On a phone only the page's name shows, as on every other page.
  const narrowHidden = "@max-3xl/app-shell:hidden"
  const trail = parted && (
    <Breadcrumb>
      <BreadcrumbList className="gap-1.5!">
        {parted.parent && (
          <>
            <BreadcrumbItem className={narrowHidden}>
              <BreadcrumbLink render={<Link href={parted.parent.href} />}>{parted.parent.name}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className={cn("text-quiet-foreground", narrowHidden)}>/</BreadcrumbSeparator>
          </>
        )}
        <BreadcrumbItem className="gap-2">
          <BreadcrumbPage>{parted.name}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
  const nav: AppShellNavItem[] = sections.map((section) => ({
    label: section.name,
    href: section.href,
    icon: sectionIcons[section.href],
    count: section.count === undefined ? undefined : String(section.count),
    // A section without a list (Get started) stays current on the pages
    // under it (its install page).
    active:
      pathname === section.href ||
      (section.pages.length === 0 && pathname.startsWith(`${section.href}/`)) ||
      (!listed && (section.match ?? []).some((base) => within(pathname, base))),
    items:
      section.pages.length > 0
        ? section.pages.map((page) => ({
            label: page.name,
            href: page.href,
            active: pathname === page.href,
            group: page.group,
            badge: <ChangeTag page={page.href} />,
          }))
        : undefined,
  }))

  return (
    <div className="h-dvh">
      <AppShell
        id="site"
        look="sidebar"
        // The site's sidebar stays open: no fold button, no Cmd+B.
        foldable={false}
        // The six sections stay in place; the open one's pages scroll between them.
        navScroll="section"
        // The page column fills the panel's height, so a piece's one stage
        // can too. The panel's padding: 5% of the window, at most 64.
        className="[--gutter-fluid:var(--gutter-site)] [&_[data-slot=app-shell-top]>div]:mr-auto [&_[data-slot=app-shell-top]>div]:max-w-(--size-page) [&_[data-slot=app-shell-content]:has(>[data-slot=page-column])]:flex-1"
        brand={{ name: "António", mark: (
            <span className="flex size-7 items-center justify-center">
              <AntonioMark />
            </span>
          ), href: "/", menu: <SiteMarkMenu /> }}
        nav={nav}
        navLabel="Sections"
        breadcrumb={trail || undefined}
        onSearch={openSearch}
        stripEnd={<ThemeToggle className="border border-border bg-sheet" />}
        linkComponent={Link}
        onNavigate={router.push}
        scrollRef={viewport}
        // Get started lays itself out on the whole panel (Split Layout).
        contentAlign={pathname === "/get-started" ? "center" : "top"}
        // 5% of the window from 768 (96 at 1920, 72 at 1440): the page skeleton's one gutter.
        gutter="fluid"
        // One page skeleton (rule 13): every page has the top row, empty or
        // not, so content starts at the same height everywhere. Get started
        // fills the panel (Split Layout) and has none.
        header={
          pathname !== "/get-started" && (
            // No search in the site's top row: two columns, the quiet line
            // taking all the room the buttons leave.
            <PageHeader
              look="toprow"
              // Capped at the page's width and centred, as the content under
              // it is, so the line and the content share one left edge at
              // every width (rule 13). On a phone, a fixed search field
              // (the Catalogue) takes the whole row with its buttons.
              className="mx-auto max-w-(--size-page) [&>[data-slot=page-header-toprow]]:grid-cols-[minmax(0,1fr)_minmax(0,auto)]! [&_[data-slot=page-header-actions]]:col-start-2! max-md:[&_[data-slot=page-header-actions]:has([data-slot=search-input]:not([data-expandable]))]:col-span-2 max-md:[&_[data-slot=page-header-actions]:has([data-slot=search-input]:not([data-expandable]))]:col-start-1! max-md:[&_[data-slot=page-header-actions]:has([data-slot=search-input]:not([data-expandable]))]:flex-nowrap max-md:[&_[data-slot=page-header-actions]:has([data-slot=search-input]:not([data-expandable]))]:w-full max-md:[&_[data-slot=page-header-actions]:has([data-slot=search-input]:not([data-expandable]))]:max-w-full max-md:[&:has([data-slot=page-header-actions]_[data-slot=search-input]:not([data-expandable]))_[data-slot=page-header-start]]:row-start-1 max-md:[&:has([data-slot=page-header-actions]_[data-slot=search-input]:not([data-expandable]))_[data-slot=page-header-start]]:col-start-1"
            >
              <div ref={setStart} data-slot="page-header-start" className="flex min-w-0 flex-1 items-center" />
              <div
                ref={setSlot}
                data-slot="page-header-actions"
                className="flex min-w-0 flex-wrap items-center justify-end gap-2 has-[>[data-page-actions]]:*:data-actions-ghost:hidden"
              >
                {ghost && (
                  <div data-actions-ghost="" aria-hidden="true" inert className="contents">
                    <ActionButtons prompt={ghost === "prompt"} />
                  </div>
                )}
              </div>
            </PageHeader>
          )
        }
      >
        <SiteSearchOpen.Provider value={openSearch}>
        <PageNameSlot.Provider value={setNamed}>
        <TopRowSlot.Provider value={slot}>
          <TopRowStartSlot.Provider value={start}>
            {/* One column for every page, the page's width centred, under the
                top row's own: one left edge on wide screens too. */}
            {pathname === "/get-started" ? (
              children
            ) : (
              <div data-slot="page-column" className="mr-auto flex w-full max-w-(--size-page) flex-1 flex-col">
                {children}
              </div>
            )}
          </TopRowStartSlot.Provider>
        </TopRowSlot.Provider>
        </PageNameSlot.Provider>
        </SiteSearchOpen.Provider>
      </AppShell>
      <CatalogueSearch rows={search} open={searching} onOpenChange={setSearching} />
    </div>
  )
}

// The landing has no shell, but the same Search: its own button and Cmd K
// (Ctrl K) open it.
function LandingSearch({ search, children }: { search: CatalogueRow[]; children: ReactNode }) {
  const [searching, setSearching] = useState(false)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      setSearching((was) => !was)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])
  return (
    <SiteSearchOpen.Provider value={() => setSearching(true)}>
      {children}
      <CatalogueSearch rows={search} open={searching} onOpenChange={setSearching} />
    </SiteSearchOpen.Provider>
  )
}

// Which frame a route gets: the landing and the bare previews and phone
// frames pass through; everything else sits in the shell.
function SiteFrame({ sections, crumbs, search, children }: { sections: SiteSection[]; crumbs: SiteCrumbs; search: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  if (pathname === "/") return <LandingSearch search={search}>{children}</LandingSearch>
  if (/^\/(library|blocks|patterns)\/[^/]+\/(preview|phone)$/.test(pathname)) return children
  // Canvas is a board that fills the window, and its frames are pages alone.
  if (pathname === "/canvas" || pathname === "/canvas/frame") return children
  return (
    <SiteShell sections={sections} crumbs={crumbs} search={search}>
      {children}
    </SiteShell>
  )
}

export { SiteFrame, TopRowActions, TopRowSlot, TopRowStartSlot, PageActions, PageName, useSiteSearch }
export type { SiteSection, SiteCrumbs }
