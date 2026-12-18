"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  FileSearchIcon,
  FileTextIcon,
  HomeIcon,
  SettingsIcon,
  UploadIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { FileDropZone, FileList, FileListItem } from "@/components/ui/file-upload"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StatRow } from "@/components/ui/stat-row"
import { StatusDot } from "@/components/ui/status-dot"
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
import { Timeline, TimelineContent, TimelineGroup, TimelineItem, TimelineMark, TimelineTime, TimelineTitle } from "@/components/ui/timeline"

// Bills: the money a small business owes, as four screens of one app in the
// App Shell (Strip). List: every bill with what is owed, due and overdue
// over it, Search and a status switch on its toolbar; a row opens its bill.
// Bill: one bill as a record, its facts beside its lines and totals, and
// what happened to it under them; Pay bill settles it. Statement: a month
// of the bank account, each line matched to the bill or payout it paid, the
// unmatched ones in the attention tag, opening and closing balance over
// it. Import: a bank statement file dropped, read and shown before anything
// is saved, with the lines already in the books set aside. Controlled by
// `state` when given; its own rows and actions move between the four and
// tell onStateChange.

type BillsState = "list" | "bill" | "statement" | "import"

type Status = "To check" | "Differs" | "Approved" | "Paid" | "Overdue"

type Bill = { id: string; supplier: string; date: string; due: string; status: Status; amount: number }

const bills: Bill[] = [
  { id: "AP-2026-121", supplier: "Costa Wetsuits", date: "12 Nov 2026", due: "26 Nov 2026", status: "Approved", amount: 1845.0 },
  { id: "AP-2026-120", supplier: "Peniche Van Hire", date: "9 Nov 2026", due: "23 Nov 2026", status: "To check", amount: 412.5 },
  { id: "AP-2026-119", supplier: "Farol Insurance", date: "5 Nov 2026", due: "19 Nov 2026", status: "Overdue", amount: 286.0 },
  { id: "AP-2026-118", supplier: "Atlântico Pranchas", date: "3 Nov 2026", due: "17 Nov 2026", status: "Differs", amount: 3319.77 },
  { id: "AP-2026-117", supplier: "Onda Print", date: "29 Oct 2026", due: "12 Nov 2026", status: "Paid", amount: 164.82 },
  { id: "AP-2026-116", supplier: "Costa Wetsuits", date: "22 Oct 2026", due: "5 Nov 2026", status: "Paid", amount: 922.5 },
  { id: "AP-2026-115", supplier: "Baleal Beach Rent", date: "20 Oct 2026", due: "3 Nov 2026", status: "Paid", amount: 1200.0 },
]

const tones: Record<Status, "success" | "warning" | "info" | "destructive"> = {
  "To check": "info",
  Differs: "warning",
  Approved: "success",
  Paid: "success",
  Overdue: "destructive",
}

const filters = ["All", "Open", "Paid"] as const
type Filter = (typeof filters)[number]

const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })
const money = (value: number) => euro.format(value)
const sum = (rows: { amount: number }[]) => rows.reduce((total, row) => total + row.amount, 0)

// The bill the record screen shows: Costa Wetsuits, approved and waiting to
// be paid.
const lines = [
  { item: "Wetsuit 4/3, adult", qty: 10, price: 96 },
  { item: "Wetsuit 3/2, junior", qty: 6, price: 72 },
  { item: "Neoprene boots", qty: 12, price: 9 },
]
const net = lines.reduce((total, line) => total + line.qty * line.price, 0)
const vatRate = 0.23

// November on the bank account, newest first. A credit is positive.
type Entry = { date: string; text: string; match: string | null; amount: number }

const entries: Entry[] = [
  { date: "13 Nov", text: "Card payouts, week 45", match: "Payout 45", amount: 4218.4 },
  { date: "12 Nov", text: "Onda Print", match: "AP-2026-117", amount: -164.82 },
  { date: "10 Nov", text: "Transfer, ref 88120", match: null, amount: -240.0 },
  { date: "6 Nov", text: "Card payouts, week 44", match: "Payout 44", amount: 3906.15 },
  { date: "5 Nov", text: "Costa Wetsuits", match: "AP-2026-116", amount: -922.5 },
  { date: "3 Nov", text: "Baleal Beach Rent", match: "AP-2026-115", amount: -1200.0 },
  { date: "2 Nov", text: "Direct debit, energy", match: null, amount: -138.6 },
]
const opening = 12480.32

