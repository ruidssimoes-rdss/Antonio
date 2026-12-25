"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons"

// Page Strip: where a paged read is, and the way through it. A pill on
// the muted fill: a back button (paper, raised like a slider thumb), five
// page numbers around the current one (the current in ink, its neighbours
// muted, the outer two quiet), and a next button filled in Primary. Numbers
// keep two digits under 100 (01, 13). In a spread both pages are one place
// ("08 09"). A marked page (a folded corner) has a small brand dot under its
// number. With onPageChange the numbers and buttons go to their page; the
// buttons say where they go. buttons={false} leaves the numbers only, for a
// reader whose turn buttons sit on its pages. Without it the strip is a picture, hidden from
// screen readers, with no buttons, only the numbers.
//
// The page model and the spread rule live here, so Paged Reader and Page
// Grid read the same pairs: page 1 stands alone on the right, then even
// pages sit on the left (2 and 3, 4 and 5). With spreadStart "left" the
// first spread is full: 1 and 2, then 3 and 4 (a read that opens on a spread).

type PagedPage = {
  id: string
  title: string
  // A heading the page sits under (a chapter), for running heads.
  group?: string
  done?: boolean
  // A folded corner.
  marked?: boolean
}

// The indexes (0 based) of the pages shown with page `index`: one page, or
// the spread it belongs to.
function pagesShown(index: number, total: number, spread: boolean, start: "right" | "left" = "right"): number[] {
  if (index < 0 || total === 0) return []
  if (!spread) return [index]
  const number = start === "left" ? index + 2 : index + 1
  if (start === "left") {
    const left = number % 2 === 0 ? number : number - 1
    return [left - 1, left].filter((n) => n >= 1 && n <= total).map((n) => n - 1)
  }
  const left = number % 2 === 0 ? number : number - 1
  return [left, left + 1].filter((n) => n >= 1 && n <= total).map((n) => n - 1)
}

const pageStripLabels = {
  // {n} the page's number, {title} its title.
  page: "Page {n} · {title}",
  done: "done",
  marked: "marked",
  // A grouped tick: {from} and {to} the first and last page under it.
  pages: "Pages {from} to {to}",
  // The back and next buttons.
  previous: "Previous page",
  next: "Next page",
}

type PageStripLabels = typeof pageStripLabels

function fillLabel(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""))
}

function PageStrip({
  pages,
  page,
  spread = false,
  spreadStart = "right",
  onPageChange,
  buttons = true,
  labels: labelsSet,
  className,
}: {
  pages: PagedPage[]
  // The current page's id.
  page: string
  // Two pages show at once: both are current.
  spread?: boolean
  // Where page 1 sits in a spread: alone on the right (a book) or on the left.
  spreadStart?: "right" | "left"
  // Makes the numbers and buttons go to their page.
  onPageChange?: (id: string) => void
  // Kept so callers that pass it still build: the strip shows five numbers.
  maxTicks?: number
  // The back and next buttons; false where the turn buttons live elsewhere
  // (on Paged Reader's pages), leaving the numbers.
  buttons?: boolean
  labels?: Partial<PageStripLabels>
  className?: string
}) {
  const labels = { ...pageStripLabels, ...labelsSet }
  const index = pages.findIndex((each) => each.id === page)
  const shown = pagesShown(index, pages.length, spread, spreadStart)
  return (
    <NumberStrip
      pages={pages}
      shown={shown}
      spread={spread}
      spreadStart={spreadStart}
      onPageChange={onPageChange}
      buttons={buttons}
      labels={labels}
      className={className}
    />
  )
}

// Two digits under 100, so the numbers keep one width: 01, 02, 13.
const pad = (n: number, total: number) => String(n).padStart(total < 100 ? 2 : String(total).length, "0")

