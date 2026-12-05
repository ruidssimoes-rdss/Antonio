"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"
import { Meter } from "@/components/ui/meter"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { PeriodPicker, type Period } from "@/components/ui/period-picker"
import { StatCard, StatCardTabs } from "@/components/ui/stat-card"
import { Text } from "@/components/ui/text"

// Billing and usage: what the Maré account uses this month and what it
// will cost, in the App Shell (Strip). One job: check this period's use
// against the plan before the invoice goes out. The top row: "Billing /
// Usage" (the switcher picks Usage or Invoices), Change plan, and
// Download invoices in More. Two bands before the content: the plan in one
// line with the Period Picker at its end, then four metric tabs (one radio
// group). The chosen metric's section shows its use against the plan's
// limit as a Meter in blocks, and each day of the period as bars, the
// busiest day marked. Then the period's charges in the framed Data Table,
// the bill as its totals (the totals row is the bill, so no tab repeats it).
// Invoices: every month's invoice, its status the one colour column.

type MetricId = "bookings" | "reminders" | "storage" | "instructors"
type View = "usage" | "invoices"

const views: { value: View; label: string }[] = [
  { value: "usage", label: "Usage" },
  { value: "invoices", label: "Invoices" },
]

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// Bookings handled each month of 2026, January to November: the swell
// season from June to September.
const monthBookings = [412, 388, 506, 690, 842, 1190, 1460, 1488, 1302, 1046, 1284]

const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })
const whole = new Intl.NumberFormat("en-GB")

const plan = { name: "Team", price: 149, bookings: 1500, reminders: 5000, storage: 10, instructors: 15 }
const fees = { booking: 0.04, reminder: 0.003 }

// One month's use, from its bookings: reminders follow bookings, storage
// grows a little each month, instructors follow the season.
function usageOf(month: number) {
  const bookings = monthBookings[month]
  return {
    bookings,
    reminders: Math.round(bookings * 3.05),
    storage: Math.round((3.4 + month * 0.26) * 10) / 10,
    instructors: Math.min(plan.instructors, 8 + Math.round(bookings / 220)),
    days: new Date(Date.UTC(2026, month + 1, 0)).getUTCDate(),
  }
}

// Each day's share of the month: weekends busier, a steady wobble.
function dailyOf(month: number, total: number, days: number) {
  let seed = 11 + month
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const weights = Array.from({ length: days }, (_, index) => {
    const weekday = new Date(Date.UTC(2026, month, index + 1)).getUTCDay()
    return (weekday === 0 || weekday === 6 ? 1.7 : 1) * (0.7 + random() * 0.6)
  })
  const sum = weights.reduce((a, b) => a + b, 0)
  return weights.map((weight, index) => ({ day: index + 1, value: Math.round((weight / sum) * total) }))
}

type Metric = {
  value: MetricId
  label: string
  title: string
  figure: (use: ReturnType<typeof usageOf>) => string
  used: (use: ReturnType<typeof usageOf>) => number
  limit: number
  unit: (value: number) => string
  // Per day as bars, or none for what is a level rather than a count.
  daily: boolean
}

const metrics: Metric[] = [
  {
    value: "bookings",
    label: "Bookings handled",
    title: "Bookings",
    figure: (use) => whole.format(use.bookings),
    used: (use) => use.bookings,
    limit: plan.bookings,
    unit: (value) => `${whole.format(value)} bookings`,
    daily: true,
  },
  {
    value: "reminders",
    label: "Text reminders",
    title: "Text reminders",
    figure: (use) => whole.format(use.reminders),
    used: (use) => use.reminders,
    limit: plan.reminders,
    unit: (value) => `${whole.format(value)} reminders`,
    daily: true,
  },
  {
    value: "storage",
    label: "Storage",
    title: "Storage",
    figure: (use) => `${use.storage.toFixed(1)} GB`,
    used: (use) => use.storage,
    limit: plan.storage,
    unit: (value) => `${value.toFixed(1)} GB`,
    daily: false,
  },
  {
    value: "instructors",
    label: "Instructor seats",
    title: "Instructor seats",
    figure: (use) => `${use.instructors} of ${plan.instructors}`,
    used: (use) => use.instructors,
    limit: plan.instructors,
    unit: (value) => `${value} seats`,
    daily: false,
  },
]

type Charge = { id: string; item: string; quantity: string; rate: string; amount: number }

