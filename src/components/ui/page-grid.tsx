"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"
import { CornerFoldMark } from "@/components/ui/corner-fold"
import { pagesShown, type PagedPage } from "@/components/ui/page-strip"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Page Grid: the whole read as thumbnails, to see it at once and jump. A
// grid of portrait thumbnails (3 by 4), small sheets of paper with no border
// (put it on a ground a step from the page), that fills its width, each with its
// number and short title under it: the current page (both pages of a
// spread) outlined in the brand, a done page with a check after its title,
// a marked page with the folded corner mark. The app draws each thumbnail
// with renderThumb (a sketch of the page's blocks); without it a few plain
// lines stand in. A filter above shows all pages or only the marked ones.
// Arrow keys move between thumbnails (up and down by a row), Home and End
// to the first and last, Enter or a click opens the page, Escape calls
// onClose. Paged Reader shows it in place of its pages.
//
// look "cover": a grid of wide covers for a list of parts (chapters, units)
// rather than one read's pages. The app draws each cover with renderThumb;
// under it a meta line (renderMeta), the title on one line, cut with an
// ellipsis, and a status line (renderStatus), in the brand on the current
// one. The current cover has a 2px brand ring, a marked one the Corner Fold
// mark. Columns follow the grid's own width: 2 on a phone, 3 from 512, 4
// from 672 and 6 from 896 (a 1000 panel), 12 apart, rows 16 apart. No
// filter unless filters is set. Keys as above.

const pageGridLabels = {
  // The grid's name for screen readers.
  grid: "All pages",
  filterAll: "All",
  filterMarked: "Folded",
  // {n} the page's number, {title} its title.
  thumb: "Page {n} · {title}",
  current: "current",
  done: "done",
  folded: "folded",
  empty: "No folded pages yet.",
}

type PageGridLabels = typeof pageGridLabels

function fillLabel(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""))
}

// A page with no drawing of its own: a heading line and a few lines of text.
function PlainThumb() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-2 p-3">
      <span className="h-1.5 w-1/2 rounded-full bg-muted-foreground/30" />
      <span className="mt-1 h-1 w-full rounded-full bg-border" />
      <span className="h-1 w-full rounded-full bg-border" />
      <span className="h-1 w-4/5 rounded-full bg-border" />
      <span className="mt-1 h-1 w-full rounded-full bg-border" />
      <span className="h-1 w-3/5 rounded-full bg-border" />
    </div>
  )
}

// A cover with no drawing of its own: the faint brand ground and its grain.
function PlainCover() {
  return <span aria-hidden="true" className="absolute inset-0 bg-[color-mix(in_oklab,var(--primary)_8%,var(--card))] bg-(image:--grain)" />
}

