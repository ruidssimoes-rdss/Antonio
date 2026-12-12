"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon, ChevronRightIcon, GridViewIcon, SlidersIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CornerFold } from "@/components/ui/corner-fold"
import { PageGrid, pageGridLabels } from "@/components/ui/page-grid"
import { PageStrip, pageStripLabels, pagesShown, type PagedPage } from "@/components/ui/page-strip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/components/ui/toolbar"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Paged Reader: a read made of numbered pages (a chapter, a lesson, a
// manual, a policy), calm like paper. It fills the box it is given: a whole
// window with the app's few controls in its corners, or App Shell's panel
// (contentAlign "fill"). A quiet ground with 16 of room all round, the
// pages on it as paper, and the folio on the ground under them.
//
// Three views. spread: two facing pages on one sheet, a thin rule down the
// middle that stops short of the edges, even pages on the left and page 1
// alone on the right. single: one sheet centred at 720. continuous: every
// page in one scroll straight on the ground, no sheet, a break with the
// number between pages; the current page is the one that fills most of the
// view. Unless the person picked a view, the width decides: a spread from
// 1000 wide, one page below; never a spread where its pages would be under
// 440 each, and never on a phone (under 768). onShownViewChange says
// which view shows, for the Options popover.
//
// A sheet: no border, the page colour on the ground (the card colour in
// Night), corners 6. A page: the body at António's reading step, 13 on 20,
// 36 of margin (20 on a phone), and the page's foot: the number quiet in
// the outer bottom corner, the turn buttons on the page itself (previous at
// the bottom left, next at the bottom right; in a spread, previous on the
// left page and next on the right), 44 square on a phone. No running head unless renderHead gives one. A long page
// scrolls on its own; its number stays pinned. With onMarkedChange each page
// has a Corner Fold on its outer top corner.
//
// The folio, on the ground under the pages and as wide as them: the current
// page's group quiet on the left, the Page Strip in the middle, the count
// in Geist Mono on the right with an app slot before it. The strip shows
// its numbers; its back and next buttons only with turnOn "folio", in one
// scroll and over the grid, where no page foot shows.
//
// Turning: the Left and Right arrows (outside fields and menus), a swipe on
// touch, the buttons on the page and the strip. A spread turns two pages. No page
// motion: the new pages cross fade over the old in 150ms, so the switch is
// soft and the ground never shows between them; at once with reduced motion.
// Focus goes to the new page's heading, its number is announced, and each
// page starts at its top. With grid on, Page Grid stands in place of the
// pages; picking a page or Escape closes it.
//
// PagedReaderOptions is the tools button: an icon button (icons at full ink) with
// a Popover, the view as a Segmented Control, then the app's own rows.
// PagedReaderGridButton opens and closes the grid beside it.

type PagedReaderView = "spread" | "single" | "continuous"

const pagedReaderLabels = {
  ...pageStripLabels,
  ...pageGridLabels,
  // {n} the page, {a} and {b} a spread's two pages, {total} the count.
  count: "Page {n} of {total}",
  countSpread: "Pages {a} and {b} of {total}",
  short: "Page {n}",
  shortSpread: "Pages {a} and {b}",
  previous: "Previous page",
  next: "Next page",
  // The next button's text: {title} the next page's title.
  nextTitle: "Next: {title}",
  fold: "Fold the corner of page {n}",
  unfold: "Unfold the corner of page {n}",
  foldTip: "Fold the corner",
  // The folio's name for screen readers.
  folio: "Pages",
  // How far through the read, under the pages in focus.
  progress: "Read so far",
}

type PagedReaderLabels = typeof pagedReaderLabels

const viewLabels = { view: "View", spread: "Book", single: "Page", continuous: "Continuous", options: "Options" }
type PagedReaderOptionsLabels = typeof viewLabels

function fillLabel(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""))
}

// Keys belong to what has focus when it is a field, a menu or a control
// that moves with arrows itself.
function keysTaken(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  return Boolean(
    target.closest(
      "input, textarea, select, [role=menu], [role=listbox], [role=slider], [role=tablist], [role=radiogroup], [role=dialog], [data-slot=segmented-control], [data-slot=page-grid]"
    )
  )
}

// Widths, the panel's own: a spread needs two 440 pages, 12 between and 12
// round them; it is the default from 1000; a phone is under 768.
const spreadFits = 2 * 440 + 32
const spreadDefault = 1000
const phoneBelow = 768

function useOwnWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = React.useState<number | null>(null)
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return width
}

