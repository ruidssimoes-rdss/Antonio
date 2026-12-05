"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  FileTextIcon,
  HomeIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DiffValue } from "@/components/ui/diff"
import { DocumentViewer, type DocumentMark, type DocumentPage } from "@/components/ui/document-viewer"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableTotalRow,
} from "@/components/ui/table"
import { Text } from "@/components/ui/text"

// Reconciliation: a supplier's bill checked against what arrived. The lines
// as received sit in a framed table on the left; the invoice itself sits in
// App Shell's half width aside on the right, in the Document Viewer. A line
// whose figures differ shows the received value struck beside the invoiced
// one (Diff Value) and a warning tag (Qty, Price, Extra), and a box on the invoice where that line is printed. Picking
// a line, by pointer or with the arrow keys, scrolls the invoice to its box
// and lights it; pressing a box picks its line. The Invoice total line finds
// the total on the invoice's last page. The aside steps through the
// differences ("1 of 3") and its foot settles the picked one: accept the
// invoice's figure or query the supplier. The totals foot says how much is
// left to explain, in the attention ink until it reaches zero; then the bill
// can be approved. Below 1024 the invoice opens as a Sheet from the line.

type Resolution = "open" | "accepted" | "queried"

type Line = {
  id: string
  item: string
  // As received, from the delivery note; null when it was never ordered.
  received: { qty: number; price: number } | null
  invoiced: { qty: number; price: number }
  // Where the invoice prints it: page and box, in the page's 595 by 842 units.
  page: "p1" | "p2"
  y: number
}

const lines: Line[] = [
  { id: "board-8", item: "Soft-top board 8'0", received: { qty: 6, price: 210 }, invoiced: { qty: 6, price: 210 }, page: "p1", y: 0 },
  { id: "board-7", item: "Soft-top board 7'0", received: { qty: 4, price: 185 }, invoiced: { qty: 4, price: 195 }, page: "p1", y: 1 },
  { id: "leash", item: "Leash 8ft", received: { qty: 8, price: 24 }, invoiced: { qty: 10, price: 24 }, page: "p1", y: 2 },
  { id: "wax", item: "Wax, cold water", received: { qty: 24, price: 3.5 }, invoiced: { qty: 24, price: 3.5 }, page: "p1", y: 3 },
  { id: "fins", item: "Fin set, soft", received: { qty: 6, price: 18 }, invoiced: { qty: 6, price: 18 }, page: "p1", y: 4 },
  { id: "bags", item: "Board bag 8'0", received: { qty: 6, price: 32 }, invoiced: { qty: 6, price: 32 }, page: "p1", y: 5 },
  { id: "delivery", item: "Delivery to Peniche", received: null, invoiced: { qty: 1, price: 35 }, page: "p2", y: 0 },
]

const vatRate = 0.23
const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })
const money = (value: number) => euro.format(Math.round(value * 100) / 100)

const amount = (figures: { qty: number; price: number } | null) => (figures ? figures.qty * figures.price : 0)

function difference(line: Line) {
  if (!line.received) return "Extra"
  if (line.received.qty !== line.invoiced.qty) return "Qty"
  if (line.received.price !== line.invoiced.price) return "Price"
  return null
}

const differing = lines.filter((line) => difference(line) !== null)

// The invoice's own figures, as printed on page 2.
const invoiceNet = lines.reduce((sum, line) => sum + amount(line.invoiced), 0)
const invoiceTotal = invoiceNet * (1 + vatRate)

// Where each line is printed: one box across the row.
const rowTop = (line: Line) => 272 + line.y * 24
const marksFor = (line: Line): DocumentMark => ({
  id: line.id,
  page: line.page,
  x: 62,
  y: rowTop(line),
  width: 471,
  height: 22,
  label: `${line.item}, on the invoice`,
})
const totalMark: DocumentMark = { id: "total", page: "p2", x: 322, y: 370, width: 211, height: 28, label: "Invoice total" }

// The invoice, drawn as a clean PDF page would be. Example content only:
// an app hands the viewer its own pages (an image, a canvas).
const ink = "var(--antonio-900)"
const quietInk = "var(--antonio-600)"

