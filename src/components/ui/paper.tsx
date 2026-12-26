"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

// Paper: A4 pages with a table that runs over them, drawn as they print. What
// leads the page comes first (lead), then the rows, then what closes it (end:
// the totals, how to pay). A page that is full starts the next one with the
// column titles again, a row is never cut in two, and the end always keeps a
// row with it, so a total never stands alone on a page.
// It is paper: white with ink on it in Night too, 210 by 297, and its text
// has the paper's own sizes, so a larger text setting changes the app and not
// the document. On a screen the page is drawn as wide as its place, up to its
// real size.
// printable puts a copy at the end of the page for the printer alone: Print
// (or Save as PDF, or a server's browser that prints) then gives these pages
// and nothing else from the screen.

type PaperColumn = { label: string; align?: "start" | "end"; quiet?: boolean }
type PaperRow = { id: string; cells: React.ReactNode[] }

type PaperProps = {
  label: string
  lead?: React.ReactNode
  columns: PaperColumn[]
  rows: PaperRow[]
  end?: React.ReactNode
  // The line at the foot of each page. {page} and {pages} are filled in.
  foot?: string
  printable?: boolean
  className?: string
}

// The page in CSS pixels, and the room a page has between its margins.
const WIDTH = 793.7
const ROOM = 1022
// Every size inside is the paper's own, in pixels.
const ink = {
  "--spacing": "4px",
  "--text-xs": "12px",
  "--text-xs--line-height": "16px",
  "--text-body": "14px",
  "--text-body--line-height": "21px",
  "--text-heading": "25px",
  "--text-heading--line-height": "32px",
  "--text-display": "32px",
  "--text-display--line-height": "36px",
  "--paper-round": "14px",
  fontSize: 14,
  lineHeight: "21px",
} as React.CSSProperties

const sheet: React.CSSProperties = { ...ink, width: "210mm", height: "297mm", padding: "48px 48px 0" }

type Layout = { widths: number[]; starts: number[]; endAlone: boolean }

// Where each page starts, from measured heights.
function paginate(lead: number, head: number, rows: number[], end: number): Pick<Layout, "starts" | "endAlone"> {
  const starts = [0]
  let used = lead + head
  rows.forEach((height, index) => {
    if (used + height > ROOM && index > starts[starts.length - 1]) {
      starts.push(index)
      used = head
    }
    used += height
  })
  if (used + end <= ROOM) return { starts, endAlone: false }
  // The last row goes over with the end, unless it is its page's only one.
  const last = rows.length - 1
  if (last > starts[starts.length - 1]) return { starts: [...starts, last], endAlone: false }
  return { starts, endAlone: true }
}

