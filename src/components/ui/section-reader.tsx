"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Section Reader: a lesson read three ways, with no toolbar and no book
// spread. A Segmented Control (Scroll, Pages, Grid) sits under the opening,
// with the app's own tools at its end (listen, text size), and sticks to the
// top as the page scrolls.
// Scroll: the intro (an Intro Card) and then every section, one after the
// other, each under a SectionHeading (its number, then its title).
// Pages: one section a page, so a heading never strands at a page's foot.
// The intro gives way to head (a compact row: a small picture and the
// title) with the count beside the switch; at the foot, the previous
// section's name, dots for the pages and the next section's name as the
// primary button.
// Grid: every section as a card with a live miniature of its page, its
// number and title under it; the current page ringed, the read ones ticked.
// end follows the last section (what comes next), in Scroll and on the last
// page. Arrow keys turn pages in Pages; focus moves to the new heading.

type SectionReaderView = "scroll" | "pages" | "grid"
type SectionReaderSection = { id: string; title: string; content: React.ReactNode }

const sectionReaderLabels = {
  view: "View",
  scroll: "Scroll",
  pages: "Pages",
  grid: "Grid",
  // {n} this page, {count} the pages.
  count: "{n} of {count}",
  pageCount: "{count} pages",
  here: "You are here",
  read: "Read",
  notRead: "Not read yet",
  previous: "Previous",
  next: "Next",
}

// A section's text: the reading size, body in the secondary grey with key
// words and Prose's own headings and table terms in ink.
const body =
  "text-[length:var(--text-reading)] leading-(--text-reading--line-height) text-muted-foreground [&_[data-slot=prose]]:text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground"

function SectionHeading({ n, title, className, ...props }: React.ComponentProps<"h2"> & { n: React.ReactNode; title: React.ReactNode }) {
  return (
    <h2 data-slot="section-heading" className={cn("mb-4 flex flex-col gap-1 break-after-avoid", className)} {...props}>
      <span className="text-xs text-muted-foreground tabular-nums">{n}</span>
      <span className="text-base font-medium text-foreground">{title}</span>
    </h2>
  )
}

