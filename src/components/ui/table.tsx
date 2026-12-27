"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronRightIcon } from "@/components/icons"

// bordered draws the table in a 12px frame with a 1px ring, as Data Table
// does, and insets the first column 16px from the frame. Header rows never
// take the row hover.
// folds is for a table with more columns than a phone has room for: under
// 576px of its own width the heads and cells with fold leave, and what is in a
// TableFold inside another cell takes their place, so a row stands in two
// lines and nothing runs off the side.
function Table({
  className,
  bordered = false,
  folds = false,
  ...props
}: React.ComponentProps<"table"> & { bordered?: boolean; folds?: boolean }) {
  return (
    <div
      data-slot="table-container"
      data-bordered={bordered || undefined}
      className={cn(
        "relative w-full overflow-x-auto",
        folds && "@container/table",
        bordered && "mx-(--frame-bleed,0px) w-auto rounded-(--frame-radius,var(--radius-xl)) ring-1 ring-(--frame-edge,var(--border))"
      )}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-[length:var(--text-copy)] leading-(--text-copy--line-height)",
          bordered && "[&_td:first-child]:pl-(--frame-inset,--spacing(4)) [&_td:last-child]:pr-(--frame-inset,--spacing(4)) [&_th:first-child]:pl-(--frame-inset,--spacing(4)) [&_th:last-child]:pr-(--frame-inset,--spacing(4))",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-accent has-aria-expanded:bg-muted data-[state=selected]:bg-selected",
        className
      )}
      {...props}
    />
  )
}

// A row that heads a group of rows and folds them (added). Its first cell
// spans `span` columns and holds the fold button, which covers the row: a
// chevron, the label and a quiet detail (a range, a count). Cells passed as
// children follow it, on the table's own grid (a progress figure under its
// column). The rows it folds are the page's: render them while open, in a
// TableBody whose id goes in controls.
function TableGroupRow({
  open,
  onOpenChange,
  label,
  detail,
  span = 1,
  controls,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"tr">, "children"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  label: React.ReactNode
  detail?: React.ReactNode
  span?: number
  controls?: string
  children?: React.ReactNode
}) {
  return (
    <tr
      data-slot="table-group-row"
      data-state={open ? "open" : "closed"}
      className={cn("relative border-b transition-colors hover:bg-accent", className)}
      {...props}
    >
      <td colSpan={span} className="overflow-hidden p-2 align-middle whitespace-nowrap">
        <button
          type="button"
          data-slot="table-group-toggle"
          aria-expanded={open}
          aria-controls={controls}
          onClick={() => onOpenChange(!open)}
          className="flex max-w-full min-w-0 items-center gap-2 text-left outline-none after:absolute after:inset-0"
        >
          <ChevronRightIcon
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform duration-quick ease-even motion-reduce:transition-none",
              open && "rotate-90"
            )}
          />
          <span className="min-w-0 truncate font-medium">{label}</span>
          {detail != null && <span className="shrink-0 text-muted-foreground tabular-nums">{detail}</span>}
        </button>
      </td>
      {children}
    </tr>
  )
}

const folded = "@max-xl/table:hidden"

// What a folded row shows in place of the cells that left (added).
function TableFold({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="table-fold" className={cn("@xl/table:hidden", className)} {...props} />
}

function TableHead({ className, fold = false, ...props }: React.ComponentProps<"th"> & { fold?: boolean }) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        fold && folded,
        className
      )}
      {...props}
    />
  )
}

// A line of a totals foot (added): put one or more in a TableFooter, cells
// as TableCell, the figures numeric and end aligned under their columns.
// kind "subtotal", a quiet line (the muted text at 400) 28 tall, no rule
// between subtotals, 12 above the first and below the last; "total", the
// bottom line in the text colour at 500, 36 tall, a rule above it when
// lines sit over it; "attention", a total that does not add up, the same
// in the warning ink. The rows never take the hover.
const totalKinds = {
  subtotal: "font-normal text-muted-foreground [&>td]:py-1.5 first:[&>td]:pt-3 last:[&>td]:pb-3",
  total: "[&:not(:first-child)]:border-t [&>td]:py-2.5",
  attention: "text-warning-ink [&:not(:first-child)]:border-t [&>td]:py-2.5",
} as const

function TableTotalRow({
  className,
  kind = "total",
  ...props
}: React.ComponentProps<"tr"> & { kind?: keyof typeof totalKinds }) {
  return (
    <tr
      data-slot="table-total-row"
      data-kind={kind}
      className={cn(totalKinds[kind], className)}
      {...props}
    />
  )
}

// emphasis: strong for the cell that names the row, muted for a quieter one.
// numeric: tabular figures, so dates, times and prices line up.
// A Badge in a cell keeps the row at a text row's height: its 20 sits in the
// line's 16, 2 over each side, so a row with a tag is as tall as one without.
const cellEmphasis = { strong: "font-medium", muted: "text-muted-foreground" } as const

function TableCell({
  className,
  emphasis,
  numeric = false,
  fold = false,
  ...props
}: React.ComponentProps<"td"> & { emphasis?: keyof typeof cellEmphasis; numeric?: boolean; fold?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&_[data-slot=badge]]:-my-0.5 [&_[data-slot=badge]]:align-top",
        emphasis && cellEmphasis[emphasis],
        numeric && "tabular-nums",
        fold && folded,
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFold,
  TableFooter,
  TableHead,
  TableRow,
  TableGroupRow,
  TableTotalRow,
  TableCell,
  TableCaption,
}
