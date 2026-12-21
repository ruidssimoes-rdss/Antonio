"use client"

import { usePathname } from "next/navigation"
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { MoreHorizontalIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SiteTransition } from "@/app/page-transition"
import { SystemBar } from "@/app/system/bar"
import { SystemContext } from "@/app/system/context"
import type { Drawings } from "@/app/system/finder"
import type { Place } from "@/app/system/places"
import type { CatalogueRow } from "@/catalogue"

// António's frame. One ground, one bar, and what is on screen, which is one
// of two kinds: an object (a piece or a screen: its stage fills the window,
// its inspector sits on the right) or a document (one column, read from the
// top). The bar never moves between them.

// Where a page puts its own end of the top row. WIRE: a page renders
// <TopRowActions> anywhere in its tree; the content is portalled into the
// top row's end slot, so its state stays with the page (the Library's filter).
const TopRowSlot = createContext<HTMLElement | null>(null)

// Opens the Finder, from anywhere in a page (the not found page's button).
function useSiteSearch() {
  const system = useContext(SystemContext)
  return system ? () => system.openFinder() : null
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

const isObject = (pathname: string) => /^\/(library|blocks)\/[^/]+$/.test(pathname)

// A document: one column, its actions at the end of its first line.
function DocumentFrame({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  return (
    <main className="mx-auto flex w-full max-w-204 flex-col px-6 pt-20 pb-40 max-md:px-4 max-md:pt-10">
      <div ref={setSlot} data-slot="page-header-actions" className="@container/page-header mb-6 flex min-w-0 flex-wrap items-center justify-end gap-2 empty:hidden" />
      <TopRowSlot.Provider value={slot}>{children}</TopRowSlot.Provider>
    </main>
  )
}

// Which frame a route gets: bare previews, phone frames and Canvas pass
// through; the landing and objects lay themselves out on the whole window;
// everything else is a document.
function SiteFrame({ places, drawings, search, children }: { places: Place[]; drawings: Drawings; search: CatalogueRow[]; children: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(pathname === "/catalogue")
  const [asked, setAsked] = useState<string>()
  const [inspector, setInspector] = useState(true)
  const system = useMemo(
    () => ({
      openFinder: (place?: string) => {
        setAsked(place)
        setOpen(true)
      },
      inspector,
      setInspector,
    }),
    [inspector]
  )

  // The Catalogue's address is the Finder, open.
  const [at, setAt] = useState(pathname)
  if (at !== pathname) {
    setAt(pathname)
    setOpen(pathname === "/catalogue")
    setAsked(undefined)
  }

  // Nothing behind the Finder scrolls.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    document.documentElement.toggleAttribute("data-finder", open)
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [open])

  if (/^\/(library|blocks|patterns)\/[^/]+\/(preview|phone)$/.test(pathname) || pathname === "/canvas" || pathname === "/canvas/frame") return children

  const object = isObject(pathname)
  return (
    <SystemContext.Provider value={system}>
      <SiteTransition>{pathname === "/" || object ? children : <DocumentFrame>{children}</DocumentFrame>}</SiteTransition>
      <SystemBar
        places={places}
        drawings={drawings}
        rows={search}
        open={open}
        onOpenChange={(next) => {
          setAsked(undefined)
          setOpen(next)
        }}
        asked={asked}
        inspector={object ? inspector : undefined}
        onInspector={object ? setInspector : undefined}
      />
    </SystemContext.Provider>
  )
}

export { SiteFrame, TopRowActions, TopRowSlot, PageActions, useSiteSearch }
