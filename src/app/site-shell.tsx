"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { PieceSearch } from "@/components/piece-search"
import type { SearchIndex } from "@/components/search-index"
import { MenuIcon, MoreHorizontalIcon, SearchIcon } from "@/components/icons"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PageHeader } from "@/components/ui/page-header"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

import { SiteNav, SiteRail, sectionOf, type SiteSection } from "./site-nav"
import { TopSearch } from "./top-search"

// The site's frame, built from the pieces and the measures of App Shell's
// Strip look (src/components/ui/app-shell.tsx): the window on the page
// colour, 12 from its edges and 24 between the sidebar and the one panel,
// which is the page's colour too, in Day and Night, like App Shell's panel
// since Batch 31e (its slot name is site-panel). The window never scrolls; the panel scrolls itself, with Scroll
// Progress. The top row (Page Header, look toprow) is pinned at the panel's
// padding, 40 (16 on a phone), and a thin rule shows under it once the
// content has scrolled. A skip link to the panel comes first.
// The sidebar: from 1024 expanded or folded to a rail as stored on
// <html data-site-nav> (set before paint in the root layout, kept in
// localStorage); 768 to 1023 always the rail, its Expand button opening the
// same two columns in a Sheet; below 768 no rail, the panel runs edge to edge and a
// menu button at the top row's start opens the Sheet.

const navKey = "antonio:site-nav"

const dim =
  "pointer-events-none absolute inset-0 bg-scrim/60 opacity-0 transition-[opacity,backdrop-filter] duration-quick ease-even motion-reduce:transition-none"
const mainId = "site-main"

// Folding and unfolding move nothing in the sidebar: the panel's start edge
// travels over it to the rail's edge, or back to uncover it, on the move
// duration and the even curve (globals.css, Site nav). While it travels
// <html data-site-nav-moving> keeps the full sidebar under the panel; then
// what the panel covers is hidden. Reduced motion: at once.
let settle: number | undefined

function toggleStored() {
  const root = document.documentElement
  const next = root.dataset.siteNav === "collapsed" ? "expanded" : "collapsed"
  window.clearTimeout(settle)
  if (prefersReducedMotion() || !window.matchMedia("(min-width: 1024px)").matches) delete root.dataset.siteNavMoving
  else {
    root.dataset.siteNavMoving = ""
    settle = window.setTimeout(() => delete root.dataset.siteNavMoving, motionMs("--duration-move", 300))
  }
  if (next === "collapsed") root.dataset.siteNav = "collapsed"
  else delete root.dataset.siteNav
  try {
    localStorage.setItem(navKey, next)
  } catch {}
  window.dispatchEvent(new Event("antonio:site-nav"))
}

// The pre-paint script: a stored fold shows folded on the first paint.
const siteNavScript = `try{if(localStorage.getItem("${navKey}")==="collapsed")document.documentElement.dataset.siteNav="collapsed"}catch(e){}`

// Where a page puts its own end of the top row. WIRE: a page renders
// <TopRowActions> anywhere in its tree; the content is portalled into the
// top row's end slot, so its state stays with the page (the Library's filter).
const TopRowSlot = createContext<HTMLElement | null>(null)