function SectionReader({
  sections,
  intro,
  head,
  tools,
  end,
  view: viewProp,
  defaultView = "scroll",
  onViewChange,
  page: pageProp,
  defaultPage = 0,
  onPageChange,
  read = [],
  labels: labelsProp,
  className,
}: {
  sections: SectionReaderSection[]
  intro?: React.ReactNode
  head?: React.ReactNode
  tools?: React.ReactNode
  end?: React.ReactNode
  view?: SectionReaderView
  defaultView?: SectionReaderView
  onViewChange?: (view: SectionReaderView) => void
  // The section shown in Pages and ringed in Grid, from 0.
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  // Ids of the sections already read.
  read?: string[]
  labels?: Partial<typeof sectionReaderLabels>
  className?: string
}) {
  const labels = { ...sectionReaderLabels, ...labelsProp }
  const [viewInner, setViewInner] = React.useState(defaultView)
  const [pageInner, setPageInner] = React.useState(defaultPage)
  const view = viewProp ?? viewInner
  const page = Math.min(pageProp ?? pageInner, sections.length - 1)
  const headingRef = React.useRef<HTMLDivElement>(null)
  const turned = React.useRef(false)

  const setView = (next: SectionReaderView) => {
    if (viewProp === undefined) setViewInner(next)
    onViewChange?.(next)
  }
  const setPage = (next: number) => {
    if (next < 0 || next >= sections.length) return
    turned.current = true
    if (pageProp === undefined) setPageInner(next)
    onPageChange?.(next)
  }

  React.useEffect(() => {
    if (!turned.current) return
    turned.current = false
    headingRef.current?.querySelector<HTMLElement>("[data-slot=section-heading]")?.focus()
  }, [page])

  const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""))
  const section = sections[page]

  const switcher = (
    <div data-slot="section-reader-bar" className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-background py-3">
      <SegmentedControl value={view} onValueChange={(v) => setView(v as SectionReaderView)} aria-label={labels.view}>
        <SegmentedControlItem value="scroll">{labels.scroll}</SegmentedControlItem>
        <SegmentedControlItem value="pages">{labels.pages}</SegmentedControlItem>
        <SegmentedControlItem value="grid">{labels.grid}</SegmentedControlItem>
      </SegmentedControl>
      <div className="flex items-center gap-1">
        {view !== "scroll" && (
          <span className="me-1 text-xs text-muted-foreground tabular-nums">
            {view === "pages" ? fill(labels.count, { n: page + 1, count: sections.length }) : fill(labels.pageCount, { count: sections.length })}
          </span>
        )}
        {tools}
      </div>
    </div>
  )

  if (view === "scroll")
    return (
      <div data-slot="section-reader" data-view="scroll" className={cn("flex flex-col", className)}>
        {intro && <div className="mb-3">{intro}</div>}
        {switcher}
        <div className="pt-6">
          {sections.map((s, at) => (
            <div key={s.id} id={s.id} className="mt-12 first:mt-0">
              <SectionHeading n={at + 1} title={s.title} />
              <div className={body}>{s.content}</div>
            </div>
          ))}
        </div>
        {end && <div className="mt-12">{end}</div>}
      </div>
    )

  if (view === "pages")
    return (
      <div
        data-slot="section-reader"
        data-view="pages"
        className={cn("flex flex-col", className)}
        onKeyDown={(event) => {
          if ((event.target as HTMLElement).closest("input, textarea, [role=radiogroup]")) return
          if (event.key === "ArrowRight") setPage(page + 1)
          if (event.key === "ArrowLeft") setPage(page - 1)
        }}
      >
        <div className="flex flex-col gap-2 border-b pb-2">
          {head}
          {switcher}
        </div>
        <div ref={headingRef} className="flex-1 pt-8 [&_[data-slot=section-heading]]:outline-none" aria-live="polite">
          <SectionHeading n={page + 1} title={section.title} tabIndex={-1} />
          <div className={body}>{section.content}</div>
          {page === sections.length - 1 && end && <div className="mt-12">{end}</div>}
        </div>
        <nav aria-label={labels.pages} className="mt-8 flex items-center justify-between gap-3 border-t py-5">
          <div className="flex-1">
            {page > 0 && (
              <Button variant="outline" onClick={() => setPage(page - 1)} aria-label={`${labels.previous}: ${sections[page - 1].title}`}>
                <ChevronLeftIcon />
                <span className="max-w-32 truncate max-sm:hidden">{sections[page - 1].title}</span>
              </Button>
            )}
          </div>
          <div className="flex justify-center gap-1.5" aria-hidden="true">
            {sections.map((s, at) => (
              <span key={s.id} className={cn("h-1 rounded-full", at === page ? "w-5 bg-foreground" : "w-2 bg-track")} />
            ))}
          </div>
          <div className="flex flex-1 justify-end">
            {page < sections.length - 1 && (
              <Button onClick={() => setPage(page + 1)} aria-label={`${labels.next}: ${sections[page + 1].title}`}>
                <span className="max-w-40 truncate">{sections[page + 1].title}</span>
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            )}
          </div>
        </nav>
      </div>
    )

  return (
    <div data-slot="section-reader" data-view="grid" className={cn("flex flex-col", className)}>
      <div className="flex flex-col gap-2 border-b pb-2">
        {head}
        {switcher}
      </div>
      <ol className="grid grid-cols-2 gap-4 pt-6 md:grid-cols-3 lg:grid-cols-4">
        {sections.map((s, at) => {
          const done = read.includes(s.id)
          const current = at === page
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  setPage(at)
                  setView("pages")
                }}
                aria-current={current ? "page" : undefined}
                className="block w-full rounded-xl text-start"
              >
                <Card size="sm" className={cn(current && "ring-2 ring-foreground")}>
                  <CardContent>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-background" aria-hidden="true">
                      <div inert className="pointer-events-none absolute top-0 left-0 w-160 origin-top-left scale-[0.28] p-6">
                        <SectionHeading n={at + 1} title={s.title} />
                        <div className={body}>{s.content}</div>
                      </div>
                    </div>
                  </CardContent>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="truncate">{at + 1} · {s.title}</CardTitle>
                      {done && <CheckIcon className="size-4 shrink-0 text-success-ink" aria-label={labels.read} />}
                    </div>
                    <CardDescription>{current ? labels.here : done ? labels.read : labels.notRead}</CardDescription>
                  </CardHeader>
                </Card>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// SectionReaderHead: the compact head Pages and Grid show in place of the
// intro: a 48 square of the lesson's picture (Halftone Field in the brand
// from seed), the eyebrow and the title.

function SectionReaderHead({ seed, eyebrow, title }: { seed: string; eyebrow?: React.ReactNode; title: React.ReactNode }) {
  return (
    <div data-slot="section-reader-head" className="flex items-center gap-3">
      <div aria-hidden="true" className="relative size-12 shrink-0 overflow-hidden rounded-lg [--field-ink:var(--primary)] [--field-paper:color-mix(in_oklab,var(--primary)_80%,var(--background))]">
        <HalftoneField seed={seed} speed={0} className="absolute inset-0" />
      </div>
      <div className="flex min-w-0 flex-col">
        {eyebrow && <p className="text-xs font-medium text-muted-foreground">{eyebrow}</p>}
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
      </div>
    </div>
  )
}

export { SectionReader, SectionReaderHead, SectionHeading, sectionReaderLabels, type SectionReaderView, type SectionReaderSection }