const chargeHelper = createDataTableColumns<Charge>()
const chargeColumns = chargeHelper.columns([
  chargeHelper.accessor("item", { header: "Item", meta: { kind: "text", emphasis: "strong" } }),
  chargeHelper.accessor("quantity", { header: "Quantity", meta: { kind: "number", align: "end", numeric: true } }),
  chargeHelper.accessor("rate", { header: "Rate", meta: { kind: "number", align: "end", numeric: true } }),
  chargeHelper.accessor("amount", {
    header: "Amount",
    meta: { kind: "number", align: "end", numeric: true },
    cell: ({ getValue }) => euros.format(getValue()),
  }),
])

type InvoiceStatus = "Paid" | "Due" | "Failed"
type Invoice = { id: string; period: string; issued: string; amount: number; status: InvoiceStatus }

const invoiceTones: Record<InvoiceStatus, "success" | "warning" | "destructive"> = {
  Paid: "success",
  Due: "warning",
  Failed: "destructive",
}

const vat = 0.23

function billOf(month: number) {
  const use = usageOf(month)
  const lines: Charge[] = [
    { id: "plan", item: `${plan.name} plan`, quantity: "1", rate: euros.format(plan.price), amount: plan.price },
    {
      id: "bookings",
      item: "Booking fees",
      quantity: whole.format(use.bookings),
      rate: euros.format(fees.booking),
      amount: Math.round(use.bookings * fees.booking * 100) / 100,
    },
    {
      id: "reminders",
      item: "Text reminders",
      quantity: whole.format(use.reminders),
      rate: "€0.003",
      amount: Math.round(use.reminders * fees.reminder * 100) / 100,
    },
  ]
  const net = lines.reduce((sum, line) => sum + line.amount, 0)
  const tax = Math.round(net * vat * 100) / 100
  return { lines, net, tax, total: Math.round((net + tax) * 100) / 100 }
}

const invoices: Invoice[] = monthBookings
  .map((_, month) => ({
    id: `MR-INV-26${String(month + 1).padStart(2, "0")}`,
    period: `${monthNames[month]} 2026`,
    issued: month === 10 ? "Due Tue 1 Dec" : `1 ${shortMonths[(month + 1) % 12]}`,
    amount: billOf(month).total,
    status: (month === 10 ? "Due" : month === 7 ? "Failed" : "Paid") as InvoiceStatus,
  }))
  .reverse()

