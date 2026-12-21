"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactElement } from "react"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, SearchIcon, SlidersIcon } from "@/components/icons"
import { useSearchShortcut } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { CatalogueRow } from "@/catalogue"
import { resolve } from "../../../packages/cli/bin/resolve.mjs"

import { FinderBody, loadPreview, type Drawings, type Found } from "./finder"
import type { Place, Thing } from "./places"

// The bar: the one piece of chrome on every screen, at the foot of the
// window, never moving. Left to right: home, the field (where you are, and
// how you go anywhere else), the things either side, the inspector and the
// theme. The field is the Finder's search field: opened, the same sheet
// grows up and out of it, and closing, it returns.

const square = "size-9 shrink-0 rounded-xl [&_svg:not([class*='size-'])]:size-4"

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// Every typed word starts a word of the name, or of the words people use for it.
function score(thing: Thing, typed: string[]) {
  const starts = (text: string) => {
    const words = text.toLowerCase().split(/[^a-z0-9à-ú]+/)
    return typed.every((word) => words.some((each) => each.startsWith(word)))
  }
  const name = thing.name.toLowerCase()
  if (name === typed.join(" ")) return 4
  if (name.startsWith(typed.join(" "))) return 3
  if (starts(thing.name)) return 2
  if (thing.synonyms.some((word) => word.toLowerCase() === typed.join(" "))) return 2
  return starts(thing.synonyms.join(" ")) ? 1 : 0
}