function InvoicePage({ page }: { page: "p1" | "p2" }) {
  const printed = lines.filter((line) => line.page === page)
  return (
    <svg viewBox="0 0 595 842" role="img" aria-label={`Invoice AP-2026-118, page ${page === "p1" ? 1 : 2} of 2`} className="block size-full">
      <rect width="595" height="842" fill="var(--antonio-50)" />
      <g fill={ink} fontFamily="var(--font-sans), sans-serif">
        <text x="70" y="90" fontSize="20" fontWeight="500">Atlântico Pranchas</text>
        <text x="70" y="110" fontSize="10" fill={quietInk}>Rua do Mar 12, 2655 Ericeira</text>
        <text x="400" y="90" fontSize="14" fontWeight="500">Invoice</text>
        <text x="400" y="110" fontSize="10" fill={quietInk}>AP-2026-118</text>
        <text x="400" y="124" fontSize="10" fill={quietInk}>3 Nov 2026</text>
        <text x="70" y="170" fontSize="10" fill={quietInk}>Bill to</text>
        <text x="70" y="186" fontSize="11">Maré Surf Lessons</text>
        <text x="70" y="200" fontSize="11">Av. da Praia 4, Peniche</text>
        <line x1="70" y1="240" x2="525" y2="240" stroke={ink} strokeWidth="0.6" />
        <text x="70" y="256" fontSize="10" fill={quietInk}>Item</text>
        <text x="330" y="256" fontSize="10" fill={quietInk}>Qty</text>
        <text x="380" y="256" fontSize="10" fill={quietInk}>Price</text>
        <text x="525" y="256" fontSize="10" fill={quietInk} textAnchor="end">Amount</text>
        <line x1="70" y1="264" x2="525" y2="264" stroke={ink} strokeWidth="0.6" />
        {printed.map((line) => {
          const y = rowTop(line) + 16
          return (
            <g key={line.id} fontSize="11">
              <text x="70" y={y}>{line.item}</text>
              <text x="336" y={y}>{line.invoiced.qty}</text>
              <text x="380" y={y}>{money(line.invoiced.price)}</text>
              <text x="525" y={y} textAnchor="end">{money(amount(line.invoiced))}</text>
            </g>
          )
        })}
        {page === "p1" ? (
          <text x="525" y="440" fontSize="10" fill={quietInk} textAnchor="end">Continued on page 2</text>
        ) : (
          <>
            <line x1="330" y1="320" x2="525" y2="320" stroke={ink} strokeWidth="0.6" />
            <text x="330" y="342" fontSize="11">Net</text>
            <text x="525" y="342" fontSize="11" textAnchor="end">{money(invoiceNet)}</text>
            <text x="330" y="362" fontSize="11">VAT 23%</text>
            <text x="525" y="362" fontSize="11" textAnchor="end">{money(invoiceNet * vatRate)}</text>
            <text x="330" y="390" fontSize="13" fontWeight="500">Total due</text>
            <text x="525" y="390" fontSize="13" fontWeight="500" textAnchor="end">{money(invoiceTotal)}</text>
            <text x="70" y="470" fontSize="10" fill={quietInk}>Terms: 14 days. Boards checked on delivery.</text>
            <text x="70" y="486" fontSize="10" fill={quietInk}>IBAN PT50 0035 0000 1234 5678 9012 3</text>
          </>
        )}
        <text x="70" y="790" fontSize="10" fill={quietInk}>Page {page === "p1" ? 1 : 2} of 2</text>
      </g>
    </svg>
  )
}

const pages: DocumentPage[] = [
  { id: "p1", width: 595, height: 842, content: <InvoicePage page="p1" />, title: "Page 1" },
  { id: "p2", width: 595, height: 842, content: <InvoicePage page="p2" />, title: "Page 2" },
]

const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Bills: FileTextIcon,
  Payouts: WalletIcon,
  Instructors: UsersIcon,
  Reports: BarChartIcon,
}

const nav: AppShellNavItem[] = Object.keys(stripIcons).map((label) => ({
  label,
  icon: stripIcons[label],
  count: label === "Bills" ? "6" : undefined,
  active: label === "Bills",
}))

const tags: Record<Resolution, { label: string; tone: "success" | "warning" | "info" | "destructive" }> = {
  open: { label: "", tone: "warning" },
  accepted: { label: "Accepted", tone: "info" },
  queried: { label: "Queried", tone: "destructive" },
}

