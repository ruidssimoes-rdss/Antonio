import * as React from "react"
import { cn } from "cn"

import { ArrowDownRightIcon } from "@/components/icons"

// Site Grid: a site's page across the whole window, for a product that has
// more to show than one column holds. Twelve columns with 32 between them
// and 32 at each side (24 on a phone), up to 1536 wide. Every section is
// split the same way: a rail of three columns on the start side holds one
// sentence that says what the section is, its first words in the text
// colour and the rest muted; the fourth column stays empty, so the page is
// uneven on purpose; the content runs from the fifth column to the end.
// The rail's sentence stays in view while its section scrolls past (from
// 1024px). On a phone the rail sits above its content, and everything is
// one column.
// It sets the site register (data-register="site") with the wide shape
// (data-shape="wide"): section heads take 28 on 36 (36 on 40 from 768px),
// one tone, and display 36 on 40 (48 on 52 from 768px), so a heading holds
// its line across the wider measure.
// Site Grid Rows is a list of things a product does: rows two up, each on a
// hairline, a name, one line and an arrow, the whole row one link when it
// has an href. Site Grid Picture is a picture band in the grid, with 16
// corners, for a screen or a card to sit on (Screen Stage look "glass").
// With cut, the band keeps a set shape (16:9 from 768px, 4:5 on a phone)
// and what sits on it runs off its foot, cut flat, like a window you look
// into. On a phone a cut band runs to the window's edges, square.

function SiteGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="site-grid"
      data-register="site"
      data-shape="wide"
      className={cn("isolate mx-auto flex w-full max-w-384 flex-col px-6 md:px-8", className)}
      {...props}
    />
  )
}

