"use client"

import * as React from "react"
import { cn } from "cn"

import { BookmarkIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scene } from "@/components/ui/scene"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Section Reader: a lesson read three ways, with no toolbar and no book
// spread. A Segmented Control (Scroll, Pages, Grid) sits under the opening,
// with the app's own tools at its end (listen, text size), and sticks to the
// top as the page scrolls.
// Scroll: the intro (an Intro Card) and then every section, one after the
// other, each under a SectionHeading (its number in the brand, 01, then
// its title at the page's section step on the same line).
// Pages: one section a page, so a heading never strands at a page's foot.
// The intro gives way to head (a compact row: a small picture and the
// title) with the count beside the switch; at the foot, the previous
// section's name, dots for the pages and the next section's name as the
// primary button.
// Grid: every section as a card with a live miniature of its page, its
// number and title under it; the current page ringed, the read ones ticked.
// end follows the last section (what comes next), in Scroll and on the last
// page. Arrow keys turn pages in Pages; focus moves to the new heading.
// A section's lang marks its title's language wherever the title shows.
// With onMarkedChange, each heading gets a bookmark toggle and a marked
// section's card in Grid shows the bookmark.

type SectionReaderView = "scroll" | "pages" | "grid"
type SectionReaderSection = { id: string; title: string; content: React.ReactNode; lang?: string }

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
  // {title} the section's title.
  mark: "Bookmark {title}",
  marked: "Bookmarked",
}

// A section's text: the page's own body size, in full ink.
const body =
  "text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground [&_[data-slot=prose]]:text-foreground [&_strong]:font-medium [&_strong]:text-foreground"