function PageFrame({
  page,
  number,
  side,
  head,
  flow = false,
  ghost = false,
  joined = false,
  fill = false,
  fold,
  previous,
  next,
  children,
}: {
  page: PagedPage
  number: number
  // The turn buttons on the page's foot: previous at the bottom left, next
  // at the bottom right, beside the number in the outer corner.
  previous?: React.ReactNode
  next?: React.ReactNode
  side: "left" | "right"
  head?: React.ReactNode
  // continuous: the page is as tall as its content, and the break carries its number.
  flow?: boolean
  // A copy drawn only for a turn's motion: not a page to find or focus.
  ghost?: boolean
  // One half of a spread's sheet: square on the inner edge.
  joined?: boolean
  // The body fills the page and does not scroll (a flow's window).
  fill?: boolean
  fold?: React.ReactNode
  children: React.ReactNode
}) {
  const align = side === "left" ? "text-left" : "text-right"
  // A long page scrolls on its own: while more of it sits below, its foot
  // fades over one line (20), so a line cut by the edge never shows half.
  const body = React.useRef<HTMLDivElement>(null)
  const scrolls = !flow && !fill
  const [more, setMore] = React.useState(false)
  React.useLayoutEffect(() => {
    const element = body.current
    if (!scrolls || !element) return
    const measure = () => setMore(element.scrollHeight - element.scrollTop - element.clientHeight > 1)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    for (const child of element.children) observer.observe(child)
    element.addEventListener("scroll", measure, { passive: true })
    return () => {
      observer.disconnect()
      element.removeEventListener("scroll", measure)
    }
  }, [scrolls])
  const footFade = "linear-gradient(to bottom, var(--foreground) calc(100% - 20px), transparent)"
  return (
    <section
      data-slot={ghost ? "paged-reader-ghost" : "paged-reader-page"}
      data-id={page.id}
      data-side={side}
      aria-label={ghost ? undefined : page.title}
      tabIndex={ghost ? undefined : -1}
      className={cn(
        "relative flex min-w-0 flex-col text-foreground outline-none",
        flow ? "w-full" : "min-h-0 flex-1 bg-background dark:bg-card",
        !flow && (joined ? (side === "left" ? "rounded-s-md" : "rounded-e-md") : "rounded-md"),
        ghost && "h-full"
      )}
    >
      {fold}
      <div
        ref={body}
        data-more={scrolls && more ? "" : undefined}
        style={scrolls && more ? { maskImage: footFade, WebkitMaskImage: footFade } : undefined}
        className={cn(
          "flex flex-col",
          flow ? "" : "px-5 pt-8 @3xl/paged-reader:px-9 @3xl/paged-reader:pt-9",
          // A page scrolls up and down; a sideways stroke turns it (a swipe).
          flow ? "py-2" : fill ? "min-h-0 flex-1 touch-pan-y overflow-hidden" : "min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain pb-4"
        )}
      >
        {head && (
          <div
            className={cn(
              "mb-6 truncate text-xs text-quiet-foreground",
              align,
              // Clear of the Corner Fold where the page's padding is narrower than it.
              fold && (side === "left" ? "@max-3xl/paged-reader:pl-5" : "@max-3xl/paged-reader:pr-5")
            )}
          >
            {head}
          </div>
        )}
        <div className={cn("text-reading", fill && "h-full")}>{children}</div>
      </div>
      {!flow && (previous || next) ? (
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 px-3 pb-2 @3xl/paged-reader:h-16 @3xl/paged-reader:px-7 @3xl/paged-reader:pb-4">
          <div className="flex items-center gap-1">
            {previous}
            {side === "left" && <span aria-hidden="true" className="px-1 text-xs text-quiet-foreground tabular-nums">{number}</span>}
          </div>
          <div className="flex items-center gap-1">
            {side === "right" && <span aria-hidden="true" className="px-1 text-xs text-quiet-foreground tabular-nums">{number}</span>}
            {next}
          </div>
        </div>
      ) : !flow ? (
        <div aria-hidden="true" className={cn("shrink-0 px-5 pt-3 pb-5 text-xs text-quiet-foreground tabular-nums @3xl/paged-reader:px-9 @3xl/paged-reader:pb-9", align)}>
          {number}
        </div>
      ) : null}
    </section>
  )
}

// The room between a flow's columns, unseen: each page shows one column.
const flowGap = 64

// A heading of a flow and the page (id) it starts on: the read's outline.
type PagedOutline = { title: string; level: 1 | 2; page: string }[]

type FlowCut = { count: number; heads: { title?: string; group?: string }[]; outline: PagedOutline; size: { w: number; h: number } }