function PageGrid({
  pages,
  page,
  spread = false,
  spreadStart = "right",
  onPageChange,
  renderThumb,
  filter: filterSet,
  onFilterChange,
  onClose,
  look = "page",
  renderMeta,
  renderStatus,
  filters: filtersSet,
  labels: labelsSet,
  className,
}: {
  pages: PagedPage[]
  // The current page's id.
  page: string
  // Two pages show at once: both are outlined.
  spread?: boolean
  // Where page 1 sits in a spread, as on Page Strip.
  spreadStart?: "right" | "left"
  // Opens a page.
  onPageChange: (id: string) => void
  // The thumbnail's drawing, inside a 3 by 4 card.
  renderThumb?: (id: string) => React.ReactNode
  // All pages or the marked ones; kept inside unless set.
  filter?: "all" | "marked"
  onFilterChange?: (filter: "all" | "marked") => void
  // Escape.
  onClose?: () => void
  // "page": portrait page thumbnails (default). "cover": wide covers with a meta, title and status line.
  look?: "page" | "cover"
  // The line over a cover's title ("A1.2 · 22 pages").
  renderMeta?: (id: string) => React.ReactNode
  // The line under a cover's title ("Not started", "Now · page 9").
  renderStatus?: (id: string) => React.ReactNode
  // The All or Folded filter: on for pages, off for covers, unless set.
  filters?: boolean
  labels?: Partial<PageGridLabels>
  className?: string
}) {
  const labels = { ...pageGridLabels, ...labelsSet }
  const cover = look === "cover"
  const showFilters = filtersSet ?? !cover
  const [filterInner, setFilterInner] = React.useState<"all" | "marked">("all")
  const filter = showFilters ? (filterSet ?? filterInner) : "all"
  const setFilter = (next: "all" | "marked") => {
    if (filterSet === undefined) setFilterInner(next)
    onFilterChange?.(next)
  }
  const index = pages.findIndex((each) => each.id === page)
  const shown = new Set(pagesShown(index, pages.length, spread, spreadStart))
  const listed = pages.map((each, at) => ({ ...each, number: at + 1, current: shown.has(at) })).filter((each) => filter === "all" || each.marked)
  // The thumbnail that takes Tab: the current page, else the first.
  const [focusId, setFocusId] = React.useState<string | null>(null)
  const tabId = listed.some((each) => each.id === focusId) ? focusId : (listed.find((each) => each.current) ?? listed[0])?.id
  const list = React.useRef<HTMLDivElement>(null)

  // Opening the grid brings the current page into view and focus to it, so
  // the arrows, Enter and Escape work at once.
  // Covers sit in a page of their own, so they leave focus where it is, and
  // so does a grid that is only a picture (inert).
  React.useEffect(() => {
    if (cover || list.current?.closest("[inert]")) return
    const current = list.current?.querySelector<HTMLElement>("[aria-current=page]") ?? list.current?.querySelector<HTMLElement>("[data-slot=page-grid-thumb]")
    current?.scrollIntoView({ block: "nearest" })
    current?.focus({ preventScroll: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const move = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(list.current?.querySelectorAll<HTMLButtonElement>("[data-slot=page-grid-thumb]") ?? [])
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (at < 0) return
    // A row's length: the thumbnails on the same line as the first.
    const top = buttons[0].offsetTop
    const columns = Math.max(1, buttons.filter((button) => button.offsetTop === top).length)
    const steps: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: columns,
      ArrowUp: -columns,
      Home: -at,
      End: buttons.length - 1 - at,
    }
    const step = steps[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = buttons[Math.min(buttons.length - 1, Math.max(0, at + step))]
    next.focus()
    next.scrollIntoView({ block: "nearest" })
    setFocusId(next.dataset.id ?? null)
  }

  return (
    <div
      data-slot="page-grid"
      onKeyDown={(event) => {
        if (event.key === "Escape" && onClose) {
          event.preventDefault()
          onClose()
        }
      }}
      className={cn("@container/page-grid flex min-h-0 flex-1 flex-col gap-3", className)}
    >
      {showFilters && (
        <div className="flex shrink-0 items-center">
          <SegmentedControl value={filter} onValueChange={(next) => setFilter(next as "all" | "marked")} aria-label={labels.grid}>
            <SegmentedControlItem value="all">{labels.filterAll}</SegmentedControlItem>
            <SegmentedControlItem value="marked">{labels.filterMarked}</SegmentedControlItem>
          </SegmentedControl>
        </div>
      )}
      <div
        ref={list}
        role="group"
        aria-label={labels.grid}
        onKeyDown={move}
        data-look={look}
        className={cn(
          "-m-1 grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-x-3 gap-y-4 overflow-y-auto p-1 data-[look=page]:-m-1.5 data-[look=page]:p-1.5",
          cover
            ? "@lg/page-grid:grid-cols-3 @2xl/page-grid:grid-cols-4 @4xl/page-grid:grid-cols-6"
            : "gap-x-5 gap-y-6 @md/page-grid:grid-cols-3 @2xl/page-grid:grid-cols-4 @4xl/page-grid:grid-cols-5 @6xl/page-grid:grid-cols-6"
        )}
      >
        {listed.length === 0 && <p className="col-span-full py-10 text-center text-sm text-muted-foreground">{labels.empty}</p>}
        {listed.map((each) => {
          const states = [each.current && labels.current, each.done && labels.done, each.marked && labels.folded].filter(Boolean).join(", ")
          const name = fillLabel(labels.thumb, { n: each.number, title: each.title })
          if (cover) {
            const meta = renderMeta?.(each.id)
            const status = renderStatus?.(each.id)
            return (
              <button
                key={each.id}
                type="button"
                data-slot="page-grid-thumb"
                data-id={each.id}
                tabIndex={each.id === tabId ? 0 : -1}
                aria-label={states ? `${name}, ${states}` : name}
                aria-current={each.current ? "page" : undefined}
                onFocus={() => setFocusId(each.id)}
                onClick={() => onPageChange(each.id)}
                className="group/thumb flex min-w-0 flex-col gap-3 rounded-lg text-left outline-none"
              >
                <span
                  className={cn(
                    "relative block aspect-video w-full overflow-hidden rounded-xs bg-card outline-offset-0 transition-[outline-color] duration-quick ease-even motion-reduce:transition-none",
                    each.current ? "outline-2 outline-primary" : "outline-1 -outline-offset-1 outline-border group-hover/thumb:outline-muted-foreground/40"
                  )}
                >
                  {renderThumb ? renderThumb(each.id) : <PlainCover />}
                  {each.marked && <CornerFoldMark className="absolute top-1.5 right-1.5" />}
                </span>
                <span className="flex min-w-0 flex-col gap-0.5 text-xs">
                  {meta && <span className="truncate text-muted-foreground tabular-nums">{meta}</span>}
                  <span className="truncate text-sm text-foreground">{each.title}</span>
                  {(status || each.done) && (
                    <span className={cn("flex min-w-0 items-center gap-1.5", each.current ? "text-primary" : "text-muted-foreground")}>
                      <span className="truncate">{status}</span>
                      {each.done && <CheckIcon className="size-3 shrink-0" />}
                    </span>
                  )}
                </span>
              </button>
            )
          }
          return (
            <button
              key={each.id}
              type="button"
              data-slot="page-grid-thumb"
              data-id={each.id}
              tabIndex={each.id === tabId ? 0 : -1}
              aria-label={states ? `${name}, ${states}` : name}
              aria-current={each.current ? "page" : undefined}
              onFocus={() => setFocusId(each.id)}
              onClick={() => onPageChange(each.id)}
              className="group/thumb flex min-w-0 flex-col gap-2 rounded-lg text-left outline-none"
            >
              <span
                className={cn(
                  "relative block aspect-3/4 w-full overflow-hidden rounded-md bg-background outline-1 -outline-offset-1 outline-transparent transition-[outline-color] duration-quick ease-even group-hover/thumb:outline-control-edge motion-reduce:transition-none dark:bg-card",
                  each.current && "outline-2 outline-offset-2 outline-primary group-hover/thumb:outline-primary"
                )}
              >
                {renderThumb ? renderThumb(each.id) : <PlainThumb />}
                {each.marked && <CornerFoldMark className="absolute top-1.5 right-1.5" />}
              </span>
              <span className="flex min-w-0 items-center gap-1.5 text-xs">
                <span className="shrink-0 text-muted-foreground tabular-nums">{each.number}</span>
                <span className={cn("min-w-0 truncate", each.current ? "text-foreground" : "text-muted-foreground")}>{each.title}</span>
                {each.done && <CheckIcon className="size-3 shrink-0 text-muted-foreground" />}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { PageGrid, pageGridLabels }
export type { PageGridLabels }