// What the dropped file held: two of its lines are in the books already.
const read: (Entry & { known?: boolean })[] = [
  { date: "20 Nov", text: "Card payouts, week 46", match: "Payout 46", amount: 4502.9 },
  { date: "19 Nov", text: "Farol Insurance", match: "AP-2026-119", amount: -286.0 },
  { date: "17 Nov", text: "Fuel, Peniche", match: null, amount: -74.3 },
  { date: "13 Nov", text: "Card payouts, week 45", match: "Payout 45", amount: 4218.4, known: true },
  { date: "12 Nov", text: "Onda Print", match: "AP-2026-117", amount: -164.82, known: true },
]

const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Bills: FileTextIcon,
  Bank: FileSearchIcon,
  Payouts: WalletIcon,
  Instructors: UsersIcon,
  Reports: BarChartIcon,
}

function Matched({ entry }: { entry: Entry }) {
  return entry.match ? (
    <Badge variant="secondary">{entry.match}</Badge>
  ) : (
    <Badge look="status" tone="warning">
      Unmatched
    </Badge>
  )
}

function BillsBlock({ state, onStateChange }: { state?: BillsState; onStateChange?: (state: BillsState) => void }) {
  const [own, setOwn] = React.useState<BillsState>("list")
  const current = state ?? own
  const [filter, setFilter] = React.useState<Filter>("All")
  const [query, setQuery] = React.useState("")
  const [paid, setPaid] = React.useState(false)
  const [file, setFile] = React.useState(true)
  const [imported, setImported] = React.useState(false)

  function go(next: BillsState) {
    setOwn(next)
    onStateChange?.(next)
  }

  const bank = current === "statement" || current === "import"
  const nav: AppShellNavItem[] = Object.keys(stripIcons).map((label) => ({
    label,
    icon: stripIcons[label],
    count: label === "Bills" ? "4" : undefined,
    active: label === (bank ? "Bank" : "Bills"),
    onClick: label === "Bills" ? () => go("list") : label === "Bank" ? () => go("statement") : undefined,
  }))

  const open = bills.filter((bill) => bill.status !== "Paid")
  const shown = bills
    .filter((bill) => (filter === "All" ? true : filter === "Paid" ? bill.status === "Paid" : bill.status !== "Paid"))
    .filter((bill) => `${bill.id} ${bill.supplier}`.toLowerCase().includes(query.trim().toLowerCase()))
  const fresh = read.filter((entry) => !entry.known)
  const closing = opening + sum(entries)

  const trail =
    current === "list" ? (
      <BreadcrumbItem aria-current="page">Bills</BreadcrumbItem>
    ) : current === "bill" ? (
      <>
        <BreadcrumbSection>
          <BreadcrumbLink href="#" onClick={() => go("list")}>
            Bills
          </BreadcrumbLink>
        </BreadcrumbSection>
        <BreadcrumbItem aria-current="page">AP-2026-121</BreadcrumbItem>
      </>
    ) : current === "statement" ? (
      <>
        <BreadcrumbSection>Bank</BreadcrumbSection>
        <BreadcrumbItem aria-current="page">November 2026</BreadcrumbItem>
      </>
    ) : (
      <>
        <BreadcrumbSection>
          <BreadcrumbLink href="#" onClick={() => go("statement")}>
            Bank
          </BreadcrumbLink>
        </BreadcrumbSection>
        <BreadcrumbItem aria-current="page">Import</BreadcrumbItem>
      </>
    )

  const primary =
    current === "list"
      ? { label: "New bill" }
      : current === "bill"
        ? { label: paid ? "Paid" : "Pay bill", disabled: paid, onClick: () => setPaid(true) }
        : current === "statement"
          ? { label: "Import statement", onClick: () => go("import") }
          : {
              label: imported ? "Imported" : `Import ${fresh.length} lines`,
              disabled: imported || !file,
              onClick: () => setImported(true),
            }

  return (
    <AppShell
      id="mare-bills"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>{trail}</BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions primary={primary} />
        </PageHeader>
      }
    >
      {current === "list" && (
        <div className="flex flex-col gap-4">
          <StatRow
            look="framed"
            items={[
              { label: "Owed", value: money(sum(open)) },
              { label: "Due this week", value: money(412.5) },
              { label: "Overdue", value: money(286) },
              { label: "Paid in November", value: money(164.82) },
            ]}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl aria-label="Bills shown" value={filter} onValueChange={(value) => setFilter(filters.find((each) => each === value) ?? "All")}>
              {filters.map((each) => (
                <SegmentedControlItem key={each} value={each}>
                  {each}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <SearchInput aria-label="Search bills" placeholder="Search bills" value={query} onValueChange={setQuery} />
          </div>
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Bill</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Dated</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((bill) => (
                <TableRow
                  key={bill.id}
                  tabIndex={0}
                  onClick={() => go("bill")}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") go("bill")
                  }}
                >
                  <TableCell emphasis="strong" numeric>
                    {bill.id}
                  </TableCell>
                  <TableCell>{bill.supplier}</TableCell>
                  <TableCell numeric>{bill.date}</TableCell>
                  <TableCell numeric>{bill.due}</TableCell>
                  <TableCell>
                    <Badge look="status" tone={tones[bill.status]}>
                      {bill.status}
                    </Badge>
                  </TableCell>
                  <TableCell numeric className="text-right">
                    {money(bill.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableTotalRow>
                <TableCell colSpan={5}>
                  {shown.length} {shown.length === 1 ? "bill" : "bills"}
                </TableCell>
                <TableCell numeric className="text-right">
                  {money(sum(shown))}
                </TableCell>
              </TableTotalRow>
            </TableFooter>
          </Table>
        </div>
      )}

      {current === "bill" && (
        <div className="flex flex-col gap-6">
          <DescriptionList layout="half">
            <DescriptionItem>
              <DescriptionTerm>Supplier</DescriptionTerm>
              <DescriptionDetails>Costa Wetsuits</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>Status</DescriptionTerm>
              <DescriptionDetails>
                <Badge look="status" tone="success">
                  {paid ? "Paid" : "Approved"}
                </Badge>
              </DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>Dated</DescriptionTerm>
              <DescriptionDetails>12 Nov 2026</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>Due</DescriptionTerm>
              <DescriptionDetails>26 Nov 2026, in 8 days</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>Delivery note</DescriptionTerm>
              <DescriptionDetails>DN-0431, all lines match</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>Pay to</DescriptionTerm>
              <DescriptionDetails>PT50 0035 0000 4411 2087 6001 5</DescriptionDetails>
            </DescriptionItem>
          </DescriptionList>
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lines.map((line) => (
                <TableRow key={line.item}>
                  <TableCell emphasis="strong">{line.item}</TableCell>
                  <TableCell numeric className="text-right">
                    {line.qty}
                  </TableCell>
                  <TableCell numeric className="text-right">
                    {money(line.price)}
                  </TableCell>
                  <TableCell numeric className="text-right">
                    {money(line.qty * line.price)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableTotalRow kind="subtotal">
                <TableCell colSpan={3}>Net</TableCell>
                <TableCell numeric className="text-right">
                  {money(net)}
                </TableCell>
              </TableTotalRow>
              <TableTotalRow kind="subtotal">
                <TableCell colSpan={3}>VAT 23%</TableCell>
                <TableCell numeric className="text-right">
                  {money(net * vatRate)}
                </TableCell>
              </TableTotalRow>
              <TableTotalRow>
                <TableCell colSpan={3}>{paid ? "Paid" : "To pay"}</TableCell>
                <TableCell numeric className="text-right">
                  {money(net * (1 + vatRate))}
                </TableCell>
              </TableTotalRow>
            </TableFooter>
          </Table>
          <Timeline>
            <TimelineGroup label="What happened">
              {paid && (
                <TimelineItem>
                  <TimelineMark>
                    <StatusDot tone="success" />
                  </TimelineMark>
                  <TimelineContent>
                    <TimelineTitle>
                      <Text inline variant="strong">Paid</Text> from the business account
                    </TimelineTitle>
                    <TimelineTime>Now</TimelineTime>
                  </TimelineContent>
                </TimelineItem>
              )}
              <TimelineItem>
                <TimelineMark>
                  <StatusDot tone="success" />
                </TimelineMark>
                <TimelineContent>
                  <TimelineTitle>
                    <Text inline variant="strong">Approved</Text> by Ana Vieira
                  </TimelineTitle>
                  <TimelineTime>14 Nov, 10:12</TimelineTime>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineMark>
                  <StatusDot tone="info" />
                </TimelineMark>
                <TimelineContent>
                  <TimelineTitle>
                    <Text inline variant="strong">Checked</Text> against delivery note DN-0431
                  </TimelineTitle>
                  <TimelineTime>13 Nov, 16:40</TimelineTime>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineMark>
                  <StatusDot />
                </TimelineMark>
                <TimelineContent>
                  <TimelineTitle>
                    <Text inline variant="strong">Received</Text> by email
                  </TimelineTitle>
                  <TimelineTime>12 Nov, 08:03</TimelineTime>
                </TimelineContent>
              </TimelineItem>
            </TimelineGroup>
          </Timeline>
        </div>
      )}

      {current === "statement" && (
        <div className="flex flex-col gap-4">
          <StatRow
            look="framed"
            items={[
              { label: "Opening balance", value: money(opening) },
              { label: "Money in", value: money(sum(entries.filter((entry) => entry.amount > 0))) },
              { label: "Money out", value: money(-sum(entries.filter((entry) => entry.amount < 0))) },
              { label: "Closing balance", value: money(closing) },
            ]}
          />
          <Text>
            Business account, 1 to 13 November. {entries.filter((entry) => !entry.match).length} of {entries.length} lines are not matched to a bill or a payout yet.
          </Text>
          <Lines rows={entries} />
        </div>
      )}

      {current === "import" && (
        <div className="flex flex-col gap-4">
          {file ? (
            <FileList aria-label="Statement to import">
              <FileListItem name="statement-2026-11.pdf" size={184320} onRemove={imported ? undefined : () => setFile(false)} />
            </FileList>
          ) : (
            <FileDropZone
              multiple={false}
              accept=".pdf,.csv"
              title="Drop a bank statement here or browse"
              hint="PDF or CSV. Nothing is saved until you import."
              onBrowse={() => setFile(true)}
            />
          )}
          {file && (
            <>
              <Text>
                {imported
                  ? `${fresh.length} lines imported. ${read.length - fresh.length} were in the books already and were left out.`
                  : `${read.length} lines read. ${read.length - fresh.length} are in the books already and will be left out.`}
              </Text>
              <Lines rows={read} />
              {imported && (
                <div className="flex">
                  <Button variant="secondary" onClick={() => go("statement")}>
                    <UploadIcon data-icon="inline-start" />
                    Back to the statement
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </AppShell>
  )
}

// Statement lines: the date, what the bank wrote, what it paid, the amount.
function Lines({ rows }: { rows: (Entry & { known?: boolean })[] }) {
  return (
    <Table bordered>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Matched to</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((entry) => (
          <TableRow key={`${entry.date} ${entry.text}`}>
            <TableCell numeric emphasis={entry.known ? "muted" : undefined}>
              {entry.date}
            </TableCell>
            <TableCell emphasis={entry.known ? "muted" : "strong"}>{entry.text}</TableCell>
            <TableCell>{entry.known ? <Badge variant="outline">Already in the books</Badge> : <Matched entry={entry} />}</TableCell>
            <TableCell numeric emphasis={entry.known ? "muted" : undefined} className="text-right">
              {money(entry.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export { BillsBlock }
export type { BillsState }