// One page's window onto a flow: the whole flow laid in columns as wide and
// as tall as the page body, moved so this page's column shows. With onCut
// it also counts the columns and finds the headings on each (h1 sets the
// group, h1 or h2 the title), for the pages.
function FlowWindow({ index, onCut, children }: { index: number; onCut?: (cut: FlowCut) => void; children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null)
  const strip = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState<{ w: number; h: number } | null>(null)
  React.useLayoutEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setSize({ w: Math.floor(entry.contentRect.width), h: Math.floor(entry.contentRect.height) }))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const latestCut = React.useRef(onCut)
  React.useEffect(() => {
    latestCut.current = onCut
  })
  React.useLayoutEffect(() => {
    const element = strip.current
    if (!size || !element || !latestCut.current) return
    const cut = () => {
      // A page already gone measures nothing: the fonts can be ready after it left.
      if (!element.isConnected) return
      const step = size.w + flowGap
      const count = Math.max(1, Math.round((element.scrollWidth + flowGap) / step))
      // Where each heading's first line sits, read on screen: offsetLeft can
      // name the column its box starts in, a line before the heading shows.
      const origin = element.getBoundingClientRect().left
      const scale = element.getBoundingClientRect().width / element.offsetWidth || 1
      const marks = [...element.querySelectorAll<HTMLElement>("h1, h2")].map((heading) => ({
        at: Math.max(0, Math.floor(((heading.getClientRects()[0]?.left ?? origin) - origin) / scale / step + 0.01)),
        level: heading.tagName,
        text: heading.textContent?.trim() ?? "",
      }))
      const heads: FlowCut["heads"] = []
      let title: string | undefined
      let group: string | undefined
      // A page is named by the first heading on it, or else the last one before it.
      let lastSeen: string | undefined
      for (let at = 0; at < count; at++) {
        title = undefined
        for (const mark of marks) {
          if (mark.at !== at) continue
          if (mark.level === "H1") group = mark.text
          title ??= mark.text
          lastSeen = mark.text
        }
        heads.push({ title: title ?? lastBefore(at), group })
      }
      function lastBefore(at: number) {
        return [...marks].reverse().find((mark) => mark.at < at)?.text ?? lastSeen
      }
      const outline: PagedOutline = marks.map((mark) => ({ title: mark.text, level: mark.level === "H1" ? 1 : 2, page: String(Math.min(count, mark.at + 1)) }))
      latestCut.current?.({ count, heads, outline, size })
    }
    cut()
    // Fonts and images change the cut as they load.
    const observer = new ResizeObserver(cut)
    observer.observe(element)
    document.fonts?.ready.then(cut)
    return () => observer.disconnect()
  }, [size, children])
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden">
      {size && (
        <div
          ref={strip}
          className="relative"
          style={{ height: size.h, width: size.w, columnWidth: size.w, columnGap: flowGap, columnFill: "auto", transform: `translateX(${-index * (size.w + flowGap)}px)` }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

// A flow page drawn small for Page Grid: the page's window at the size the
// pages were cut at, scaled down to the thumbnail's width.
function FlowThumb({ index, size, children }: { index: number; size: { w: number; h: number }; children: React.ReactNode }) {
  const [scale, setScale] = React.useState(0)
  const box = React.useRef<HTMLDivElement>(null)
  const inset = 48
  React.useLayoutEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / (size.w + inset * 2)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [size.w])
  return (
    <div ref={box} aria-hidden inert className="pointer-events-none absolute inset-0 overflow-hidden text-reading text-muted-foreground">
      {scale > 0 && (
        <div className="origin-top-left" style={{ width: size.w + inset * 2, height: size.h + inset * 2, padding: inset, transform: `scale(${scale})` }}>
          <FlowWindow index={index}>{children}</FlowWindow>
        </div>
      )}
    </div>
  )
}

function PagedReader({
  pages: pagesGiven = [],
  flow,
  spreadStart: spreadStartSet,
  marked,
  onFlowPages,
  page,
  onPageChange,
  view: viewPicked,
  onShownViewChange,
  renderPage,
  renderHead,
  grid = false,
  onGridChange,
  renderThumb,
  onMarkedChange,
  foldShortcut,
  folioSlot,
  folio: folioLook = "bar",
  turnOn = "page",
  folioStart,
  focus = false,
  labels: labelsSet,
  className,
}: {
  // The pages, each drawn by renderPage. Not needed with flow.
  pages?: PagedPage[]
  // The read as one flow (Prose, tables, any blocks): the reader cuts it
  // into pages that fit, as a book does. Pages are then "1", "2" and on; a
  // page's title is the last h1 or h2 on or before it, its group the last h1.
  flow?: React.ReactNode
  // Where page 1 sits in a spread: alone on the right, as in a book
  // (default), or on the left so the read opens on a full spread (default
  // with flow).
  spreadStart?: "right" | "left"
  // With flow: the folded pages' ids.
  marked?: string[]
  // With flow: the pages as cut, and each heading with the page it starts
  // on, each time the cut changes (for a contents list).
  onFlowPages?: (pages: PagedPage[], outline: PagedOutline) => void
  // The current page's id; in a spread, either of its two pages.
  page: string
  onPageChange: (id: string) => void
  // The view the person picked; unless set the panel's width decides.
  view?: PagedReaderView
  // The view that shows, and whether a spread fits: for the Options popover.
  onShownViewChange?: (view: PagedReaderView, spreadFits: boolean) => void
  // A page's body. Not needed with flow.
  renderPage?: (id: string) => React.ReactNode
  // A page's running head; none unless set.
  renderHead?: (id: string, side: "left" | "right") => React.ReactNode
  // Page Grid in place of the pages.
  grid?: boolean
  onGridChange?: (grid: boolean) => void
  // Page Grid's thumbnails.
  renderThumb?: (id: string) => React.ReactNode
  // Gives each page a Corner Fold; marked comes from the pages.
  onMarkedChange?: (id: string, marked: boolean) => void
  // A key that folds the current page (in a spread, the right-hand one).
  foldShortcut?: string
  // The app's own control beside the count (a menu of the marked pages).
  // In the toolbar folio: the controls after the turning group.
  folioSlot?: React.ReactNode
  // Where the turn buttons sit: on the page's foot (default), previous at
  // the bottom left and next at the bottom right; or in the folio.
  turnOn?: "page" | "folio"
  // "bar": the folio across the foot (chapter, strip, count). "toolbar": the
  // folio as one Toolbar floating at the foot, with the app's controls in it.
  folio?: "bar" | "toolbar"
  // In the toolbar folio: the controls before the turning group (search).
  folioStart?: React.ReactNode
  // Only the pages: the folio fades out, a hairline under the pages shows
  // how far the read is. Moving the pointer, a tap or a key brings the
  // folio back for a moment.
  focus?: boolean
  labels?: Partial<PagedReaderLabels>
  className?: string
}) {
  const labels = { ...pagedReaderLabels, ...labelsSet }
  const root = React.useRef<HTMLDivElement>(null)
  const width = useOwnWidth(root)
  const phone = width !== null && width < phoneBelow
  // Focus: the folio shows for a moment after the pointer moves, a tap or a
  // key, and while the pointer or the keyboard is in it.
  const [awake, setAwake] = React.useState(false)
  const sleep = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const wake = React.useCallback(() => {
    setAwake(true)
    const later = () => {
      const folioNow = root.current?.querySelector("[data-slot=paged-reader-folio]")
      if (folioNow && (folioNow.matches(":hover") || folioNow.contains(document.activeElement))) sleep.current = setTimeout(later, 2400)
      else setAwake(false)
    }
    if (sleep.current) clearTimeout(sleep.current)
    sleep.current = setTimeout(later, 2400)
  }, [])
  React.useEffect(() => () => {
    if (sleep.current) clearTimeout(sleep.current)
  }, [])
  const fits = width !== null && width >= spreadFits
  const wanted = viewPicked ?? (width !== null && width >= spreadDefault ? "spread" : "single")
  // Only a spread needs the room: a phone or a narrow panel gets one page
  // instead. Continuous and single show at any width.
  const view: PagedReaderView = wanted === "spread" && (phone || !fits) ? "single" : wanted
  const spread = view === "spread"

  const latestShown = React.useRef(onShownViewChange)
  React.useEffect(() => {
    latestShown.current = onShownViewChange
  })
  React.useEffect(() => {
    if (width !== null) latestShown.current?.(view, fits && !phone)
  }, [view, fits, phone, width])

  // flow: the cut, from the first page window that measures.
  const [cut, setCut] = React.useState<FlowCut>({ count: 1, heads: [], outline: [], size: { w: 0, h: 0 } })
  const takeCut = React.useCallback((next: FlowCut) => {
    setCut((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next))
  }, [])
  const flowPages = React.useMemo<PagedPage[]>(
    () =>
      Array.from({ length: cut.count }, (_, at) => ({
        id: String(at + 1),
        title: cut.heads[at]?.title ?? String(at + 1),
        group: cut.heads[at]?.group,
        marked: marked?.includes(String(at + 1)),
      })),
    [cut, marked]
  )
  const pages = flow === undefined ? pagesGiven : flowPages
  const spreadStart = spreadStartSet ?? (flow === undefined ? "right" : "left")
  const latestFlowPages = React.useRef(onFlowPages)
  React.useEffect(() => {
    latestFlowPages.current = onFlowPages
  })
  React.useEffect(() => {
    if (flow !== undefined) latestFlowPages.current?.(flowPages, cut.outline)
  }, [flow, flowPages, cut.outline])
  const bodyOf = (at: number, measure: boolean) =>
    flow === undefined ? (
      renderPage?.(pages[at].id)
    ) : (
      <FlowWindow index={at} onCut={measure ? takeCut : undefined}>
        {flow}
      </FlowWindow>
    )

  const total = pages.length
  const index = Math.max(0, pages.findIndex((each) => each.id === page))
  const shown = pagesShown(index, total, spread, spreadStart)
  const first = shown[0]
  const last = shown[shown.length - 1]
  const previousShown = first > 0 ? pagesShown(first - 1, total, spread, spreadStart) : []
  const nextShown = last < total - 1 ? pagesShown(last + 1, total, spread, spreadStart) : []

  const countOf = (indexes: number[], long: boolean) =>
    indexes.length === 2
      ? fillLabel(long ? labels.countSpread : labels.shortSpread, { a: indexes[0] + 1, b: indexes[1] + 1, total })
      : fillLabel(long ? labels.count : labels.short, { n: (indexes[0] ?? 0) + 1, total })
  const count = countOf(shown, true)

  // The pages a turn leaves, kept under the new ones while they fade in
  // (kept from the render before, as React's docs do it).
  const shownKey = shown.join("-")
  const [turned, setTurned] = React.useState<{ key: string; shown: number[]; view: PagedReaderView; from: number[] | null; id: number }>({
    key: shownKey,
    shown,
    view,
    from: null,
    id: 0,
  })
  if (turned.key !== shownKey || turned.view !== view) {
    const fading = turned.view === view && !grid && width !== null
    setTurned({ key: shownKey, shown, view, from: fading ? turned.shown : null, id: turned.id + 1 })
  }
  const turning = turned.key === shownKey ? turned.from : null
  // Whether to move focus to the new page (a turn the person made, not the first paint).
  const focusAfter = React.useRef(false)
  // The last turn was a swipe, not a key or a button.
  const bySwipe = React.useRef(false)
  // continuous: a page change that came from scrolling does not scroll back.
  const fromScroll = React.useRef<string | null>(null)
  // continuous: while the reader scrolls to a page itself, the scroll does not pick the page.
  const scrollingTo = React.useRef(false)
  const pagesArea = React.useRef<HTMLDivElement>(null)

  const turnTo = (target: number) => {
    if (target < 0 || target >= total) return
    focusAfter.current = true
    fromScroll.current = null
    onPageChange(pages[target].id)
  }
  const goPrevious = () => previousShown.length && turnTo(previousShown[0])
  const goNext = () => nextShown.length && turnTo(nextShown[0])

  // The arrows, anywhere outside fields and menus, while the pages show.
  // The turn buttons on a page's foot: quiet, ink on hover, 44 on a phone.
  const onPage = turnOn === "page"
  const turnButton = (way: "previous" | "next") => {
    const can = way === "previous" ? previousShown.length > 0 : nextShown.length > 0
    // The first or last page keeps the button's room, so its number sits on
    // the same line as the facing page's.
    if (!can) return <span aria-hidden="true" className="size-6 max-sm:size-11" />
    const label = way === "previous" ? labels.previous : fillLabel(labels.nextTitle, { title: pages[nextShown[0]].title })
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        data-slot={`paged-reader-${way}`}
        className="icons-ink text-muted-foreground hover:text-foreground max-sm:size-11"
        aria-label={label}
        onClick={way === "previous" ? goPrevious : goNext}
      >
        {way === "previous" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
      </Button>
    )
  }

  const latestTurn = React.useRef({ goPrevious, goNext })
  React.useEffect(() => {
    latestTurn.current = { goPrevious, goNext }
  })
  React.useEffect(() => {
    if (grid) return
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      if (keysTaken(event.target)) return
      event.preventDefault()
      if (event.key === "ArrowLeft") latestTurn.current.goPrevious()
      else latestTurn.current.goNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [grid])

  // After a turn (once its motion ends): focus the new page's heading (or the page), without a scroll jump.
  React.useEffect(() => {
    if (!focusAfter.current || grid || turning) return
    focusAfter.current = false
    const area = pagesArea.current
    const section = area?.querySelector<HTMLElement>(`[data-slot=paged-reader-page][data-id="${pages[first]?.id}"]`)
    if (!section) return
    const heading = section.querySelector<HTMLElement>("h1, h2, h3, h4")
    const target = heading ?? section
    if (heading && !heading.hasAttribute("tabindex")) heading.tabIndex = -1
    // After a swipe, focus moves without the ring.
    target.focus({ preventScroll: view !== "continuous", focusVisible: !bySwipe.current } as FocusOptions)
    bySwipe.current = false
  }, [shownKey, grid, first, pages, view, turning])

  // The cross fade: the new pages from clear to solid over the old, 150 on
  // the even curve; with reduced motion it ends at once.
  const fresh = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    if (!turned.from) return
    const element = fresh.current
    const finish = () => setTurned((now) => (now.id === turned.id ? { ...now, from: null } : now))
    if (!element || prefersReducedMotion(element)) {
      finish()
      return
    }
    const style = getComputedStyle(element)
    const value = style.getPropertyValue("--duration-quick").trim()
    const number = parseFloat(value)
    const animation = element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: Number.isNaN(number) ? 150 : value.endsWith("ms") ? number : number * 1000,
      easing: style.getPropertyValue("--ease-even").trim() || "ease-out",
      fill: "both",
    })
    animation.onfinish = finish
    return () => animation.cancel()
  }, [turned.id, turned.from])

  // continuous: bring the current page into view when it changed from outside,
  // and when a reader laid out hidden (no width) comes into view.
  const laidOut = width !== null && width > 0
  React.useEffect(() => {
    if (view !== "continuous" || grid || !laidOut) return
    if (fromScroll.current === page) return
    const area = pagesArea.current
    const section = area?.querySelector<HTMLElement>(`[data-slot=paged-reader-page][data-id="${page}"]`)
    if (!area || !section) return
    scrollingTo.current = true
    const settle = () => {
      scrollingTo.current = false
      area.removeEventListener("scrollend", settle)
    }
    area.addEventListener("scrollend", settle)
    const fallback = window.setTimeout(settle, 800)
    area.scrollTo({ top: section.offsetTop - area.offsetTop - 12, behavior: prefersReducedMotion(area) ? "auto" : "smooth" })
    return () => {
      window.clearTimeout(fallback)
      settle()
    }
    // Only page changes and switching into continuous scroll; not each render.
  }, [page, view, grid, laidOut])

  // continuous: the current page is the one that fills most of the view.
  const onScroll = () => {
    const area = pagesArea.current
    if (!area || scrollingTo.current) return
    const box = area.getBoundingClientRect()
    let best: { id: string; seen: number } | null = null
    for (const section of area.querySelectorAll<HTMLElement>("[data-slot=paged-reader-page]")) {
      const rect = section.getBoundingClientRect()
      const seen = Math.min(rect.bottom, box.bottom) - Math.max(rect.top, box.top)
      if (!best || seen > best.seen) best = { id: section.dataset.id ?? "", seen }
    }
    if (best && best.id && best.id !== page) {
      fromScroll.current = best.id
      onPageChange(best.id)
    }
  }

  // Swipe on touch: a sideways stroke longer than 48 that is more across than down.
  const swipe = React.useRef<{ x: number; y: number } | null>(null)
  const swipeHandlers =
    view === "continuous"
      ? {}
      : {
          onPointerDown: (event: React.PointerEvent) => {
            if (event.pointerType !== "mouse") swipe.current = { x: event.clientX, y: event.clientY }
          },
          onPointerUp: (event: React.PointerEvent) => {
            const start = swipe.current
            swipe.current = null
            if (!start) return
            const dx = event.clientX - start.x
            const dy = event.clientY - start.y
            if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return
            bySwipe.current = true
            if (dx < 0) goNext()
            else goPrevious()
          },
          onPointerCancel: () => {
            swipe.current = null
          },
        }

  const foldFor = (at: number, side: "left" | "right", current: boolean) =>
    onMarkedChange && (
      <CornerFold
        side={side}
        folded={Boolean(pages[at].marked)}
        onFoldedChange={(marked) => onMarkedChange(pages[at].id, marked)}
        label={{ fold: fillLabel(labels.fold, { n: at + 1 }), unfold: fillLabel(labels.unfold, { n: at + 1 }) }}
        tooltip={labels.foldTip}
        shortcut={current ? foldShortcut : undefined}
      />
    )
  const headFor = (at: number, side: "left" | "right") => (renderHead ? renderHead(pages[at].id, side) : undefined)

  // A spread's sides: page 1 alone sits on the right, the last page alone on the left.
  const sideOf = (at: number): "left" | "right" => (spread && (at + (spreadStart === "left" ? 0 : 1)) % 2 === 0 ? "left" : "right")
  const foldTarget = spread ? last : first

  let body: React.ReactNode = null
  if (width !== null && total > 0) {
    if (grid) {
      body = (
        <PageGrid
          pages={pages}
          page={page}
          spread={spread}
          spreadStart={spreadStart}
          renderThumb={renderThumb ?? (flow !== undefined && cut.size.w > 0 ? (id) => <FlowThumb index={Number(id) - 1} size={cut.size}>{flow}</FlowThumb> : undefined)}
          labels={labels}
          onClose={() => {
            focusAfter.current = true
            onGridChange?.(false)
          }}
          onPageChange={(id) => {
            focusAfter.current = true
            onGridChange?.(false)
            onPageChange(id)
          }}
        />
      )
    } else if (view === "continuous" && flow !== undefined) {
      // A flow in one scroll: the page is how far down the reader is.
      body = (
        <div
          ref={pagesArea}
          onScroll={(event) => {
            const area = event.currentTarget
            const room = area.scrollHeight - area.clientHeight
            const at = room > 0 ? Math.min(total - 1, Math.floor((area.scrollTop / room) * total)) : 0
            if (pages[at] && pages[at].id !== page) {
              fromScroll.current = pages[at].id
              onPageChange(pages[at].id)
            }
          }}
          className="-mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4"
        >
          <div className="mx-auto w-full max-w-160 py-10 text-reading">{flow}</div>
        </div>
      )
    } else if (view === "continuous") {
      body = (
        <div ref={pagesArea} onScroll={onScroll} className="-mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4">
          <div className="mx-auto flex w-full max-w-160 flex-col py-6">
            {pages.map((each, at) => (
              <React.Fragment key={each.id}>
                {at > 0 && (
                  <div aria-hidden="true" className="flex items-center gap-3 py-8 text-xs text-quiet-foreground tabular-nums">
                    <span className="h-px flex-1 bg-border" />
                    {at + 1}
                    <span className="h-px flex-1 bg-border" />
                  </div>
                )}
                <PageFrame page={each} number={at + 1} side="right" head={headFor(at, "right")} flow fold={foldFor(at, "right", at === index)}>
                  {renderPage?.(each.id)}
                </PageFrame>
              </React.Fragment>
            ))}
          </div>
        </div>
      )
    } else {
      // A spread's two places: the left page and the right page of these indexes.
      const sidesOf = (indexes: number[]) => ({
        left: indexes.find((at) => sideOf(at) === "left"),
        right: indexes.find((at) => sideOf(at) === "right"),
      })
      // A page that is gone (a flow cut again shorter while the old pages fade) draws as nothing.
      const frame = (at: number | undefined, ghost: boolean) =>
        at === undefined || !pages[at] ? (
          <div aria-hidden="true" className="min-w-0 flex-1" />
        ) : (
          <PageFrame key={pages[at].id} page={pages[at]} number={at + 1} side={sideOf(at)} head={headFor(at, sideOf(at))} ghost={ghost} joined={spread} fill={flow !== undefined} fold={foldFor(at, sideOf(at), !ghost && at === foldTarget)}
            previous={onPage && (!spread || sideOf(at) === "left") ? turnButton("previous") : undefined}
            next={onPage && (!spread || sideOf(at) === "right") ? turnButton("next") : undefined}
          >
            {bodyOf(at, !ghost && at === shown[0])}
          </PageFrame>
        )
      // A spread's empty half (page 1 alone, the last page alone): still paper.
      const blank = (side: "left" | "right") => (
        <div aria-hidden="true" className={cn("min-w-0 flex-1 bg-background dark:bg-card", side === "left" ? "rounded-s-md" : "rounded-e-md")} />
      )
      // A row of pages: a spread's left and right, or one page at the reading width.
      const row = (left: number | undefined, right: number | undefined, ghost: boolean, extra?: string) => (
        <div aria-hidden={ghost || undefined} inert={ghost || undefined} className={cn("relative flex h-full min-h-0 w-full", !spread && "mx-auto max-w-180", extra)}>
          {spread ? (
            <>
              {left === undefined ? blank("left") : frame(left, ghost)}
              <span aria-hidden="true" className="absolute inset-y-9 left-1/2 z-10 w-px bg-border" />
              {right === undefined ? blank("right") : frame(right, ghost)}
            </>
          ) : (
            frame(left ?? right, ghost)
          )}
        </div>
      )
      const now = sidesOf(shown)
      let pagesShownNow: React.ReactNode
      if (!turning) {
        pagesShownNow = (
          <div key={shownKey} className="flex h-full min-h-0 w-full">
            {row(now.left, now.right, false)}
          </div>
        )
      } else {
        // The old pages stay; the new ones fade in over them, so nothing blinks.
        const was = sidesOf(turning)
        pagesShownNow = (
          <div className="relative h-full w-full">
            {row(was.left, was.right, true)}
            <div ref={fresh} className="absolute inset-0 flex">
              {row(now.left, now.right, false)}
            </div>
          </div>
        )
      }
      body = (
        <div ref={pagesArea} {...swipeHandlers} className="flex min-h-0 flex-1 touch-pan-y justify-center">
          {pagesShownNow}
        </div>
      )
    }
  }

  const strip = (
    <PageStrip pages={pages} page={page} spread={spread} spreadStart={spreadStart} onPageChange={(id) => turnTo(pages.findIndex((each) => each.id === id))} buttons={!onPage || view === "continuous" || grid} labels={labels} />
  )

  const turnGroup = (
    <>
      {!phone && <div className="ms-1 flex min-w-0 justify-center overflow-hidden">{strip}</div>}
      <span className="ms-2 me-2 font-mono text-xs whitespace-nowrap text-quiet-foreground tabular-nums" aria-hidden="true">
        {(last ?? first) + 1} / {total}
      </span>
    </>
  )
  const folio =
    width === null ? null : folioLook === "toolbar" ? (
      <div
        data-slot="paged-reader-folio"
        data-hidden={(focus && !awake) || undefined}
        className="pointer-events-none absolute inset-x-0 bottom-3 z-60 flex justify-center px-3 transition-opacity duration-move ease-even data-hidden:opacity-0 motion-reduce:transition-none"
      >
        <Toolbar aria-label={labels.folio} className="pointer-events-auto max-w-full in-data-hidden:pointer-events-none">
          {folioStart && (
            <>
              <ToolbarGroup>{folioStart}</ToolbarGroup>
              <ToolbarSeparator />
            </>
          )}
          <ToolbarGroup className="min-w-0">{turnGroup}</ToolbarGroup>
          {folioSlot && (
            <>
              <ToolbarSeparator />
              <ToolbarGroup>{folioSlot}</ToolbarGroup>
            </>
          )}
        </Toolbar>
      </div>
    ) : (
      <nav
        aria-label={labels.folio}
        data-slot="paged-reader-folio"
        className={cn("mx-auto flex h-12 w-full shrink-0 items-center gap-3", view === "single" && "max-w-180", view === "continuous" && "max-w-160")}
      >
        <span className="min-w-0 flex-1 truncate text-xs text-quiet-foreground max-sm:hidden">{pages[first]?.group}</span>
        <div className="flex min-w-0 items-center gap-1 max-sm:flex-1">
          <div className="flex min-w-0 flex-1 justify-center overflow-hidden">{strip}</div>
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-sm:flex-none">
          {folioSlot}
          <span className="font-mono text-xs whitespace-nowrap text-quiet-foreground tabular-nums">{phone ? `${(shown[0] ?? 0) + 1}/${total}` : count}</span>
        </div>
      </nav>
    )

  return (
    <div
      ref={root}
      data-slot="paged-reader"
      data-view={view}
      data-folio={folioLook}
      data-focus={focus || undefined}
      onPointerMove={focus ? (event) => event.pointerType === "mouse" && wake() : undefined}
      onPointerDown={focus ? wake : undefined}
      onKeyDown={focus ? wake : undefined}
      className={cn(
        "@container/paged-reader relative flex h-full min-h-0 w-full flex-1 flex-col bg-(--corner-fold-backdrop) px-4 pt-4 data-[folio=toolbar]:pb-16 data-focus:pb-4 [--corner-fold-backdrop:color-mix(in_oklab,var(--muted)_60%,var(--background))] data-[view=continuous]:[--corner-fold-backdrop:var(--background)] dark:[--corner-fold-backdrop:var(--background)]",
        className
      )}
    >
      {flow !== undefined && (grid || view === "continuous") && (
        // Unseen: the flow cut as one page cuts it, so the count, the grid
        // and a contents list keep their pages while no page shows.
        <div aria-hidden inert className="pointer-events-none invisible absolute inset-x-4 top-4 bottom-12 mx-auto flex max-w-180 flex-col">
          <div className="min-h-0 flex-1 px-5 pt-8 pb-12 text-reading @3xl:px-9 @3xl:pt-9 @3xl:pb-14">
            <FlowWindow index={0} onCut={takeCut}>
              {flow}
            </FlowWindow>
          </div>
        </div>
      )}
      {body}
      {folio}
      {focus && width !== null && !grid && (
        <div
          role="progressbar"
          aria-label={labels.progress}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={(last ?? first) + 1}
          className="pointer-events-none absolute inset-x-4 bottom-1.5 h-0.5 overflow-hidden rounded-full bg-border"
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-move ease-even" style={{ width: `${(((last ?? first) + 1) / Math.max(1, total)) * 100}%` }} />
        </div>
      )}
      <div aria-live="polite" className="sr-only">
        {width !== null && !grid ? count : ""}
      </div>
    </div>
  )
}

