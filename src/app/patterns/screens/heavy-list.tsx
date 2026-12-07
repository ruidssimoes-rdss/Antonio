"use client"

import * as React from "react"

import { AsteriskIcon, SearchIcon, TriangleAlertIcon } from "@/components/icons"
import { ActionBar } from "@/components/ui/action-bar"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AppShell } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbLink, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns, dataTableSelectColumn } from "@/components/ui/data-table"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { FilterAdd, FilterBar, FilterChip, FilterClear, FilterOptions } from "@/components/ui/filter-bar"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { StatCard } from "@/components/ui/stat-card"

import { euros, formatDate, nav, settings } from "./shared"

// The heavy list, a worked screen on the Patterns page: Maré's bookings,
// 340 rows across ten days, with worst-case data on purpose (long names,
// group bookings, every status at once). Before: every part added at the
// same weight. After: the same data and the same pieces, with the
// composition rules applied. The rule numbers in the comments are the
// Patterns page's.

type Status = "Confirmed" | "Pending" | "Cancelled" | "No-show" | "Waitlist" | "Refunded"
type Payment = "Paid" | "Part-paid" | "Unpaid" | "Refunded"

type Booking = {
  id: string
  student: string
  school: string
  instructor: string
  level: string
  date: string
  status: Status
  payment: Payment
  price: number
  balance: number
  source: string
}