function SectionHeading({
  n,
  title,
  lang,
  mark,
  className,
  ...props
}: Omit<React.ComponentProps<"h2">, "title"> & { n: React.ReactNode; title: React.ReactNode; lang?: string; mark?: React.ReactNode }) {
  const heading = (
    <h2 data-slot="section-heading" className={cn("flex items-baseline gap-3 break-after-avoid", !mark && "mb-4", className)} {...props}>
      <span className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-primary tabular-nums">{typeof n === "number" ? String(n).padStart(2, "0") : n}</span>
      <span lang={lang} className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground">{title}</span>
    </h2>
  )
  if (!mark) return heading
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      {heading}
      {mark}
    </div>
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
  marked = [],
  onMarkedChange,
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
  // Ids of the sections the learner bookmarked; with onMarkedChange each
  // heading carries the toggle.
  marked?: string[]
  onMarkedChange?: (marked: string[]) => void
  labels?: Partial<typeof sectionReaderLabels>
  className?: string
}) {
  const labels = { ...sectionReaderLabels, ...labelsProp }
  const [viewInner, setViewInner] = React.useState(defaultView)
  const [pageInner, setPageInner] = React.useState(defaultPage)
  const view = viewProp ?? viewInner
  const page = Math.max(0, Math.min(pageProp ?? pageInner, sections.length - 1))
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
  // None while a lesson loads, or before its first section is written.
  const section = sections.length ? sections[page] : undefined
  const markFor = (s: SectionReaderSection) => {
    if (!onMarkedChange) return undefined
    const on = marked.includes(s.id)
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-pressed={on}
        aria-label={fill(labels.mark, { title: s.title })}
        onClick={() => onMarkedChange(on ? marked.filter((id) => id !== s.id) : [...marked, s.id])}
        className="shrink-0"
      >
        <BookmarkIcon />
      </Button>
    )
  }

  const switcher = (
    <div data-slot="section-reader-bar" className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b bg-(--ground-fill,var(--background)) py-3 [&>div>[data-slot=button]]:size-9">
      <SegmentedControl value={view} onValueChange={(v) => setView(v as SectionReaderView)} aria-label={labels.view} className="h-9">
        <SegmentedControlItem value="scroll" className="px-3 text-sm">{labels.scroll}</SegmentedControlItem>
        <SegmentedControlItem value="pages" className="px-3 text-sm">{labels.pages}</SegmentedControlItem>
        <SegmentedControlItem value="grid" className="px-3 text-sm">{labels.grid}</SegmentedControlItem>
      </SegmentedControl>
      <div className="flex items-center gap-1">
        {view !== "scroll" && (
          <span className="me-1 text-sm text-muted-foreground tabular-nums">
            {view === "pages" ? fill(labels.count, { n: section ? page + 1 : 0, count: sections.length }) : fill(labels.pageCount, { count: sections.length })}
          </span>
        )}
        {tools}
      </div>
    </div>
  )

  if (view === "scroll")
    return (
      <div data-slot="section-reader" data-view="scroll" className={cn("flex flex-col", className)}>
        {intro && <div className="mb-10">{intro}</div>}
        {switcher}
        <div className="pt-10">
          {sections.map((s, at) => (
            <div key={s.id} id={s.id} className="mt-(--space-section) scroll-mt-20 first:mt-0">
              <SectionHeading n={at + 1} title={s.title} lang={s.lang} mark={markFor(s)} />
              <div className={body}>{s.content}</div>
            </div>
          ))}
        </div>
        {end && <div className="mt-(--space-section)">{end}</div>}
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
        <div className="flex flex-col gap-2">
          {head}
          {switcher}
        </div>
        <div ref={headingRef} className="flex-1 pt-10 [&_[data-slot=section-heading]]:outline-none" aria-live="polite">
          {section && (
            <>
              <SectionHeading n={page + 1} title={section.title} lang={section.lang} mark={markFor(section)} tabIndex={-1} />
              <div className={body}>{section.content}</div>
            </>
          )}
          {page >= sections.length - 1 && end && <div className="mt-(--space-section)">{end}</div>}
        </div>
        <nav aria-label={labels.pages} className="mt-10 flex items-center justify-between gap-3 border-t py-5 [&_[data-slot=button]]:h-10 [&_[data-slot=button]]:px-4">
          <div className="flex-1">
            {page > 0 && (
              <Button variant="outline" onClick={() => setPage(page - 1)} aria-label={`${labels.previous}: ${sections[page - 1].title}`}>
                <ChevronLeftIcon />
                <span lang={sections[page - 1].lang} className="max-w-32 truncate max-sm:hidden">{sections[page - 1].title}</span>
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
                <span lang={sections[page + 1].lang} className="max-w-40 truncate">{sections[page + 1].title}</span>
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            )}
          </div>
        </nav>
      </div>
    )

  return (
    <div data-slot="section-reader" data-view="grid" className={cn("flex flex-col", className)}>
      <div className="flex flex-col gap-2">
        {head}
        {switcher}
      </div>
      <ol className="mx-(--prose-out,0px) grid w-(--prose-wide,100%) grid-cols-2 gap-4 pt-6 md:grid-cols-3">
        {sections.map((s, at) => {
          const done = read.includes(s.id)
          const current = at === page
          return (
            <li key={s.id} className="relative">
              <Card size="sm" look="box" className={cn("has-focus-visible:ring-3 has-focus-visible:ring-ring/50", current && "ring-2 ring-foreground")}>
                <CardContent>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-background" aria-hidden="true">
                    <div inert className="pointer-events-none absolute top-0 left-0 w-160 origin-top-left scale-[0.28] p-6 [--prose-out:0px] [--prose-wide:100%]">
                      <SectionHeading n={at + 1} title={s.title} lang={s.lang} />
                      <div className={body}>{s.content}</div>
                    </div>
                  </div>
                </CardContent>
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-sm leading-5 whitespace-normal">
                    <button
                      type="button"
                      onClick={() => {
                        setPage(at)
                        setView("pages")
                      }}
                      aria-current={current ? "page" : undefined}
                      className="text-start outline-none after:absolute after:inset-0 after:rounded-xl"
                    >
                      {at + 1} · <span lang={s.lang}>{s.title}</span>
                    </button>
                  </CardTitle>
                  <div className="flex items-center justify-between gap-2">
                    <CardDescription className="text-sm">{current ? labels.here : done ? labels.read : labels.notRead}</CardDescription>
                    <span className="flex shrink-0 items-center gap-1">
                      {marked.includes(s.id) && <BookmarkIcon fill="currentColor" className="size-4 text-foreground" role="img" aria-hidden={false} aria-label={labels.marked} />}
                      {done && <CheckIcon className="size-4 text-success-ink" role="img" aria-hidden={false} aria-label={labels.read} />}
                    </span>
                  </div>
                </CardHeader>
              </Card>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// SectionReaderHead: the compact head Pages and Grid show in place of the
// intro: a 48 square of the lesson's picture (Scene in the brand from
// seed), the eyebrow and the title.

function SectionReaderHead({ seed, eyebrow, title }: { seed: string; eyebrow?: React.ReactNode; title: React.ReactNode }) {
  return (
    <div data-slot="section-reader-head" className="flex items-center gap-3">
      <Scene seed={seed} aria-hidden="true" className="size-12 shrink-0 rounded-lg" />
      <div className="flex min-w-0 flex-col">
        {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
        <p className="truncate text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground">{title}</p>
      </div>
    </div>
  )
}

// SectionReaderContents: the sections as a quiet list for a page's side
// column (Course Frame's rail): the current one on a 2px brand rule in
// medium, the rest on a hairline rule; a line under it (time left). Each
// row is a link to its section's id.
function SectionReaderContents({
  title,
  items,
  current,
  foot,
  className,
}: {
  title: React.ReactNode
  // href: a place of its own (a course's pages); without it, the section's anchor.
  items: { id: string; title: string; lang?: string; href?: string }[]
  current?: string
  foot?: React.ReactNode
  className?: string
}) {
  return (
    <nav data-slot="section-reader-contents" aria-label={typeof title === "string" ? title : undefined} className={cn("flex flex-col", className)}>
      <p className="text-xs text-muted-foreground">{title}</p>
      <ol className="mt-3 flex flex-col">
        {items.map((item) => {
          const on = item.id === current
          return (
            <li key={item.id}>
              <a
                href={item.href ?? `#${item.id}`}
                lang={item.lang}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "block border-s-2 py-1.5 ps-3 text-sm outline-none transition-colors duration-quick focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                  on ? "border-primary font-medium text-foreground" : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {item.title}
              </a>
            </li>
          )
        })}
      </ol>
      {foot && <p className="mt-4 text-xs text-muted-foreground tabular-nums">{foot}</p>}
    </nav>
  )
}

export { SectionReader, SectionReaderContents, SectionReaderHead, SectionHeading, sectionReaderLabels, type SectionReaderView, type SectionReaderSection }