function TopRowActions({ children }: { children: ReactNode }) {
  const slot = useContext(TopRowSlot)
  return slot
    ? createPortal(
        <div data-page-actions="" className="contents">
          {children}
        </div>,
        slot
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
// a block. The page's buttons arrive with its scripts, seconds after the
// first paint on a slow phone; until then the shell draws the same buttons,
// inert and hidden from assistive tech, so nothing in the top row moves when
// the page's own replace them (the slot hides these once they are in).
function actionsFor(sections: SiteSection[], pathname: string): "prompt" | "install" | null {
  const section = sectionOf(sections, pathname)
  if (!section?.pages.some(({ href }) => href === pathname)) return null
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

// Start of the top row: the section alone on its index, "Section / Page" on
// a page (the section a link, the page not a control). Below 768 the last
// crumb only.
function Crumbs({ sections }: { sections: SiteSection[] }) {
  const pathname = usePathname()
  const section = sectionOf(sections, pathname)
  if (!section) return null
  const page = section.pages.find(({ href }) => href === pathname)
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {page ? (
          <>
            <BreadcrumbItem className="max-md:hidden">
              <BreadcrumbLink render={<Link href={section.href} />}>{section.name}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-md:hidden">/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>{page.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : (
          <BreadcrumbItem>
            <BreadcrumbPage>{section.name}</BreadcrumbPage>
          </BreadcrumbItem>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function SiteShell({
  sections,
  index,
  children,
}: {
  sections: SiteSection[]
  index: SearchIndex
  children: ReactNode
}) {
  const pathname = usePathname()
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [treeOpen, setTreeOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const panelScroll = useRef<HTMLDivElement>(null)

  // A new page starts at the top of the panel (its scroll event then clears the rule).
  useLayoutEffect(() => {
    const viewport = panelScroll.current?.querySelector<HTMLElement>("[data-slot=scroll-progress-viewport]")
    if (viewport) viewport.scrollTop = 0
  }, [pathname])

  // Cmd+B (Ctrl+B) folds and unfolds the sidebar, as in App Shell. Below
  // 1024, where the sidebar never unfolds in place, it opens and closes the
  // Sheet instead and leaves the desktop's stored fold alone.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      if (event.shiftKey || event.altKey) return
      event.preventDefault()
      if (window.matchMedia("(min-width: 1024px)").matches) toggleStored()
      else setTreeOpen((open) => !open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  // Expand: from 1024 the sidebar widens; narrower the tree opens in the Sheet.
  function expand() {
    if (window.matchMedia("(min-width: 1024px)").matches) toggleStored()
    else setTreeOpen(true)
  }

  const current = index.pieces.find(({ slug }) => pathname === `/library/${slug}`)?.slug
  const ghost = actionsFor(sections, pathname)

  return (
    <div className="relative isolate flex h-dvh w-full overflow-hidden bg-background md:gap-6 md:p-3">
      <a
        href={`#${mainId}`}
        onClick={(event) => {
          event.preventDefault()
          document.getElementById(mainId)?.focus()
        }}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "pointer-events-none absolute top-2 left-2 z-40 opacity-0 transition-opacity duration-quick ease-drum focus-visible:pointer-events-auto focus-visible:opacity-100"
        )}
      >
        Skip to main content
      </a>

      {/* While the top row's search is open, the page behind it dims a
          little (the scrim at 60 percent) and blurs by the smallest step,
          the Dialog backdrop's: this layer under the panel, and one inside
          it under the top row. Both come and go together. */}
      <div aria-hidden="true" className={cn(dim, "z-5", searching && "pointer-events-auto opacity-100 backdrop-blur-xs")} />

      {/* The sidebar's room: its width is what moves on a fold. As the
          rail, it sits in the middle of its room: 12 from the window's edge
          and 12 from the panel (the gap of 24 closes by 12). */}
      <div
        data-site-side=""
        className="hidden h-full shrink-0 md:-mr-3 md:block md:w-7 lg:mr-0 lg:w-64 lg:in-data-[site-nav=collapsed]:-mr-3 lg:in-data-[site-nav=collapsed]:w-7"
      >
        <SiteNav sections={sections} onCollapse={toggleStored} />
        <SiteRail sections={sections} onExpand={expand} />
      </div>

      <div
        data-slot="site-panel"
        className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden bg-background md:rounded-panel md:border md:border-border"
      >
        <div aria-hidden="true" className={cn(dim, "z-20", searching && "pointer-events-auto opacity-100 backdrop-blur-xs")} />
        <main id={mainId} tabIndex={-1} className="flex min-h-0 flex-1 flex-col outline-none">
          <div
            data-slot="app-shell-top"
            data-scrolled={scrolled || undefined}
            className="relative z-30 shrink-0 border-b border-transparent px-6 pt-4 pb-2.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none md:px-10 md:pt-10 md:pb-3.75"
          >
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                onClick={() => setTreeOpen(true)}
                className="-ml-1.5 md:hidden"
              >
                <MenuIcon />
              </Button>
              <PageHeader look="toprow" className="min-w-0 flex-1">
                <Crumbs sections={sections} />
                <TopSearch index={index} current={current} onOpenChange={setSearching} />
                <div
                  ref={setSlot}
                  data-slot="page-header-actions"
                  className="flex shrink-0 items-center gap-2 has-[>[data-page-actions]]:*:data-actions-ghost:hidden"
                >
                  <PieceSearch
                    index={index}
                    current={current}
                    shortcutWhen="(max-width: 767px)"
                    trigger={(open) => (
                      <Button variant="ghost" size="icon" aria-label="Search pages" onClick={open} className="md:hidden">
                        <SearchIcon />
                      </Button>
                    )}
                  />
                  {ghost && (
                    <div data-actions-ghost="" aria-hidden="true" inert className="contents">
                      <ActionButtons prompt={ghost === "prompt"} />
                    </div>
                  )}
                </div>
              </PageHeader>
            </div>
          </div>
          <ScrollProgress
            className="min-h-0 flex-1"
            ref={panelScroll}
            onScrollCapture={(event) => {
              const target = event.target
              if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport")
                setScrolled(target.scrollTop > 0)
            }}
          >
            <div className="flex min-h-full flex-col px-6 pt-3 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] md:px-10 md:pt-6 md:pb-10">
              <TopRowSlot.Provider value={slot}>{children}</TopRowSlot.Provider>
            </div>
          </ScrollProgress>
        </main>
      </div>

      <Sheet open={treeOpen} onOpenChange={setTreeOpen}>
        <SheetContent side="left" className="w-72 p-3 pt-[calc(--spacing(3)+env(safe-area-inset-top))]">
          <SheetHeader className="sr-only">
            <SheetTitle>António</SheetTitle>
            <SheetDescription>Every section and page</SheetDescription>
          </SheetHeader>
          <SiteNav sections={sections} inSheet onPicked={() => setTreeOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  )
}

// Which frame a route gets: the landing and the bare previews and phone
// frames pass through; /credits keeps the old header; everything else sits
// in the shell.
function SiteFrame({
  sections,
  index,
  header,
  children,
}: {
  sections: SiteSection[]
  index: SearchIndex
  header: ReactNode
  children: ReactNode
}) {
  const pathname = usePathname()
  if (pathname === "/" || /^\/(library|blocks)\/[^/]+\/(preview|phone)$/.test(pathname)) return children
  if (pathname === "/credits")
    return (
      <>
        {header}
        {children}
      </>
    )
  return (
    <SiteShell sections={sections} index={index}>
      {children}
    </SiteShell>
  )
}

export { SiteFrame, TopRowActions, PageActions, siteNavScript }