// One section: the rail's sentence (lead in the text colour, the rest
// muted) and the content. Leave rail out for a section that runs the whole
// width, such as a picture band.
function SiteGridSection({
  lead,
  rail,
  full = false,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { lead?: React.ReactNode; rail?: React.ReactNode; full?: boolean }) {
  const hasRail = lead !== undefined || rail !== undefined
  return (
    <section
      data-slot="site-grid-section"
      className={cn("grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-8", className)}
      {...props}
    >
      {hasRail ? (
        <div data-slot="site-grid-rail" className="md:col-span-3 lg:sticky lg:top-24 lg:self-start">
          <p className="max-w-60 text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground text-pretty">
            {lead !== undefined ? <span className="font-medium text-foreground">{lead}</span> : null}
            {lead !== undefined && rail !== undefined ? " " : null}
            {rail}
          </p>
        </div>
      ) : null}
      <div
        data-slot="site-grid-main"
        className={cn("flex min-w-0 flex-col gap-10 md:gap-12", full ? "md:col-span-12" : "md:col-span-8 md:col-start-5")}
      >
        {children}
      </div>
    </section>
  )
}

// A whole-width row with a slot in the rail and a slot in the content, for
// a header, a line of news or a footer that keeps the grid's lines. rule
// puts a hairline over it (24 above the words); bar keeps the two slots on
// one line on a phone too, as a header needs; with href the whole row is
// one link and ends in the arrow.
function SiteGridRow({
  start,
  rule = false,
  bar = false,
  href,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { start?: React.ReactNode; rule?: boolean; bar?: boolean; href?: string; children?: React.ReactNode }) {
  const grid = cn(
    "grid gap-6 text-[length:var(--text-body)] leading-(--text-body--line-height) md:grid-cols-12 md:gap-x-8",
    bar ? "grid-cols-[minmax(0,1fr)_auto] items-center" : "grid-cols-1",
    rule && "border-t border-border pt-6",
    className
  )
  const content = href ? (
    <span className="flex items-start justify-between gap-4">
      <span className="min-w-0">{children}</span>
      <Arrow />
    </span>
  ) : (
    children
  )
  const slots = (
    <>
      <div className="min-w-0 md:col-span-3">{start}</div>
      <div className="min-w-0 md:col-span-8 md:col-start-5">{content}</div>
    </>
  )
  if (href) {
    return (
      <a data-slot="site-grid-row" href={href} className={cn("group/row outline-none focus-visible:ring-2 focus-visible:ring-ring", grid)}>
        {slots}
      </a>
    )
  }
  return (
    <div data-slot="site-grid-row" className={grid} {...props}>
      {slots}
    </div>
  )
}

// The arrow at the end of a link row: muted, it turns to the text colour
// and steps forward on hover and focus, 150 on the even curve (it stays
// put with reduced motion).
function Arrow() {
  return (
    <span className="flex h-6 shrink-0 items-center">
      <ArrowDownRightIcon className="size-4 text-muted-foreground transition duration-quick ease-even group-hover/row:translate-x-0.5 group-hover/row:translate-y-0.5 group-hover/row:text-foreground group-focus-visible/row:text-foreground motion-reduce:transform-none" />
    </span>
  )
}

// A line that links on: a hairline over it, the words, the arrow at the
// end. For the foot of a panel ("12 tools"), so it reads as a way on.
function SiteGridLink({ href, className, children, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="site-grid-link"
      href={href}
      className={cn("group/row flex w-full items-center justify-between gap-4 border-t border-border pt-4 outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
      {...props}
    >
      <span className="min-w-0 text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground">{children}</span>
      <Arrow />
    </a>
  )
}

// The page's main: the sections a section's interval apart (160 from
// 768px, 96 on a phone), the same again before the footer.
function SiteGridMain({ className, ...props }: React.ComponentProps<"main">) {
  return <main data-slot="site-grid-main" className={cn("flex flex-col gap-(--space-section) pt-16 pb-(--space-section) md:pt-28", className)} {...props} />
}

function SiteGridRows({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="site-grid-rows" className={cn("grid grid-cols-1 md:grid-cols-2 md:gap-x-8", className)} {...props} />
}

// One row: name, line and the arrow. With href the whole row is a link and
// the arrow steps forward on hover and focus, 150 on the even curve (it
// stays put with reduced motion).
function SiteGridRowItem({
  name,
  line,
  href,
  className,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & { name: React.ReactNode; line?: React.ReactNode; href?: string }) {
  const body = (
    <>
      <span className="flex items-start justify-between gap-4">
        <span className="text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground">{name}</span>
        {href ? <Arrow /> : null}
      </span>
      {line ? (
        <span className="block max-w-sm pr-8 text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground text-pretty">{line}</span>
      ) : null}
    </>
  )
  return (
    <li data-slot="site-grid-row-item" className={cn("border-t border-border", className)} {...props}>
      {href ? (
        <a href={href} className="group/row flex flex-col gap-1 pt-6 pb-8 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {body}
        </a>
      ) : (
        <div className="flex flex-col gap-1 pt-6 pb-8">{body}</div>
      )}
    </li>
  )
}

// A picture band in the grid: the picture fills it (src for Day, srcDark
// for Night), and what is inside sits over it with room around it, 24 on a
// phone, 64 from 768px. The picture is decoration: alt stays empty unless
// it says something.
function SiteGridPicture({
  src,
  srcDark,
  alt = "",
  cut = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { src: string; srcDark?: string; alt?: string; cut?: boolean }) {
  return (
    <div
      data-slot="site-grid-picture"
      className={cn(
        "relative isolate overflow-hidden rounded-2xl bg-muted",
        cut ? "-mx-6 aspect-4/5 rounded-none px-4 pt-10 md:mx-0 md:rounded-2xl md:aspect-video md:px-24 md:pt-20" : "px-4 py-6 md:px-16 md:py-16",
        className
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("absolute inset-0 -z-10 size-full object-cover", srcDark && "dark:hidden")} />
      {srcDark ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={srcDark} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 -z-10 hidden size-full object-cover dark:block" />
      ) : null}
      {children}
    </div>
  )
}

export { SiteGrid, SiteGridMain, SiteGridSection, SiteGridRow, SiteGridRows, SiteGridRowItem, SiteGridLink, SiteGridPicture }