const students = [
  "Marta Silva",
  "Maria Inês Albuquerque de Vasconcelos Sampaio",
  "Duarte Pereira",
  "Jean-Baptiste Lefèvre-Dumont",
  "Leonor Santos",
  "Team offsite, 14 people",
  "Gonçalo Martins",
  "Ana",
  "Carolina Rocha e Castro",
  "Francisco Almeida",
  "Siobhan O'Callaghan-Ní Bhriain",
  "Sofia Nunes",
  "Henrique Gomes",
  "Matilde Teixeira",
  "School trip, year 6, 22 pupils",
  "Rodrigo Pinto",
  "Tomás Amaro",
  "Beatriz Carvalho",
  "Wilhelmina van der Heijden-Oosterhuis",
  "Afonso Moreira",
]
const schools = ["Ericeira", "Peniche", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres", "Ericeira, Ribeira d'Ilhas"]
const instructors = ["Miguel Costa", "Pedro Matos", "Ana Vieira", "João Freitas", "Vasco Reis", "Luísa Brito", "Unassigned"]
const levels = ["Beginner", "Improver", "Private", "Group, 8+", "Surf camp, 5 days"]
const statuses: Status[] = ["Confirmed", "Confirmed", "Confirmed", "Pending", "Confirmed", "Cancelled", "No-show", "Waitlist", "Confirmed", "Refunded"]
const payments: Payment[] = ["Paid", "Paid", "Part-paid", "Unpaid", "Paid"]
const sources = ["Website", "Phone", "Walk-in", "Partner hotel", "Gift card", "Company invoice"]
const prices = [45, 55, 90, 120, 360, 640, 1240]
const times = ["08:00", "09:00", "09:30", "11:00", "11:30", "14:00", "16:00", "17:30"]

const bookings: Booking[] = Array.from({ length: 340 }, (_, index) => {
  const day = 1 + Math.floor(index / 34)
  const status = statuses[(index * 7) % statuses.length]
  const payment: Payment = status === "Refunded" ? "Refunded" : payments[(index * 3) % payments.length]
  const price = prices[(index * 5) % prices.length]
  const balance = payment === "Paid" || payment === "Refunded" ? 0 : payment === "Unpaid" ? price : Math.round(price / 2)
  return {
    id: `MR-${3100 + index}`,
    student: students[(index * 11) % students.length],
    school: schools[(index * 3) % schools.length],
    instructor: instructors[(index * 5) % instructors.length],
    level: levels[(index * 2) % levels.length],
    date: `2026-12-${String(day).padStart(2, "0")}T${times[index % times.length]}`,
    status,
    payment,
    price,
    balance,
    source: sources[(index * 13) % sources.length],
  }
})

type Tone = "success" | "warning" | "destructive" | "info" | "neutral"

// Before: every state in a colour, blue for whatever had no colour of its own.
const statusToneBefore: Record<Status, Tone> = {
  Confirmed: "success",
  Pending: "warning",
  Cancelled: "destructive",
  "No-show": "destructive",
  Waitlist: "info",
  Refunded: "info",
}
const paymentTone: Record<Payment, Tone> = {
  Paid: "success",
  "Part-paid": "warning",
  Unpaid: "destructive",
  Refunded: "info",
}

// After (rule 6): the job is chasing what is unpaid, so Payment is the one
// colour column: red for Unpaid, amber for Part-paid, the rest neutral.
// Status reads as plain text.
const paymentToneAfter: Record<Payment, Tone> = {
  Paid: "neutral",
  "Part-paid": "warning",
  Unpaid: "destructive",
  Refunded: "neutral",
}

const helper = createDataTableColumns<Booking>()

const columnsBefore = helper.columns([
  dataTableSelectColumn<Booking>(),
  helper.accessor("id", { header: "Booking", meta: { kind: "text", numeric: true } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("school", { header: "School", meta: { kind: "text" } }),
  helper.accessor("instructor", { header: "Instructor", meta: { kind: "person", emphasis: "muted" } }),
  helper.accessor("level", { header: "Lesson", meta: { kind: "text" }, cell: ({ getValue }) => <Badge variant="secondary">{getValue()}</Badge> }),
  helper.accessor("date", { header: "When", meta: { kind: "date", numeric: true }, cell: ({ getValue }) => formatDate(getValue()) }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={statusToneBefore[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("payment", {
    header: "Payment",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={paymentTone[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("price", { header: "Price", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("balance", { header: "Balance", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("source", { header: "Source", meta: { kind: "text", emphasis: "muted" } }),
])

// After (rule 8): who the row is, when, the figure the job is about, the
// one status, then the rest; Booking, Instructor, Price and Source wait
// under Columns.
const columnsAfter = helper.columns([
  dataTableSelectColumn<Booking>(),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("date", { header: "When", meta: { kind: "date", numeric: true }, cell: ({ getValue }) => formatDate(getValue()) }),
  helper.accessor("balance", {
    header: "Balance",
    meta: { kind: "number", align: "end", numeric: true },
    cell: ({ getValue }) => (getValue() ? euros.format(getValue()) : ""),
  }),
  helper.accessor("payment", {
    header: "Payment",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={paymentToneAfter[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("status", { header: "Status", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("level", { header: "Lesson", meta: { kind: "text", emphasis: "muted", truncate: true } }),
  helper.accessor("school", { header: "School", meta: { kind: "text", emphasis: "muted", truncate: true } }),
  helper.accessor("id", { header: "Booking", meta: { kind: "text", numeric: true } }),
  helper.accessor("instructor", { header: "Instructor", meta: { kind: "person", emphasis: "muted" } }),
  helper.accessor("price", { header: "Price", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("source", { header: "Source", meta: { kind: "text", emphasis: "muted" } }),
])

const views = ["All bookings", "Today", "Unpaid", "Needs attention", "Cancelled this week", "Company invoices"]

const filterFields = [
  { field: "Status", options: ["Confirmed", "Pending", "Cancelled", "No-show", "Waitlist", "Refunded"] },
  { field: "Payment", options: ["Paid", "Part-paid", "Unpaid", "Refunded"] },
  { field: "School", options: schools },
  { field: "Instructor", options: instructors },
] as const

type Filter = { field: (typeof filterFields)[number]["field"]; value: string }

function valueOf(booking: Booking, field: Filter["field"]) {
  return field === "Status" ? booking.status : field === "Payment" ? booking.payment : field === "School" ? booking.school : booking.instructor
}

// What both versions share: the view switcher, the search, the filters
// and the rows they leave.
function useBookings() {
  const [view, setView] = React.useState(views[0])
  const [search, setSearch] = React.useState("")
  const [filters, setFilters] = React.useState<Filter[]>([
    { field: "Payment", value: "Unpaid" },
    { field: "Payment", value: "Part-paid" },
    { field: "School", value: "Ericeira" },
    { field: "School", value: "Peniche" },
  ])
  const text = search.trim().toLowerCase()
  const shown = bookings.filter(
    (booking) =>
      (!text || `${booking.student} ${booking.id}`.toLowerCase().includes(text)) &&
      filterFields.every(({ field }) => {
        const values = filters.filter((each) => each.field === field).map((each) => each.value)
        return values.length === 0 || values.includes(valueOf(booking, field))
      })
  )
  const toggle = (field: Filter["field"], value: string) =>
    setFilters((current) =>
      current.some((each) => each.field === field && each.value === value)
        ? current.filter((each) => !(each.field === field && each.value === value))
        : [...current, { field, value }]
    )
  const days = Array.from(new Set(shown.map((booking) => booking.date.slice(0, 10))))
  const sum = (key: "price" | "balance") => euros.format(shown.reduce((total, booking) => total + booking[key], 0))

  const breadcrumb = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbSection>
          <BreadcrumbLink href="#">Bookings</BreadcrumbLink>
        </BreadcrumbSection>
        <BreadcrumbSwitcher label={view} aria-label={`Bookings view: ${view}`}>
          <DropdownMenuRadioGroup value={view} onValueChange={(value) => setView(String(value))}>
            {views.map((each) => (
              <DropdownMenuRadioItem key={each} value={each} closeOnClick>
                {each}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </BreadcrumbSwitcher>
      </BreadcrumbList>
    </Breadcrumb>
  )

  const filterChoices = filterFields.map(({ field, options }) => (
    <FilterOptions
      key={field}
      field={field}
      options={[...options]}
      selected={filters.filter((each) => each.field === field).map((each) => each.value)}
      onToggle={(value) => toggle(field, value)}
    />
  ))

  // On a phone, one Filters button with the count, as in Table with filters.
  const phoneFilters = (
    <FilterBar size="default" aria-label="Filters for bookings" className="md:hidden">
      <FilterAdd label={filters.length ? `Filters, ${filters.length}` : "Filters"}>{filterChoices}</FilterAdd>
    </FilterBar>
  )

  const filterBar = (
    <FilterBar size="default" aria-label="Filters for bookings" className="justify-end">
      {filters.map((filter) => (
        <FilterChip key={`${filter.field}-${filter.value}`} field={filter.field} value={filter.value} onRemove={() => toggle(filter.field, filter.value)} />
      ))}
      <FilterAdd>{filterChoices}</FilterAdd>
      {filters.length > 0 && <FilterClear onClick={() => setFilters([])} />}
    </FilterBar>
  )

  const empty = (
    <Empty className="py-10">
      <EmptyHeader>
        <EmptyMedia>
          <SearchIcon />
        </EmptyMedia>
        <EmptyTitle>No booking matches</EmptyTitle>
        <EmptyDescription>Try another name, or clear the filters.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )

  return { search, setSearch, text, shown, days, sum, breadcrumb, filterBar, phoneFilters, empty }
}

function HeavyListBefore() {
  const { search, setSearch, text, shown, days, sum, breadcrumb, filterBar, empty } = useBookings()
  return (
    <AppShell
      id="patterns-list-before"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav("Bookings", { Bookings: "340", Messages: "12" })}
      settings={settings}
      breadcrumb={breadcrumb}
      header={
        <PageHeader look="toprow">
          <PageHeaderActions
            secondary={[{ label: "Import" }, { label: "Export" }, { label: "Print manifests" }, { label: "Send reminders" }]}
            primary={{ label: "New booking" }}
          />
        </PageHeader>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Bookings this week" value="340" change={{ value: "18", direction: "up" }} />
          <StatCard label="Unpaid" value="€14,385.00" change={{ value: "6", direction: "up", good: "down" }} />
          <StatCard label="No-shows" value="34" change={{ value: "3", direction: "down", good: "down" }} />
          <StatCard label="Unassigned lessons" value="48" />
        </div>
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertTitle>23 bookings unpaid for more than 7 days</AlertTitle>
          <AlertDescription>Reminders went out on Mon 30 Nov. Three of them are company invoices past their due date.</AlertDescription>
          <AlertAction>
            <Button variant="outline">Review</Button>
          </AlertAction>
        </Alert>
        <DataTable
          id="patterns-list-before-table"
          columns={columnsBefore}
          data={shown}
          getRowId={(booking) => booking.id}
          toolbar="columns"
          groupBy={(booking) => booking.date.slice(0, 10)}
          groups={days.map((day, index) => ({
            id: day,
            label: formatDate(day),
            detail: `${shown.filter((booking) => booking.date.startsWith(day)).length} bookings`,
            defaultOpen: index < 2,
          }))}
          totals={[
            { label: "Outstanding", kind: "subtotal", values: { balance: sum("balance") } },
            { label: "Total", kind: "total", values: { price: sum("price"), balance: sum("balance") } },
          ]}
          controls={
            <>
              <SearchInput aria-label="Search bookings" placeholder="Search" value={search} onValueChange={setSearch} matches={text ? shown.length : undefined} total={bookings.length} />
              {filterBar}
            </>
          }
          phoneRow={(booking) => ({
            title: booking.student,
            description: formatDate(booking.date),
            end: (
              <Badge look="status" tone={statusToneBefore[booking.status]}>
                {booking.status}
              </Badge>
            ),
          })}
          empty={empty}
        />
      </div>
    </AppShell>
  )
}

function HeavyListAfter() {
  const { search, setSearch, text, shown, days, sum, breadcrumb, filterBar, phoneFilters, empty } = useBookings()
  const [selected, setSelected] = React.useState<string[]>([])
  return (
    <AppShell
      id="patterns-list-after"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav("Bookings", { Bookings: "340", Messages: "12" })}
      settings={settings}
      breadcrumb={breadcrumb}
      // Rule 2: one primary, one secondary, the rest in More.
      header={
        <PageHeader look="toprow">
          <PageHeaderActions secondary={[{ label: "Export" }]} more={[{ label: "Import" }, { label: "Print manifests" }]} primary={{ label: "New booking" }} />
        </PageHeader>
      }
      floating={
        <ActionBar count={selected.length} onClear={() => setSelected([])}>
          <Button variant="ghost">Send reminders</Button>
          <Button variant="ghost">Assign instructor</Button>
        </ActionBar>
      }
    >
      {/* Rules 3, 4 and 5: no metric cards (they described the week, not
          today's work), one warning, then the controls and the rows. */}
      <div className="flex flex-col gap-6">
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertTitle>23 bookings unpaid for more than 7 days</AlertTitle>
          <AlertDescription>Reminders went out on Mon 30 Nov. Three of them are company invoices past their due date.</AlertDescription>
          <AlertAction>
            {/* Rule 7: the action about these rows sits on what it answers. */}
            <Button variant="outline">Send reminders</Button>
          </AlertAction>
        </Alert>
        <DataTable
          id="patterns-list-after-table"
          columns={columnsAfter}
          defaultHidden={["id", "instructor", "price", "source"]}
          data={shown}
          getRowId={(booking) => booking.id}
          // Rules 8 and 9: the student stays in view while other columns
          // come back; the titles and the total stay while rows scroll.
          pinFirst
          pinHead
          selectedRowIds={selected}
          onSelectedRowIdsChange={setSelected}
          toolbar="columns"
          groupBy={(booking) => booking.date.slice(0, 10)}
          // Rule 9: over 50 rows, only the first day open.
          groups={days.map((day, index) => ({
            id: day,
            label: formatDate(day),
            detail: `${shown.filter((booking) => booking.date.startsWith(day)).length} bookings`,
            defaultOpen: index === 0,
          }))}
          totals={[{ label: "Outstanding", kind: "total", values: { balance: sum("balance") } }]}
          controls={
            <>
              <SearchInput
                aria-label="Search bookings"
                placeholder="Search bookings"
                expandable
                value={search}
                onValueChange={setSearch}
                matches={text ? shown.length : undefined}
                total={text ? bookings.length : undefined}
              />
              <div className="hidden md:contents">{filterBar}</div>
              {phoneFilters}
            </>
          }
          phoneRow={(booking) => ({
            title: booking.student,
            description: booking.balance ? `${formatDate(booking.date)}, ${euros.format(booking.balance)} due` : formatDate(booking.date),
            end: (
              <Badge look="status" tone={paymentToneAfter[booking.payment]}>
                {booking.payment}
              </Badge>
            ),
          })}
          empty={empty}
        />
      </div>
    </AppShell>
  )
}

export { HeavyListAfter, HeavyListBefore }
