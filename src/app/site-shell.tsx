"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { SiteMarkMenu } from "@/app/site-mark-menu"
import { ChangeTag } from "@/components/change-tag"
import { CopyIcon, MoreHorizontalIcon, PanelLeftIcon, SearchIcon, TerminalIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { NavItem, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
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
  // The sidebar's first row, the section's own page: "Overview" unless
  // named; false for a section whose pages include it.
  overview?: false
  overviewName?: string
}

// A piece or block page the sidebar may not list: its name and job for the
// top strip's trail.
type SiteCrumbs = Record<string, { name: string; job: string }>

// Pages no section lists, by address: what the top row's trail calls them.
const outsidePages: Record<string, { parent?: { href: string; name: string }; name: string }> = {
  "/get-started/install": { parent: { href: "/get-started", name: "Get started" }, name: "Full install guide" },
  "/credits": { name: "Credits" },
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

// Portalled only once the page has hydrated: a page inside Suspense
// hydrates after the shell has found its slot, and a portal drawn during
// hydration would not match the server's HTML.
const noSubscribe = () => () => {}

function TopRowActions({ children }: { children: ReactNode }) {
  const slot = useContext(TopRowSlot)
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false)
  return slot && hydrated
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
          <Button variant="ghost" onClick={onPrompt} className="hidden @md/page-header:inline-flex">
            <CopyIcon />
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
      <Button variant="secondary" onClick={onInstall}>
        <TerminalIcon />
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
  if (pathname.startsWith("/get-started")) return null
  const section = sectionOf(sections, pathname)
  if (!section?.pages.some(({ href }) => href === pathname)) return null
  if (section.href === "/patterns") return pathname === "/patterns/rules" ? null : "install"
  return section.href === "/blocks" ? "install" : "prompt"
}

// Copy prompt (Ghost) and Install (Secondary), two quiet Buttons with their icons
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

// Cmd+K's key cap as this computer writes it: ⌘ on a Mac, Ctrl elsewhere
// (and ⌘ before the page runs).
function useModKey() {
  return useSyncExternalStore(
    noSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
    () => "⌘"
  )
}

// The sidebar's rows for a section: its overview first, then its pages in
// their groups, each group under a quiet label.
// In the phone sheet (onPicked set) each row is 40 tall, a finger's size.
function SidebarList({ section, pathname, onPicked }: { section: SiteSection; pathname: string; onPicked?: () => void }) {
  const groups: { label?: string; pages: SitePage[] }[] = []
  for (const page of section.pages) {
    const last = groups.at(-1)
    if (last && last.label === page.group) last.pages.push(page)
    else groups.push({ label: page.group, pages: [page] })
  }
  const row = (href: string, name: string) => (
    <NavItem
      key={href}
      look="plain"
      href={href}
      active={pathname === href}
      className={cn(onPicked && "h-10")}
      render={<Link href={href} onClick={onPicked} />}
    >
      <span className="min-w-0 truncate">{name}</span>
      <NavItemTrailing>
        <ChangeTag page={href} />
      </NavItemTrailing>
    </NavItem>
  )
  return (
    <NavList aria-label={section.name} className="gap-0">
      {section.overview !== false && row(section.href, section.overviewName ?? "Overview")}
      {groups.map(({ label, pages }, index) => (
        <div key={`${label ?? "pages"}-${index}`} role="group" aria-label={label} className="flex flex-col pt-5 first:pt-0">
          {label && <div className="flex h-7 items-center px-2.5 text-xs font-medium text-muted-foreground">{label}</div>}
          {pages.map((page) => row(page.href, page.name))}
        </div>
      ))}
    </NavList>
  )
}

// The six sections, as the top bar names them: the current one in ink.
function SectionLinks({ sections, current, onPicked, column = false }: { sections: SiteSection[]; current?: SiteSection; onPicked?: () => void; column?: boolean }) {
  return (
    <nav aria-label="Sections" className={cn(column ? "grid grid-cols-2 gap-1" : "flex items-center gap-1")}>
      {sections.map((section) => {
        const here = section === current
        return (
          <Link
            key={section.href}
            href={section.href}
            onClick={onPicked}
            aria-current={here ? "page" : undefined}
            className={cn(
              "flex h-7 items-center rounded-md px-2 text-sm transition-colors duration-quick ease-even",
              here ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              column && "h-10 px-3",
              column && here && "bg-muted font-medium"
            )}
          >
            {section.name}
          </Link>
        )
      })}
    </nav>
  )
}

// On this page: a quiet list of the page's own section heads, on the right
// of a page that reads top to bottom (a piece, a foundation, a pattern), from
// 1280. The head in view reads in ink. Heads without an id get one from
// their words.
function OnThisPage({ pathname }: { pathname: string }) {
  const [heads, setHeads] = useState<{ id: string; text: string }[]>([])
  const [current, setCurrent] = useState<string | null>(null)
  useEffect(() => {
    let observer: IntersectionObserver | undefined
    const read = () => {
      const column = document.querySelector("[data-slot=page-column]")
      if (!column) return
      const found = [...column.querySelectorAll<HTMLElement>("h2")].filter(
        (h) => !h.closest("[data-demo-stage],[data-slot=screen-stage],[data-preview],.sr-only,[inert]") && h.offsetParent !== null && (h.textContent ?? "").trim()
      )
      for (const h of found) {
        if (!h.id) h.id = (h.textContent ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      }
      setHeads(found.map((h) => ({ id: h.id, text: (h.textContent ?? "").trim() })))
      observer?.disconnect()
      observer = new IntersectionObserver(
        (entries) => {
          const shown = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          if (shown[0]) setCurrent(shown[0].target.id)
        },
        { rootMargin: "-56px 0px -60% 0px" }
      )
      found.forEach((h) => observer!.observe(h))
    }
    const timer = window.setTimeout(read, 300)
    return () => {
      window.clearTimeout(timer)
      observer?.disconnect()
    }
  }, [pathname])
  if (heads.length < 2) return null
  return (
    <nav aria-label="On this page" className="sticky top-24 hidden max-h-(--size-panel-fill) w-48 shrink-0 flex-col gap-1 self-start overflow-y-auto xl:flex">
      <p className="flex h-7 items-center text-xs font-medium text-muted-foreground">On this page</p>
      {heads.map(({ id, text }) => (
        <a
          key={id}
          href={`#${id}`}
          className={cn(
            "flex min-h-7 items-center text-sm transition-colors duration-quick ease-even",
            current === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {text}
        </a>
      ))}
    </nav>
  )
}

// A page that reads top to bottom gets the On this page rail: a page under a
// section (a piece, a block, a foundation, a Motion page, a pattern), not an
// index, a pack or a page that fills the window.
const readsDown = (pathname: string) =>
  /^\/(library|blocks|foundations|motion|patterns)\/[^/]+$/.test(pathname) || pathname === "/get-started/install" || pathname === "/credits"

// The site's frame, as a docs site reads: a 56px top bar across the window
// (the mark, the six sections, Search with its keys, the theme), a 256px
// sidebar under it on the page's own colour behind one hairline with the
// current section's pages in their groups, and the page beside it, 40 from
// the sidebar. Its first row is the trail (Breadcrumb) with the page's own
// buttons at its end; a page that reads top to bottom gets On this page on
// its right from 1280. The window scrolls; the sidebar scrolls on its own
// and fades at its ends. Below 1024 the sidebar folds into a sheet behind
// the bar's first button, with the sections over it.
function SiteShell({ sections, crumbs, search, children }: { sections: SiteSection[]; crumbs: SiteCrumbs; search: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [start, setStart] = useState<HTMLElement | null>(null)
  const [menu, setMenu] = useState(false)
  const sidebar = useRef<HTMLDivElement>(null)
  const mod = useModKey()

  const ghost = actionsFor(sections, pathname)
  const [searching, setSearching] = useState(false)
  const [openSearch] = useState(() => () => setSearching(true))
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      setSearching((was) => !was)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const crumb = crumbs[pathname]
  const listed = sections.some(({ pages }) => pages.some(({ href }) => href === pathname))
  const section = sectionOf(sections, pathname)
  const [named, setNamed] = useState<string | null>(null)
  // The trail: the section, then the page. A piece or block the sidebar
  // lists sits under the Catalogue; a page outside every list by its
  // address; the not found page by the name it gives.
  const parted: { parent?: { href: string; name: string }; name: string } | undefined = named
    ? { name: named }
    : (outsidePages[pathname] ??
      (crumb && !listed
        ? { parent: { href: "/catalogue", name: "Catalogue" }, name: crumb.name }
        : section && pathname !== section.href
          ? { parent: { href: section.href, name: section.name }, name: section.pages.find(({ href }) => href === pathname)?.name ?? crumb?.name ?? section.name }
          : section
            ? { name: section.name }
            : undefined))
  const trail = parted && (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap gap-1.5!">
        {parted.parent && (
          <>
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbLink render={<Link href={parted.parent.href} />} className="truncate">
                {parted.parent.name}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="text-quiet-foreground">/</BreadcrumbSeparator>
          </>
        )}
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate">{parted.name}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )

  // The current page's row in view when the sidebar is first drawn or the
  // page changes from a link in the page.
  useLayoutEffect(() => {
    const viewport = sidebar.current
    const row = viewport?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!viewport || !row) return
    const box = viewport.getBoundingClientRect()
    const { top, bottom, height } = row.getBoundingClientRect()
    if (top >= box.top + height && bottom <= box.bottom - height * 2) return
    viewport.scrollTop += top + height / 2 - (box.top + box.bottom) / 2
  }, [pathname])

  const full = false
  const rail = readsDown(pathname)
  const mark = (
    <ContextMenu>
      <ContextMenuTrigger className="flex [-webkit-touch-callout:none]">
        <Link href="/" className="-mx-1 flex h-8 items-center gap-2 rounded-md px-1 text-[length:var(--text-lead)] font-medium tracking-(--text-lead--letter-spacing) text-foreground">
          <span className="flex size-6 items-center justify-center">
            <AntonioMark />
          </span>
          António
        </Link>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <SiteMarkMenu />
      </ContextMenuContent>
    </ContextMenu>
  )

  return (
    <div data-slot="site-shell" className="min-h-dvh bg-background">
      <header data-slot="site-bar" className="fixed inset-x-0 top-0 z-40 h-14 border-b border-border bg-background">
        <div className="flex h-full items-center gap-2 px-3 lg:gap-6 lg:pr-4 lg:pl-5">
          <Tooltip>
            <TooltipTrigger
              render={<Button variant="ghost" size="icon" aria-label="Pages" onClick={() => setMenu(true)} className="size-11 lg:hidden" />}
            >
              <PanelLeftIcon className="size-5" />
            </TooltipTrigger>
            <TooltipContent>Pages</TooltipContent>
          </Tooltip>
          {mark}
          <div className="hidden lg:block">
            <SectionLinks sections={sections} current={section} />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label="Search"
                    aria-keyshortcuts="Meta+K Control+K"
                    onClick={openSearch}
                    className="flex h-11 items-center gap-2 rounded-md px-3 text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground lg:h-8 lg:px-2"
                  />
                }
              >
                <SearchIcon className="size-4" />
                <KbdGroup className="hidden lg:inline-flex">
                  <Kbd>{mod}</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </TooltipTrigger>
              <TooltipContent>Search</TooltipContent>
            </Tooltip>
            <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-border lg:block" />
            <ThemeToggle className="max-lg:size-11" />
          </div>
        </div>
      </header>

      {section && (
        <aside data-slot="site-sidebar" aria-label={section.name} className="fixed top-14 bottom-0 left-0 z-30 hidden w-64 border-r border-border lg:flex">
          <div
            ref={sidebar}
            style={{ maskImage: "linear-gradient(to bottom, transparent, white 12px, white calc(100% - 32px), transparent)" }}
            className="min-h-0 flex-1 overflow-y-auto px-3 pt-6 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <SidebarList section={section} pathname={pathname} />
          </div>
        </aside>
      )}

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-80 gap-0 overflow-hidden bg-background p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Pages</SheetTitle>
            <SheetDescription>The site&apos;s sections and this section&apos;s pages.</SheetDescription>
          </SheetHeader>
          <div className="flex h-14 shrink-0 items-center border-b border-border px-4">{mark}</div>
          {/* The sections stay put; only the pages scroll, so a first visit
              can always switch section without scrolling back up. */}
          <div className="shrink-0 border-b border-border px-2 py-3">
            <SectionLinks sections={sections} current={section} column onPicked={() => setMenu(false)} />
          </div>
          {section && (
            <div
              // The sheet opens on the current page's row, not the list's top.
              ref={(list) => {
                // After the sheet has moved focus to its first control.
                if (list) setTimeout(() => list.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "center" }), 120)
              }}
              style={{ maskImage: "linear-gradient(to bottom, transparent, white 12px, white calc(100% - 32px), transparent)" }}
              className="min-h-0 flex-1 overflow-y-auto px-2 pt-4 pb-10"
            >
              <SidebarList section={section} pathname={pathname} onPicked={() => setMenu(false)} />
            </div>
          )}
        </SheetContent>
      </Sheet>

      <div data-slot="site-main" className={cn("pt-14", section && "lg:pl-64")}>
        <SiteSearchOpen.Provider value={openSearch}>
          <PageNameSlot.Provider value={setNamed}>
            <TopRowSlot.Provider value={slot}>
              <TopRowStartSlot.Provider value={start}>
                {full ? (
                  <main className="flex flex-col">{children}</main>
                ) : (
                  <div className="flex gap-16 px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-8">
                    <main className="flex min-w-0 flex-1 flex-col">
                      {/* The page's first row: the trail, the page's quiet line,
                          and its own buttons at the end. Every page has it, so
                          content starts at the same height everywhere. */}
                      <div
                        data-slot="page-header"
                        className="mb-8 grid min-h-8 w-full max-w-(--size-page) grid-cols-[minmax(0,1fr)_minmax(0,auto)] items-center gap-x-4 gap-y-3 max-md:[&:has([data-slot=page-header-actions]_[data-slot=search-input]:not([data-expandable]))]:grid-cols-1"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {trail}
                          <div ref={setStart} data-slot="page-header-start" className="flex min-w-0 flex-1 items-center" />
                        </div>
                        <div
                          ref={setSlot}
                          data-slot="page-header-actions"
                          className="flex min-w-0 items-center justify-end gap-2 has-[>[data-page-actions]]:*:data-actions-ghost:hidden max-md:has-[[data-slot=search-input]:not([data-expandable])]:w-full"
                        >
                          {ghost && (
                            <div data-actions-ghost="" aria-hidden="true" inert className="contents">
                              <ActionButtons prompt={ghost === "prompt"} />
                            </div>
                          )}
                        </div>
                      </div>
                      <div data-slot="page-column" className="flex w-full max-w-(--size-page) flex-1 flex-col">
                        {children}
                      </div>
                    </main>
                    {rail && <OnThisPage pathname={pathname} />}
                  </div>
                )}
              </TopRowStartSlot.Provider>
            </TopRowSlot.Provider>
          </PageNameSlot.Provider>
        </SiteSearchOpen.Provider>
      </div>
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
