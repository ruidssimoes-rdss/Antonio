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
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Paged Reader: the main panel's body for a read made of numbered pages
// (a chapter, a manual, an onboarding, a policy). It fills App Shell's
// panel (contentAlign "fill"): a faint brand ground, grained, with 12 of room all
// round, the pages on it, and the folio pinned under them.
//
// Three views. spread: two facing pages, each its own card (radius 6, a 1px
// border), 12 apart, even pages on the left and page 1 alone on the right.
// single: one page centred at the reading width (640). continuous: every page
// in one scroll, a break with the number between pages; the current page is
// the one that fills most of the view. Unless the person picked a view, the
// panel's width decides: a spread from 1000 wide, one page below; never a
// spread where its pages would be under 440 each, and one page only on a
// phone (under 768). onShownViewChange says which view shows, for the
// Options popover.
//
// A page: the running head (left aligned on a left page, right aligned on
// a right one), the body at 13 on 18, and the page number in the outer
// bottom corner. A long page scrolls on its own; its number stays pinned.
// With onMarkedChange each page has a Corner Fold on its outer top corner.
//
// The folio, its own card 12 under the pages and as wide as them: the
// previous page on the left, the count centred with the Page Strip and an
// app slot beside it, the next page's title on an outline button on the
// right. On a phone it is a bottom bar with 44 buttons.
//
// Turning: the Left and Right arrows (outside fields and menus), a swipe on
// touch, the folio and the strip. A spread turns two pages. No page motion:
// the new pages cross fade over the old in 150ms, so the switch is soft and
// the ground never shows between them; at once with reduced motion. Focus
// goes to the new page's heading, its number is announced, and each page
// starts at its top. With grid on, Page Grid stands in place of the
// pages; picking a page or Escape closes it.
//
// PagedReaderOptions is the tools button for App Shell's stripActions: a
// Popover with the view as a Segmented Control, then the app's own rows.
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
const spreadFits = 2 * 440 + 12 + 24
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
  fold,
  children,
}: {
  page: PagedPage
  number: number
  side: "left" | "right"
  head?: React.ReactNode
  // continuous: the page is as tall as its content, and the break carries its number.
  flow?: boolean
  // A copy drawn only for a turn's motion: not a page to find or focus.
  ghost?: boolean
  fold?: React.ReactNode
  children: React.ReactNode
}) {
  const align = side === "left" ? "text-left" : "text-right"
  return (
    <section
      data-slot={ghost ? "paged-reader-ghost" : "paged-reader-page"}
      data-id={page.id}
      data-side={side}
      aria-label={ghost ? undefined : page.title}
      tabIndex={ghost ? undefined : -1}
      className={cn(
        "relative flex min-w-0 flex-col rounded-lg border border-border bg-card text-card-foreground outline-none",
        flow ? "w-full" : "min-h-0 flex-1",
        ghost && "h-full"
      )}
    >
      {fold}
      <div
        className={cn(
          "flex flex-col px-5 pt-5 @3xl/paged-reader:px-10 @3xl/paged-reader:pt-10",
          // A page scrolls up and down; a sideways stroke turns it (a swipe).
          flow ? "pb-5 @3xl/paged-reader:pb-10" : "min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain pb-4"
        )}
      >
        {head && (
          <div
            className={cn(
              "mb-4 truncate text-xs text-muted-foreground",
              align,
              // Clear of the Corner Fold where the page's padding is narrower than it.
              fold && (side === "left" ? "@max-3xl/paged-reader:pl-5" : "@max-3xl/paged-reader:pr-5")
            )}
          >
            {head}
          </div>
        )}
        <div className="text-sm leading-4.5">{children}</div>
      </div>
      {!flow && (
        <div aria-hidden="true" className={cn("shrink-0 px-5 pb-4 text-xs text-quiet-foreground tabular-nums @3xl/paged-reader:px-10 @3xl/paged-reader:pb-6", align)}>
          {number}
        </div>
      )}
    </section>
  )
}

