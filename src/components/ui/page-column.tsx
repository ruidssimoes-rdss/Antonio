import * as React from "react"
import { cn } from "cn"

// Page Column: the columns that set a page's register, beside Site Column,
// and the few parts that space what is in one. A page says what kind it is
// once, on its column, and every piece inside takes that kind's type, gaps,
// widths and control height from the theme.
// ReadingColumn is for essays, lessons and docs: words 560 wide (about 70
// characters), pictures and tables 680 from 768px, 24 each side on a phone.
// In a frame of the app's own, bare leaves out the padding and the gaps, and
// what breaks out of the words stops at the frame's edge.
// FocusedColumn is for forms, settings and steps: one column, 400 wide. In
// an app's panel, which has its own padding, it adds none.
// PageSections stacks a page's sections at the register's section gap, in
// any register, an app included. PageSection is one of them, its heading
// and its content at the block gap; wide lets the content (not the heading)
// break out to 680 from 768px, for a gallery or a table on a site.
// PageRow sets things of one kind side by side in equal columns, as many as
// fit; PageActions sets buttons in a row.

function ReadingColumn({
  bare = false,
  width = "text",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  // For a frame of the app's own: the register and the widths alone, with no padding and no gaps.
  bare?: boolean
  // With bare: words 560 and pictures 680 (text), 680 throughout (wide), 480 (narrow) or 1200 (open).
  width?: "text" | "wide" | "narrow" | "open"
}) {
  // The zone is as wide as a picture may run; the words sit in the middle of it.
  if (bare)
    return (
      <div data-slot="reading-zone" data-width={width} className={cn("@container mx-auto w-full min-w-0", width === "narrow" ? "max-w-120" : width === "open" ? "max-w-300" : "max-w-170")}>
        <div data-slot="reading-column" data-register="reading" className={cn("mx-auto w-full", width === "text" && "max-w-140", className)} {...props} />
      </div>
    )
  return (
    <div
      data-slot="reading-column"
      data-register="reading"
      className={cn("mx-auto flex w-full max-w-152 flex-col gap-(--space-section) px-6 pt-16 pb-24 md:pt-24 in-data-[surface=panel]:max-w-140 in-data-[surface=panel]:p-0 md:in-data-[surface=panel]:pt-0", className)}
      {...props}
    />
  )
}

// wide: from 1280 the column takes the page's whole width, for parts that
// stand side by side there (App Shell Columns) and in one column below it.
function FocusedColumn({ wide = false, className, ...props }: React.ComponentProps<"div"> & { wide?: boolean }) {
  return (
    <div
      data-slot="focused-column"
      data-register="focused"
      className={cn("mx-auto flex w-full max-w-112 flex-col gap-(--space-section) px-6 pt-16 pb-24 *:data-[slot=button]:self-start md:pt-24 in-data-[surface=panel]:max-w-100 in-data-[surface=panel]:p-0 md:in-data-[surface=panel]:pt-0", wide && "@7xl/app-shell:max-w-none @7xl/app-shell:in-data-[surface=panel]:max-w-none", className)}
      {...props}
    />
  )
}

function PageSections({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="page-sections" className={cn("flex w-full min-w-0 flex-col gap-(--space-section) in-data-[slot=site-column]:pt-16 in-data-[slot=site-column]:pb-24 md:in-data-[slot=site-column]:pt-24", className)} {...props} />
}

function PageSection({ wide = false, className, ...props }: React.ComponentProps<"section"> & { wide?: boolean }) {
  return (
    <section
      data-slot="page-section"
      data-wide={wide || undefined}
      className={cn(
        "flex w-full min-w-0 flex-col gap-(--space-block) *:data-[slot=button]:self-start",
        wide && "md:[&>:not([data-slot=page-header],[data-slot=text],[data-slot=page-actions])]:-mx-30 md:[&>:not([data-slot=page-header],[data-slot=text],[data-slot=page-actions])]:w-[calc(100%+--spacing(60))]",
        className
      )}
      {...props}
    />
  )
}

function PageRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-row"
      className={cn("grid grid-cols-[repeat(auto-fit,minmax(--spacing(35),1fr))] gap-(--space-block) *:w-full max-sm:has-[>:nth-child(3):last-child]:grid-cols-1 has-[>[data-slot=stat-card]]:gap-y-(--space-part)", className)}
      {...props}
    />
  )
}

function PageActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="page-actions" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />
}

export { FocusedColumn, PageActions, PageRow, PageSection, PageSections, ReadingColumn }