function Lines({ columns, rows, widths }: { columns: PaperColumn[]; rows: PaperRow[]; widths?: number[] }) {
  return (
    <table className={cn("w-full border-collapse", widths && "table-fixed")}>
      {widths && (
        <colgroup>
          {widths.map((width, index) => (
            <col key={index} style={{ width }} />
          ))}
        </colgroup>
      )}
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.label} scope="col" className={cn("pb-2.5 font-normal text-muted-foreground", column.align === "end" ? "pl-5 text-right whitespace-nowrap" : "text-left")}>
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            {row.cells.map((cell, index) => (
              <td
                key={index}
                className={cn(
                  "border-t border-border py-2.5 align-top",
                  columns[index]?.align === "end" ? "pl-5 text-right whitespace-nowrap tabular-nums" : "wrap-anywhere",
                  columns[index]?.quiet && "text-muted-foreground"
                )}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const noSubscription = () => () => {}

function Paper({ label, lead, columns, rows, end, foot = "Page {page} of {pages}", printable = false, className }: PaperProps) {
  const root = React.useRef<HTMLElement>(null)
  const ruler = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState<number | null>(null)
  const [layout, setLayout] = React.useState<Layout | null>(null)
  const inBrowser = React.useSyncExternalStore(noSubscription, () => true, () => false)

  const measure = React.useCallback(() => {
    const box = root.current
    const page = ruler.current
    if (!box || !page) return
    if (box.clientWidth) setScale(Math.min(1, box.clientWidth / WIDTH))
    // A page being printed, or not laid out yet, has no heights to read.
    if (!page.offsetHeight) return
    const [leadBox, table, endBox] = page.children as unknown as [HTMLElement, HTMLTableElement, HTMLElement]
    const titles = table.tHead?.rows[0]
    if (!titles) return
    const heights = [...table.tBodies[0].rows].map((row) => row.offsetHeight)
    const next = {
      widths: [...titles.cells].map((cell) => cell.offsetWidth),
      ...paginate(leadBox.offsetHeight, titles.offsetHeight, heights, endBox.offsetHeight),
    }
    setLayout((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next))
  }, [])

  // Measured again on every change of the words, before it is painted.
  React.useLayoutEffect(measure)

  // And when the place, the font or a picture changes a size.
  React.useEffect(() => {
    const observer = new ResizeObserver(measure)
    if (root.current) observer.observe(root.current)
    for (const part of ruler.current?.children ?? []) observer.observe(part)
    return () => observer.disconnect()
  }, [measure, inBrowser])

  const starts = (layout?.starts ?? [0]).filter((start, index) => !index || start < rows.length)
  const count = starts.length + (layout?.endAlone ? 1 : 0)
  const pages = Array.from({ length: count }, (_, index) => {
    const last = index === count - 1
    return (
      <React.Fragment key={index}>
        {index === 0 && lead}
        {index < starts.length && <Lines columns={columns} rows={rows.slice(starts[index], starts[index + 1])} widths={layout?.widths} />}
        {last && end}
        <p className="absolute right-12 bottom-8 text-xs text-muted-foreground tabular-nums">
          {foot.replace("{page}", String(index + 1)).replace("{pages}", String(count))}
        </p>
      </React.Fragment>
    )
  })

  return (
    <section ref={root} data-slot="paper" aria-label={label} className={cn("light relative mx-auto flex w-full max-w-[210mm] flex-col gap-4 text-foreground", className)}>
      {pages.map((page, index) => (
        <div key={index} data-slot="paper-page" className="relative aspect-210/297 w-full overflow-hidden bg-background ring-1 ring-border">
          <div className={cn("absolute top-0 left-0 origin-top-left", scale === null && "invisible")} style={{ ...sheet, transform: scale === null || scale === 1 ? undefined : `scale(${scale})` }}>
            {page}
          </div>
        </div>
      ))}
      {/* The ruler: the whole table on one endless page, never seen. It is at
          the end of the page, so a paper that is hidden still breaks right
          for the printer. */}
      {inBrowser &&
        createPortal(
          <div data-slot="paper-ruler" aria-hidden="true" inert className="pointer-events-none invisible absolute top-0 left-0 h-0 w-0 overflow-hidden">
            <div ref={ruler} style={{ ...ink, width: WIDTH - 96 }}>
              <div className="flow-root">{lead}</div>
              <Lines columns={columns} rows={rows} />
              <div className="flow-root">{end}</div>
            </div>
          </div>,
          document.body
        )}
      {printable &&
        inBrowser &&
        createPortal(
          <div data-slot="paper-print" aria-hidden="true" className="light hidden text-foreground print:block">
            <style>{"@page{size:A4;margin:0}@media print{html,body{background:none!important;height:auto!important;min-height:0!important;overflow:visible!important}body>:not([data-slot=paper-print]){display:none!important}}"}</style>
            {pages.map((page, index) => (
              <div key={index} className="relative overflow-hidden not-last:break-after-page [print-color-adjust:exact]" style={sheet}>
                {page}
              </div>
            ))}
          </div>,
          document.body
        )}
    </section>
  )
}

export { Paper, type PaperColumn, type PaperRow }