function PagedReader({
  pages,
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
  labels: labelsSet,
  className,
}: {
  pages: PagedPage[]
  // The current page's id; in a spread, either of its two pages.
  page: string
  onPageChange: (id: string) => void
  // The view the person picked; unless set the panel's width decides.
  view?: PagedReaderView
  // The view that shows, and whether a spread fits: for the Options popover.
  onShownViewChange?: (view: PagedReaderView, spreadFits: boolean) => void
  // A page's body.
  renderPage: (id: string) => React.ReactNode
  // A page's running head; its group unless set.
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
  folioSlot?: React.ReactNode
  labels?: Partial<PagedReaderLabels>
  className?: string
}) {
  const labels = { ...pagedReaderLabels, ...labelsSet }
  const root = React.useRef<HTMLDivElement>(null)
  const width = useOwnWidth(root)
  const phone = width !== null && width < phoneBelow
  const [stripArea, setStripArea] = React.useState<HTMLDivElement | null>(null)
  const [stripRoom, setStripRoom] = React.useState<number | null>(null)
  React.useLayoutEffect(() => {
    if (!stripArea) return
    const observer = new ResizeObserver(([entry]) => setStripRoom(Math.round(entry.contentRect.width)))
    observer.observe(stripArea)
    return () => observer.disconnect()
  }, [stripArea])
  const fits = width !== null && width >= spreadFits
  const wanted = viewPicked ?? (width !== null && width >= spreadDefault ? "spread" : "single")
  const view: PagedReaderView = phone ? "single" : wanted === "spread" && !fits ? "single" : wanted
  const spread = view === "spread"

  const latestShown = React.useRef(onShownViewChange)
  React.useEffect(() => {
    latestShown.current = onShownViewChange
  })
  React.useEffect(() => {
    if (width !== null) latestShown.current?.(view, fits && !phone)
  }, [view, fits, phone, width])

  const total = pages.length
  const index = Math.max(0, pages.findIndex((each) => each.id === page))
  const shown = pagesShown(index, total, spread)
  const first = shown[0]
  const last = shown[shown.length - 1]
  const previousShown = first > 0 ? pagesShown(first - 1, total, spread) : []
  const nextShown = last < total - 1 ? pagesShown(last + 1, total, spread) : []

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

  // continuous: bring the current page into view when it changed from outside.
  React.useEffect(() => {
    if (view !== "continuous" || grid) return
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
  }, [page, view, grid])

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
  const headFor = (at: number, side: "left" | "right") => (renderHead ? renderHead(pages[at].id, side) : pages[at].group)

  // A spread's sides: page 1 alone sits on the right, the last page alone on the left.
  const sideOf = (at: number): "left" | "right" => (spread && (at + 1) % 2 === 0 ? "left" : "right")
  const foldTarget = spread ? last : first

  let body: React.ReactNode = null
  if (width !== null && total > 0) {
    if (grid) {
      body = (
        <PageGrid
          pages={pages}
          page={page}
          spread={spread}
          renderThumb={renderThumb}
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
    } else if (view === "continuous") {
      body = (
        <div ref={pagesArea} onScroll={onScroll} className="-mx-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3">
          <div className="mx-auto flex w-full max-w-160 flex-col">
            {pages.map((each, at) => (
              <React.Fragment key={each.id}>
                {at > 0 && (
                  <div aria-hidden="true" className="flex items-center gap-3 py-3 text-xs text-quiet-foreground tabular-nums">
                    <span className="h-px flex-1 bg-border" />
                    {at + 1}
                    <span className="h-px flex-1 bg-border" />
                  </div>
                )}
                <PageFrame page={each} number={at + 1} side="right" head={headFor(at, "right")} flow fold={foldFor(at, "right", at === index)}>
                  {renderPage(each.id)}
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
      const frame = (at: number | undefined, ghost: boolean) =>
        at === undefined ? (
          <div aria-hidden="true" className="min-w-0 flex-1" />
        ) : (
          <PageFrame key={pages[at].id} page={pages[at]} number={at + 1} side={sideOf(at)} head={headFor(at, sideOf(at))} ghost={ghost} fold={foldFor(at, sideOf(at), !ghost && at === foldTarget)}>
            {renderPage(pages[at].id)}
          </PageFrame>
        )
      // A row of pages: a spread's left and right, or one page at the reading width.
      const row = (left: number | undefined, right: number | undefined, ghost: boolean, extra?: string) => (
        <div aria-hidden={ghost || undefined} inert={ghost || undefined} className={cn("flex h-full min-h-0 w-full gap-3", !spread && "mx-auto max-w-160", extra)}>
          {spread ? (
            <>
              {frame(left, ghost)}
              {frame(right, ghost)}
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

  // On a phone the strip gets the room between the arrows and the app's
  // slot: a tick takes 8 (6 wide, 2 apart), so pages share ticks sooner on
  // a narrow screen and the strip never runs under its neighbours.
  const stripTicks = phone ? Math.min(24, Math.max(6, stripRoom === null ? 24 : Math.floor((stripRoom - 2) / 8))) : 40
  const strip = (
    <PageStrip pages={pages} page={page} spread={spread} onPageChange={(id) => turnTo(pages.findIndex((each) => each.id === id))} maxTicks={stripTicks} labels={labels} />
  )
  const nextTitle = nextShown.length ? fillLabel(labels.nextTitle, { title: pages[nextShown[0]].title }) : labels.next

  const folio =
    width === null ? null : phone ? (
      <nav aria-label={labels.folio} data-slot="paged-reader-folio" className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card p-1">
        <Button variant="ghost" className="size-11 p-0" aria-label={labels.previous} disabled={!previousShown.length} onClick={goPrevious}>
          <ChevronLeftIcon />
        </Button>
        <div ref={setStripArea} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <span className="text-xs tabular-nums">{count}</span>
          {strip}
        </div>
        {folioSlot}
        <Button variant="ghost" className="size-11 p-0" aria-label={nextTitle} disabled={!nextShown.length} onClick={goNext}>
          <ChevronRightIcon />
        </Button>
      </nav>
    ) : (
      <nav
        aria-label={labels.folio}
        data-slot="paged-reader-folio"
        className={cn(
          "mx-auto grid h-11 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-lg border border-border bg-card px-2",
          view === "spread" ? "w-full" : "w-full max-w-160"
        )}
      >
        <div className="flex min-w-0">
          {previousShown.length > 0 && (
            <Button variant="ghost" className="relative max-w-full min-w-0 shrink text-muted-foreground after:absolute after:-inset-2 pointer-fine:after:hidden" onClick={goPrevious} aria-label={labels.previous}>
              <ChevronLeftIcon data-icon="inline-start" />
              <span className="truncate font-normal">{countOf(previousShown, false)}</span>
            </Button>
          )}
        </div>
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-sm whitespace-nowrap tabular-nums">{count}</span>
          {strip}
          {folioSlot}
        </div>
        <div className="flex min-w-0 justify-end">
          {nextShown.length > 0 && (
            <Button variant="outline" className="relative max-w-full min-w-0 shrink after:absolute after:-inset-2 pointer-fine:after:hidden" onClick={goNext}>
              <span className="truncate">{nextTitle}</span>
              <ChevronRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>
      </nav>
    )

  return (
    <div
      ref={root}
      data-slot="paged-reader"
      data-view={view}
      className={cn(
        "@container/paged-reader flex h-full min-h-0 w-full flex-1 flex-col gap-3 bg-(--corner-fold-backdrop) bg-(image:--grain) p-3 [--corner-fold-backdrop:color-mix(in_oklab,var(--primary)_5%,var(--sheet))]",
        className
      )}
    >
      {body}
      {folio}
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
  children,
}: {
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
          <Button variant="outline" aria-label={labels.options} className="@max-3xl/app-shell:size-7 @max-3xl/app-shell:px-0">
            <SlidersIcon data-icon="inline-start" className="@max-3xl/app-shell:m-0" />
            <span className="@max-3xl/app-shell:sr-only">{labels.options}</span>
          </Button>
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
}: {
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  label?: string
}) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} aria-pressed={pressed} onClick={() => onPressedChange(!pressed)} className="aria-pressed:bg-muted">
      <GridViewIcon />
    </Button>
  )
}

export { PagedReader, PagedReaderGridButton, PagedReaderOptions, pagedReaderLabels }
export type { PagedReaderLabels, PagedReaderOptionsLabels, PagedReaderView }