// Where ↑ and ↓ belong to the control itself.
const ownArrows = "input, textarea, select, [role=listbox], [role=menu], [role=separator], [role=toolbar]"

function ReconciliationBlock() {
  const [picked, setPicked] = React.useState<string | null>("leash")
  const [resolved, setResolved] = React.useState<Record<string, Resolution>>({})
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [approved, setApproved] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)

  const state = (line: Line): Resolution => resolved[line.id] ?? "open"
  // Accepted lines count at the invoice's figures, the rest as received.
  const checkedNet = lines.reduce((sum, line) => sum + (state(line) === "accepted" ? amount(line.invoiced) : amount(line.received)), 0)
  const checkedTotal = checkedNet * (1 + vatRate)
  const left = Math.round((invoiceTotal - checkedTotal) * 100) / 100
  const queried = lines.some((line) => state(line) === "queried")

  const pickedLine = lines.find((line) => line.id === picked) ?? null
  const at = pickedLine ? differing.indexOf(pickedLine) : -1

  const pick = (id: string) => {
    setPicked(id)
    setSheetOpen(true)
  }
  const resolve = (line: Line, resolution: Resolution) => {
    setResolved((all) => ({ ...all, [line.id]: resolution }))
    // On to the next difference still open, if any.
    const next = differing.find((each) => each.id !== line.id && state(each) === "open")
    if (next) setPicked(next.id)
  }

  // Shown on the invoice: every open difference, and the picked line.
  const marks = [
    ...lines.filter((line) => difference(line) && state(line) === "open").map(marksFor),
    ...(pickedLine && !(difference(pickedLine) && state(pickedLine) === "open") ? [marksFor(pickedLine)] : []),
    totalMark,
  ]

  // ↑ and ↓ move the pick through the lines; focus follows it.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target
    if (event.defaultPrevented || !(target instanceof HTMLTableRowElement) || target.closest(ownArrows)) return
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
    event.preventDefault()
    const index = lines.findIndex((line) => line.id === picked)
    const next = lines[Math.min(lines.length - 1, Math.max(0, index + (event.key === "ArrowUp" ? -1 : 1)))]
    setPicked(next.id)
    root.current?.querySelector<HTMLElement>(`[data-line="${next.id}"]`)?.focus({ preventScroll: false })
  }

  const foot = pickedLine ? (
    (() => {
      const why = difference(pickedLine)
      const resolution = state(pickedLine)
      if (!why)
        return (
          <Text>
            {pickedLine.item} matches the delivery note: {pickedLine.invoiced.qty} at {money(pickedLine.invoiced.price)}.
          </Text>
        )
      return (
        <div className="flex flex-col gap-3">
          <Text>
            {pickedLine.received
              ? `Invoiced ${pickedLine.invoiced.qty} at ${money(pickedLine.invoiced.price)}; received ${pickedLine.received.qty} at ${money(pickedLine.received.price)}.`
              : `Invoiced ${money(amount(pickedLine.invoiced))}; not on the order.`}
          </Text>
          {resolution === "open" ? (
            <div className="flex gap-2">
              <Button variant="secondary" className="flex-1" onClick={() => resolve(pickedLine, "accepted")}>
                Accept invoice figure
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => resolve(pickedLine, "queried")}>
                Query supplier
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setResolved((all) => ({ ...all, [pickedLine.id]: "open" }))}>
                {resolution === "accepted" ? "Undo accept" : "Withdraw query"}
              </Button>
            </div>
          )}
        </div>
      )
    })()
  ) : picked === "total" ? (
    <Text>
      The invoice asks {money(invoiceTotal)}; the lines as checked come to {money(checkedTotal)}.
    </Text>
  ) : (
    <Text>Pick a line to find it on the invoice.</Text>
  )

  return (
    <div ref={root} className="h-full" onKeyDown={onKeyDown}>
      <AppShell
        id="mare-reconciliation"
        contentAlign="top"
        brand={{ name: "Maré", logo: <AsteriskIcon /> }}
        nav={nav}
        settings={{ label: "Settings", icon: SettingsIcon }}
        breadcrumb={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbSection>Bills</BreadcrumbSection>
              <BreadcrumbItem className="min-w-0" aria-current="page">
                <span className="truncate">AP-2026-118</span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        header={
          <PageHeader look="toprow">
            <PageHeaderActions
              primary={{
                label: approved ? "Approved" : queried ? "On hold" : "Approve bill",
                disabled: approved || queried || left !== 0,
                onClick: () => setApproved(true),
              }}
            />
          </PageHeader>
        }
        aside={{
          title: "Invoice AP-2026-118",
          width: "half",
          stepper:
            at >= 0
              ? {
                  label: `${at + 1} of ${differing.length}`,
                  previousLabel: "Previous difference",
                  nextLabel: "Next difference",
                  onPrevious: at > 0 ? () => setPicked(differing[at - 1].id) : undefined,
                  onNext: at < differing.length - 1 ? () => setPicked(differing[at + 1].id) : undefined,
                }
              : undefined,
          children: (
            <DocumentViewer
              pages={pages}
              marks={marks}
              activeMark={picked}
              onMarkSelect={setPicked}
            />
          ),
          foot,
        }}
        asideSheetOpen={sheetOpen}
        onAsideSheetOpenChange={setSheetOpen}
      >
        <div className="flex flex-col gap-4">
          <Text>
            Atlântico Pranchas, 3 Nov 2026. Checked against delivery note DN-0412: {differing.length} of {lines.length} lines differ.
          </Text>
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Check</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lines.map((line) => {
                const why = difference(line)
                const resolution = state(line)
                const ours = line.received
                const selected = line.id === picked
                return (
                  <TableRow
                    key={line.id}
                    data-line={line.id}
                    data-state={selected ? "selected" : undefined}
                    aria-selected={selected}
                    tabIndex={selected || (!picked && line === lines[0]) ? 0 : -1}
                    onClick={() => pick(line.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        pick(line.id)
                      }
                    }}
                  >
                    <TableCell emphasis="strong">{line.item}</TableCell>
                    <TableCell numeric className="text-right">
                      {ours && ours.qty !== line.invoiced.qty ? <DiffValue from={ours.qty} to={line.invoiced.qty} /> : line.invoiced.qty}
                    </TableCell>
                    <TableCell numeric className="text-right">
                      {ours && ours.price !== line.invoiced.price ? (
                        <DiffValue from={money(ours.price)} to={money(line.invoiced.price)} />
                      ) : (
                        money(line.invoiced.price)
                      )}
                    </TableCell>
                    <TableCell numeric className="text-right">
                      {money(amount(line.invoiced))}
                    </TableCell>
                    <TableCell>
                      {why ? (
                        <Badge look="status" tone={tags[resolution].tone}>
                          {resolution === "open" ? why : tags[resolution].label}
                        </Badge>
                      ) : (
                        <Badge look="status" tone="success">
                          Matches
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
            <TableFooter>
              <TableTotalRow kind="subtotal">
                <TableCell colSpan={3}>Net, as checked</TableCell>
                <TableCell numeric className="text-right">
                  {money(checkedNet)}
                </TableCell>
                <TableCell />
              </TableTotalRow>
              <TableTotalRow kind="subtotal">
                <TableCell colSpan={3}>VAT 23%</TableCell>
                <TableCell numeric className="text-right">
                  {money(checkedNet * vatRate)}
                </TableCell>
                <TableCell />
              </TableTotalRow>
              <TableTotalRow
                kind="subtotal"
                data-line="total"
                data-state={picked === "total" ? "selected" : undefined}
                aria-selected={picked === "total"}
                tabIndex={picked === "total" ? 0 : -1}
                onClick={() => pick("total")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    pick("total")
                  }
                }}
              >
                <TableCell colSpan={3}>Invoice total</TableCell>
                <TableCell numeric className="text-right">
                  {money(invoiceTotal)}
                </TableCell>
                <TableCell />
              </TableTotalRow>
              <TableTotalRow kind={left === 0 ? "total" : "attention"}>
                <TableCell colSpan={3}>{left === 0 ? "Fully explained" : "Left to explain"}</TableCell>
                <TableCell numeric className="text-right">
                  {money(left)}
                </TableCell>
                <TableCell />
              </TableTotalRow>
            </TableFooter>
          </Table>
        </div>
      </AppShell>
    </div>
  )
}

export { ReconciliationBlock }