const invoiceHelper = createDataTableColumns<Invoice>()
const invoiceColumns = invoiceHelper.columns([
  invoiceHelper.accessor("period", { header: "Period", meta: { kind: "date", emphasis: "strong" } }),
  invoiceHelper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={invoiceTones[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  invoiceHelper.accessor("id", { header: "Invoice", meta: { kind: "text", emphasis: "muted", numeric: true } }),
  invoiceHelper.accessor("issued", { header: "Issued", meta: { kind: "date", numeric: true } }),
  invoiceHelper.accessor("amount", {
    header: "Amount",
    meta: { kind: "number", align: "end", numeric: true },
    cell: ({ getValue }) => euros.format(getValue()),
  }),
])

const chartConfig = { value: { label: "Per day", color: "var(--primary)" } } satisfies ChartConfig

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Each row's icon, for the folded sidebar.
const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Schools: SchoolIcon,
  Instructors: UsersIcon,
  Students: CircleUserIcon,
  Lessons: SurfboardIcon,
  Payouts: WalletIcon,
  Reviews: StarIcon,
  Messages: MessagesIcon,
  Reports: BarChartIcon,
}

function BillingUsageBlock() {
  const [view, setView] = React.useState<View>("usage")
  const [period, setPeriod] = React.useState<Period>({ kind: "month", key: "2026-11" })
  const [metricId, setMetricId] = React.useState<MetricId>("bookings")
  const currentView = views.find((each) => each.value === view) ?? views[0]
  const month = period.kind === "month" ? Number(period.key.slice(5, 7)) - 1 : 10
  const use = usageOf(month)
  const metric = metrics.find((each) => each.value === metricId) ?? metrics[0]
  const used = metric.used(use)
  const daily = React.useMemo(() => dailyOf(month, metric.daily ? used : 0, use.days), [month, metric.daily, used, use.days])
  const busiest = daily.reduce((best, each, index) => (each.value > daily[best].value ? index : best), 0)
  const bill = billOf(month)
  const monthName = `${monthNames[month]} 2026`
  const nav: AppShellNavItem[] = stripNav.map((label) => ({ label, icon: stripIcons[label], count: label === "Bookings" ? "104" : undefined }))

  const actions = <PageHeaderActions primary={{ label: "Change plan" }} more={[{ label: "Download invoices" }]} />
  return (
    <AppShell
      id="mare-billing"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon, active: true }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Settings</BreadcrumbSection>
            <BreadcrumbSection>Billing</BreadcrumbSection>
            <BreadcrumbSwitcher label={currentView.label} aria-label={`Billing view: ${currentView.label}`}>
                <DropdownMenuRadioGroup
                  value={view}
                  onValueChange={(value) => {
                    const next = views.find((each) => each.value === value)
                    if (next) setView(next.value)
                  }}
                >
                  {views.map((each) => (
                    <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                      {each.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </BreadcrumbSwitcher>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={<PageHeader look="toprow">{actions}</PageHeader>}
    >
      {view === "usage" ? (
        <div className="flex min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <Text variant="strong">
                  {plan.name} plan, {euros.format(plan.price)} a month
                </Text>
                <Text variant="quiet">Renews on 1 December. Fees are charged on what is used past the plan.</Text>
              </div>
              <PeriodPicker
                value={period}
                onValueChange={setPeriod}
                kinds={["month"]}
                bounds={{ from: new Date(2026, 0, 1), to: new Date(2026, 10, 30) }}
                status={(each) => (each.kind === "month" && each.key === "2026-11" ? "partial" : undefined)}
              />
            </div>
            <StatCardTabs
              aria-label={`Usage, ${monthName}`}
              value={metricId}
              onValueChange={(value) => {
                const next = metrics.find((each) => each.value === value)
                if (next) setMetricId(next.value)
              }}
            >
              {metrics.map((each) => (
                <StatCard key={each.value} look="tab" tabValue={each.value} label={each.label} value={each.figure(use)} />
              ))}
            </StatCardTabs>
          </div>

          <Card look="section">
            <CardHeader>
              <CardTitle>{metric.title}</CardTitle>
              <CardDescription>
                {monthName}, against the {plan.name} plan
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <Meter
                look="blocks"
                label={`${metric.title} used`}
                value={used}
                max={metric.limit}
                warning={metric.limit * 0.8}
                danger={metric.limit}
                valueText={`${whole.format(used)} of ${metric.unit(metric.limit)}`}
              />
              {metric.daily ? (
                <ChartContainer config={chartConfig} className="h-32 w-full" aria-label={`${metric.title} per day, ${monthName}`}>
                  <BarChart accessibilityLayer data={daily} margin={{ left: 12, right: 12 }}>
                    <XAxis
                      dataKey="day"
                      ticks={[1, 15, use.days]}
                      interval={0}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(day: number) => `${day} ${shortMonths[month]}`}
                    />
                    <ChartBar dataKey="value" highlight={busiest} />
                  </BarChart>
                </ChartContainer>
              ) : (
                <Text>
                  {metric.value === "storage"
                    ? "Storage is the level at the end of the period: student waivers, lesson photos and invoices."
                    : "Seats are the instructors who taught at least one lesson in the period."}
                </Text>
              )}
            </CardContent>
          </Card>

          <Card look="section">
            <CardHeader>
              <CardTitle>Charges</CardTitle>
              <CardDescription>{month === 10 ? `${monthName}, so far` : monthName}</CardDescription>
              <CardAction>
                <Badge variant="secondary">{month === 10 ? "Open" : "Invoiced"}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <DataTable
                id="mare-billing-charges"
                columns={chargeColumns}
                data={bill.lines}
                getRowId={(line) => line.id}
                toolbar="none"
                pagination={false}
                totals={[
                  { kind: "subtotal", label: "Before VAT", values: { amount: euros.format(bill.net) } },
                  { kind: "subtotal", label: "VAT 23%", values: { amount: euros.format(bill.tax) } },
                  { kind: "total", label: month === 10 ? "Bill so far" : "Bill", values: { amount: euros.format(bill.total) } },
                ]}
                phoneRow={(line) => ({ title: line.item, description: `${line.quantity} at ${line.rate}`, end: euros.format(line.amount) })}
              />
            </CardContent>
          </Card>
        </div>
      ) : (
        <DataTable
          id="mare-billing-invoices"
          columns={invoiceColumns}
          data={invoices}
          getRowId={(invoice) => invoice.id}
          toolbar="none"
          pageSize={12}
          phoneRow={(invoice) => ({
            title: invoice.period,
            description: `${invoice.id}, ${euros.format(invoice.amount)}`,
            end: (
              <Badge look="status" tone={invoiceTones[invoice.status]}>
                {invoice.status}
              </Badge>
            ),
          })}
        />
      )}
    </AppShell>
  )
}

export { BillingUsageBlock }