// The strip itself: five places around the current one (both pages of a
// spread count as one place).
function NumberStrip({
  pages,
  shown,
  spread,
  spreadStart,
  onPageChange,
  buttons,
  labels,
  className,
}: {
  pages: PagedPage[]
  shown: number[]
  spread: boolean
  spreadStart: "right" | "left"
  onPageChange?: (id: string) => void
  buttons: boolean
  labels: PageStripLabels
  className?: string
}) {
  const total = pages.length
  const interactive = Boolean(onPageChange)
  const first = shown[0] ?? 0
  // The places to step through: a page, or a spread's first page.
  const places: number[] = []
  for (let at = 0; at < total; ) {
    const group = pagesShown(at, total, spread, spreadStart)
    places.push(group[0])
    at = group[group.length - 1] + 1
  }
  const here = Math.max(0, places.findIndex((at) => at === first))
  const go = (place: number) => {
    const at = places[Math.max(0, Math.min(places.length - 1, place))]
    if (at !== undefined && at !== first) onPageChange?.(pages[at].id)
  }
  const nameOf = (place: number) => {
    const group = pagesShown(places[place], total, spread, spreadStart)
    return group.map((at) => at + 1).join(" and ")
  }
  const nameFor = (place: number) => {
    const at = places[place]
    const page = pages[at]
    const states = [page.done && labels.done, page.marked && labels.marked].filter(Boolean).join(", ")
    const name = fillLabel(labels.page, { n: nameOf(place), title: page.title })
    return states ? `${name}, ${states}` : name
  }
  const marked = (place: number) => pagesShown(places[place], total, spread, spreadStart).some((at) => pages[at].marked)
  // Five places, the current one in the middle while there is room.
  const from = Math.max(0, Math.min(here - 2, places.length - 5))
  const near = places.slice(from, from + 5).map((_, offset) => from + offset)

  const number = (place: number, fade: string, current: boolean) => {
    const text = pagesShown(places[place], total, spread, spreadStart)
      .map((at) => pad(at + 1, total))
      .join(" ")
    const dot = marked(place) && <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-primary" />
    const numberLook = cn(
      "relative flex h-6 min-w-8 shrink-0 items-center justify-center rounded-full px-2 text-sm tabular-nums transition-colors duration-quick ease-even motion-reduce:transition-none",
      current ? "text-foreground" : fade
    )
    if (!interactive)
      return (
        <span key={place} className={numberLook}>
          {text}
          {dot}
        </span>
      )
    return (
      <button
        key={place}
        type="button"
        aria-label={nameFor(place)}
        aria-current={current ? "page" : undefined}
        onClick={() => go(place)}
        className={cn(numberLook, "outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring")}
      >
        {text}
        {dot}
      </button>
    )
  }

  const fadeAt = (place: number) => {
    const distance = Math.abs(place - here)
    return distance === 1 ? "text-muted-foreground" : "text-quiet-foreground/60"
  }

  const turn = (way: -1 | 1) => {
    const can = way < 0 ? here > 0 : here < places.length - 1
    const label = way < 0 ? labels.previous : labels.next
    return (
      <button
        type="button"
        data-slot={way < 0 ? "page-strip-previous" : "page-strip-next"}
        aria-label={label}
        disabled={!can}
        onClick={() => go(here + way)}
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full outline-none transition-colors duration-quick ease-even focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-3.5",
          way > 0
            ? "bg-primary text-primary-foreground hover:bg-primary-hover"
            : "bg-background text-foreground shadow-thumb hover:bg-tint-background dark:bg-accent dark:hover:bg-tint-accent"
        )}
      >
        {way < 0 ? <ArrowLeftIcon /> : <ArrowRightIcon />}
      </button>
    )
  }

  return (
    <div
      data-slot="page-strip"
      aria-hidden={interactive ? undefined : true}
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center rounded-full bg-muted dark:bg-input/40",
        "h-8 gap-1 p-0.5",
        className
      )}
    >
      {interactive && buttons && turn(-1)}
      <div className="flex min-w-0 items-center overflow-hidden px-1">{near.map((place) => number(place, fadeAt(place), place === here))}</div>
      {interactive && buttons && turn(1)}
    </div>
  )
}

export { PageStrip, pageStripLabels, pagesShown }
export type { PagedPage, PageStripLabels }