function SystemBar({
  places,
  drawings,
  rows,
  open,
  onOpenChange,
  asked,
  inspector,
  onInspector,
}: {
  places: Place[]
  drawings: Drawings
  rows: CatalogueRow[]
  open: boolean
  onOpenChange: (open: boolean) => void
  // The place the Finder was asked to open at.
  asked?: string
  // On a page with an inspector, whether it is open.
  inspector?: boolean
  onInspector?: (open: boolean) => void
}) {
  const id = useId()
  const pathname = usePathname()
  const router = useRouter()
  const shortcut = useSearchShortcut()
  const input = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState("")
  const [picked, setPicked] = useState(places[0].slug)
  const [at, setAt] = useState(0)

  const everything = useMemo<Found[]>(() => places.flatMap(({ name, things }) => things.map((thing) => ({ ...thing, place: name }))), [places])
  const here = everything.findIndex(({ href }) => href === pathname)
  const current = here < 0 ? undefined : everything[here]
  const home = pathname === "/"
  const section = places.find(({ slug }) => `/${slug}` === pathname)

  // Every opening starts fresh, at the place asked for, else at the thing on
  // screen, else at the first place worth browsing.
  const [wasOpen, setWasOpen] = useState(false)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      const start = asked ?? places.find(({ things }) => things.some(({ href }) => href === pathname))?.slug ?? "actions"
      setQuery("")
      setPicked(start)
      setAt(Math.max(0, places.find(({ slug }) => slug === start)?.things.findIndex(({ href }) => href === pathname) ?? 0))
    }
  }

  const place = places.find(({ slug }) => slug === picked) ?? places[0]
  const typed = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const searching = typed.length > 0
  const things = useMemo<Found[]>(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return place.things.map((thing) => ({ ...thing, place: place.name }))
    const matches = everything
      .map((thing) => ({ thing, rank: score(thing, words) }))
      .filter(({ rank }) => rank > 0)
      .sort((a, b) => b.rank - a.rank)
    // An ask in plain words ("pick a date range") puts the piece that
    // answers it first, by the same resolver the installer uses.
    if ((matches[0]?.rank ?? 0) < 3 && query.trim().length >= 3) {
      const answer = resolve({ items: rows }, query)
      const href = answer && new URL(answer.piece.page).pathname
      const best = everything.find((thing) => thing.href === href)
      if (best) return [best, ...matches.map(({ thing }) => thing).filter((thing) => thing !== best)].slice(0, 40)
    }
    return matches.map(({ thing }) => thing).slice(0, 40)
  }, [query, place, everything, rows])

  const go = useCallback(
    (href: string) => {
      onOpenChange(false)
      if (href !== pathname) router.push(href)
    },
    [onOpenChange, pathname, router]
  )

  // Cmd K from anywhere; Option with the arrows walks on from the thing on
  // screen, except while typing, where those keys move by word.
  const prev = current && everything[(here - 1 + everything.length) % everything.length]
  const next = current && everything[(here + 1) % everything.length]
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey) {
        event.preventDefault()
        onOpenChange(!open)
        return
      }
      if (open || !event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      const to = event.key === "ArrowLeft" ? prev : event.key === "ArrowRight" ? next : undefined
      const target = event.target
      if (!to || (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select")))) return
      event.preventDefault()
      router.push(to.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange, prev, next, router])

  // The Finder's body stays while the sheet closes over it, then goes, so no
  // screen keeps running behind the bar.
  const [closing, setClosing] = useState(false)
  if (open && !closing) setClosing(true)
  useEffect(() => {
    if (open) return
    const timer = window.setTimeout(() => setClosing(false), 300)
    return () => window.clearTimeout(timer)
  }, [open])
  const shown = open || closing

  useEffect(() => {
    const timer = window.setTimeout(() => void loadPreview(), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  // Focus goes into the field with the Finder and comes back to it after.
  const opened = useRef(false)
  useEffect(() => {
    // On a touch screen the keyboard waits until the field is tapped.
    if (open && !window.matchMedia("(pointer: coarse)").matches) input.current?.focus({ preventScroll: true })
    else if (!open && opened.current && (document.activeElement === document.body || document.activeElement === null)) field.current?.focus({ preventScroll: true })
    opened.current = open
  }, [open])

  // A phone's keyboard covers the foot of the window: the sheet stands on it.
  const [keyboard, setKeyboard] = useState(0)
  useEffect(() => {
    const view = window.visualViewport
    if (!open || !view) return
    const fit = () => setKeyboard(Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop)))
    view.addEventListener("resize", fit)
    view.addEventListener("scroll", fit)
    return () => {
      view.removeEventListener("resize", fit)
      view.removeEventListener("scroll", fit)
      setKeyboard(0)
    }
  }, [open])

  function onKeys(event: ReactKeyboardEvent) {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    if (step) {
      event.preventDefault()
      if (things.length) setAt((at + step + things.length) % things.length)
    } else if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !query) {
      event.preventDefault()
      const index = places.findIndex(({ slug }) => slug === place.slug)
      const to = places[(index + (event.key === "ArrowRight" ? 1 : -1) + places.length) % places.length]
      setPicked(to.slug)
      setAt(0)
    } else if (event.key === "Enter" && things[at]) {
      event.preventDefault()
      go(things[at].href)
    } else if (event.key === "Escape") {
      event.preventDefault()
      if (query) setQuery("")
      else onOpenChange(false)
    }
  }

  return (
    <>
      {/* The page steps back while the Finder is up. The landing's picture is never tinted. */}
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className={cn(
          "fixed inset-0 z-40 transition-opacity duration-quick ease-even motion-reduce:transition-none",
          !home && "bg-background/80",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <div data-site-header="" style={{ "--keyboard": `${keyboard}px` } as CSSProperties} className="pointer-events-none system-foot z-50 flex justify-center">
        <div
          role={open ? "dialog" : undefined}
          aria-modal={open || undefined}
          aria-label={open ? "Finder" : undefined}
          data-open={open || undefined}
          onKeyDown={open ? onKeys : undefined}
          className={cn(
            "system-sheet pointer-events-auto flex w-full max-w-130 flex-col justify-end overflow-hidden transition-[max-width] duration-move ease-drum motion-reduce:transition-none",
            open && "md:max-w-(--size-finder)"
          )}
        >
          <div
            inert={!open}
            className={cn(
              "min-h-0 overflow-hidden transition-[height,opacity] duration-move ease-drum motion-reduce:transition-none",
              open ? "system-finder-tall opacity-100" : "h-0 opacity-0"
            )}
          >
            {/* Its full height from the first frame, so rows are measured against the open sheet. */}
            {shown && (
              <div className="system-finder-tall">
                <FinderBody
                  id={id}
                  places={places}
                  drawings={drawings}
                  place={place}
                  onPlace={(slug) => {
                    setPicked(slug)
                    setAt(0)
                    if (!window.matchMedia("(pointer: coarse)").matches) input.current?.focus({ preventScroll: true })
                  }}
                  things={things}
                  searching={searching}
                  at={at}
                  onAt={setAt}
                  onOpen={({ href }) => go(href)}
                />
              </div>
            )}
          </div>

          <nav aria-label="António" className="flex h-(--size-system-bar) shrink-0 items-center gap-1 p-2">
            <Tip label="Home">
              <Link href="/" aria-label="Home" onClick={() => onOpenChange(false)} className="flex size-9 shrink-0 items-center justify-center rounded-xl outline-none hover:bg-accent">
                <AntonioMark size={20} />
              </Link>
            </Tip>

            <div className="relative h-9 min-w-0 flex-1 rounded-xl bg-muted">
              {open ? (
                <input
                  ref={input}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={id}
                  aria-activedescendant={things[at] ? `${id}-${at}` : undefined}
                  aria-label="Find anything"
                  placeholder="Find anything"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setAt(0)
                  }}
                  className="size-full bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground md:text-sm"
                />
              ) : (
                <button
                  ref={field}
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={current ? `${current.name}, ${current.place}. Find anything` : "Find anything"}
                  onClick={() => onOpenChange(true)}
                  className="flex size-full items-center gap-2 rounded-xl px-3 text-sm outline-none hover:bg-accent"
                >
                  {current ? (
                    <>
                      <span className="truncate text-muted-foreground max-md:hidden">{current.place}</span>
                      <span aria-hidden="true" className="text-quiet-foreground max-md:hidden">/</span>
                      <span className="truncate">{current.name}</span>
                    </>
                  ) : (
                    <>
                      <SearchIcon className="size-4 text-muted-foreground" />
                      <span className="truncate text-muted-foreground">{section && !home ? section.name : "Find anything"}</span>
                    </>
                  )}
                  <span aria-hidden="true" className="ml-auto text-xs text-muted-foreground pointer-coarse:hidden">{shortcut}</span>
                </button>
              )}
            </div>

            {open ? (
              <Tip label="Close">
                <Button variant="ghost" size="icon" aria-label="Close" className={square} onClick={() => onOpenChange(false)}>
                  <CloseIcon />
                </Button>
              </Tip>
            ) : (
              <>
                {home && (
                  <Button nativeButton={false} render={<Link href="/get-started" />} className="mx-1 h-9 rounded-xl px-3.5">
                    Get started
                  </Button>
                )}
                {onInspector && (
                  <Tip label={inspector ? "Hide the inspector" : "Show the inspector"}>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Inspector"
                      aria-pressed={inspector}
                      className={cn(square, "max-lg:hidden", inspector && "bg-selected")}
                      onClick={() => onInspector(!inspector)}
                    >
                      <SlidersIcon />
                    </Button>
                  </Tip>
                )}
                {prev && next && (
                  <div className="flex max-md:hidden">
                    <Tip label={prev.name}>
                      <Button variant="ghost" size="icon" aria-label={`Previous, ${prev.name}`} className={square} nativeButton={false} render={<Link href={prev.href} />}>
                        <ArrowLeftIcon />
                      </Button>
                    </Tip>
                    <Tip label={next.name}>
                      <Button variant="ghost" size="icon" aria-label={`Next, ${next.name}`} className={square} nativeButton={false} render={<Link href={next.href} />}>
                        <ArrowRightIcon />
                      </Button>
                    </Tip>
                  </div>
                )}
                <ThemeToggle className={square} />
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}

export { SystemBar }