function PagedReaderOptions({
  view,
  onViewChange,
  spreadFits = true,
  labels: labelsSet,
  inToolbar = false,
  children,
}: {
  // In a Toolbar (Paged Reader's toolbar folio): the trigger is one of its buttons.
  inToolbar?: boolean
  // The view that shows (Paged Reader's onShownViewChange).
  view: PagedReaderView
  onViewChange: (view: PagedReaderView) => void
  // Book is off where a spread does not fit.
  spreadFits?: boolean
  labels?: Partial<PagedReaderOptionsLabels>
  // The app's own rows, under the view.
  children?: React.ReactNode
}) {
  const labels = { ...viewLabels, ...labelsSet }
  return (
    <Popover>
      <PopoverTrigger
        render={
          inToolbar ? (
            <ToolbarButton size="icon" aria-label={labels.options} className="icons-ink">
              <SlidersIcon />
            </ToolbarButton>
          ) : (
            <Button variant="ghost" size="icon" aria-label={labels.options} className="icons-ink">
              <SlidersIcon />
            </Button>
          )
        }
      />
      <PopoverContent align="end" className="w-64">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">{labels.view}</span>
          <SegmentedControl value={view} onValueChange={(next) => onViewChange(next as PagedReaderView)} fullWidth aria-label={labels.view}>
            <SegmentedControlItem value="spread" disabled={!spreadFits}>
              {labels.spread}
            </SegmentedControlItem>
            <SegmentedControlItem value="single">{labels.single}</SegmentedControlItem>
            <SegmentedControlItem value="continuous">{labels.continuous}</SegmentedControlItem>
          </SegmentedControl>
        </div>
        {children}
      </PopoverContent>
    </Popover>
  )
}

function PagedReaderGridButton({
  pressed,
  onPressedChange,
  label = "All pages",
  inToolbar = false,
}: {
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  label?: string
  // In a Toolbar (Paged Reader's toolbar folio): one of its buttons.
  inToolbar?: boolean
}) {
  const props = { "aria-label": label, "aria-pressed": pressed, onClick: () => onPressedChange(!pressed), className: "icons-ink aria-pressed:bg-muted" }
  return inToolbar ? (
    <ToolbarButton size="icon" {...props}>
      <GridViewIcon />
    </ToolbarButton>
  ) : (
    <Button variant="ghost" size="icon" {...props}>
      <GridViewIcon />
    </Button>
  )
}

export { PagedReader, PagedReaderGridButton, PagedReaderOptions, pagedReaderLabels }
export type { PagedOutline, PagedReaderLabels, PagedReaderOptionsLabels, PagedReaderView }
