"use client"

import * as React from "react"
import { cn } from "cn"

// Page Strip: one tick per page of a paged read, the row under its page
// count. Done pages are ink, the current page is the brand, wider and taller (both
// pages of a spread), pages still to come are the border grey, and a marked
// page (a folded corner) stands taller with a brand cap. With onPageChange
// each tick is a button that jumps to its page, labelled with its number,
// title and state; without it the strip is a picture and hidden from screen
// readers, the count beside it says the same. Over 40 pages (maxTicks) the ticks group,
// several pages to a tick, so the strip never outgrows its slot.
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
  maxTicks = 40,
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
  // Makes each tick a button that goes to its page.
  onPageChange?: (id: string) => void
  // Most ticks before pages share them: 40 unless set (fewer on a phone).
  maxTicks?: number
  labels?: Partial<PageStripLabels>
  className?: string
}) {
  const labels = { ...pageStripLabels, ...labelsSet }
  const index = pages.findIndex((each) => each.id === page)
  const shown = new Set(pagesShown(index, pages.length, spread, spreadStart))
  const size = Math.max(1, Math.ceil(pages.length / maxTicks))
  const ticks: { from: number; to: number }[] = []
  for (let from = 0; from < pages.length; from += size) ticks.push({ from, to: Math.min(pages.length, from + size) - 1 })
  const interactive = Boolean(onPageChange)

  return (
    <div
      data-slot="page-strip"
      aria-hidden={interactive ? undefined : true}
      className={cn("flex h-2.5 min-w-0 items-center gap-0.5", className)}
    >
      {ticks.map(({ from, to }) => {
        const group = pages.slice(from, to + 1)
        const current = group.some((_, offset) => shown.has(from + offset))
        const done = group.every((each) => each.done)
        const marked = group.some((each) => each.marked)
        const state = current ? "current" : done ? "done" : "upcoming"
        const mark = (
          <span
            data-state={state}
            data-marked={marked || undefined}
            className={cn(
              "relative block h-1 w-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-quick ease-even motion-reduce:transition-none",
              "data-[state=upcoming]:bg-border data-[state=done]:bg-foreground data-[state=current]:h-1.5 data-[state=current]:w-2.5 data-[state=current]:bg-primary",
              "data-marked:h-2.5 data-marked:rounded-xs data-marked:before:absolute data-marked:before:inset-x-0 data-marked:before:top-0 data-marked:before:h-1 data-marked:before:bg-primary"
            )}
          />
        )
        if (!interactive) return <React.Fragment key={from}>{mark}</React.Fragment>
        const first = pages[from]
        const name =
          size === 1
            ? fillLabel(labels.page, { n: from + 1, title: first.title })
            : fillLabel(labels.pages, { from: from + 1, to: to + 1 })
        const states = [done && labels.done, marked && labels.marked].filter(Boolean).join(", ")
        return (
          <button
            key={from}
            type="button"
            aria-label={states ? `${name}, ${states}` : name}
            aria-current={current ? "page" : undefined}
            onClick={() => onPageChange?.(first.id)}
            className="relative flex h-2.5 items-center rounded-xs outline-none after:absolute after:-inset-x-px after:-inset-y-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card hover:[&>span[data-state=upcoming]]:bg-muted-foreground"
          >
            {mark}
          </button>
        )
      })}
    </div>
  )
}

export { PageStrip, pageStripLabels, pagesShown }
export type { PagedPage, PageStripLabels }
