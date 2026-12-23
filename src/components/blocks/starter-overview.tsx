"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import {
  AsteriskIcon,
  BarChartIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
  TriangleAlertIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellAside, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer, ChartHeatmap, type ChartConfig } from "@/components/ui/chart"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"
import { Link } from "@/components/ui/link"
import { PageHeader, PageHeaderActions, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StatCard, StatCardTabs } from "@/components/ui/stat-card"

// Overview starter: the first page of an app, a bare screen to start from,
// with no domain in it. Swap the metrics and the rows for the app's own.
// The top strip holds the trail ("Overview / Last 30 days", the period a
// switcher). The panel opens calm: the page's title, visible at the page
// title step (20 on 28), with its one action, then the figures at 28 in
// ink, a row of metric tabs (a chosen tab is a state, not a card) whose
// words hang on the panel's edge. Density grows down the page: the chosen
// metric over time in a section on a thin rule, then the latest records in
// a framed table (its section drops the rule: rules divide, boxes
// contain, never both). The chart has three views on a Segmented Control:
// a bar a day, or a heatmap of the last 12 months, by week (Year) or by
// weekday and hour (By hour). Parts sit the section interval apart (40 in an app).

// state "year" opens on the heatmap; the rest show the page under strain,
// to check before it ships: "long"
// (labels and names two and a half times as long, figures in the millions),
// "empty" (a new workspace with nothing in it) and "error" (the numbers did
// not load).

type StarterOverviewState = "demo" | "year" | "long" | "empty" | "error"

type Metric = "projects" | "items" | "people" | "hours"

type Period = "30" | "90"

type View = "days" | "year" | "hour"

const periods: { value: Period; label: string }[] = [
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
]

// A steady made up series for each metric, one bar a day, the last on
// Fri 4 Dec 2026. Each day is "4 Dec", read without a time zone.
const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function dayName(daysBefore: number) {
  const date = new Date(Date.UTC(2026, 11, 4 - daysBefore))
  return `${date.getUTCDate()} ${shortMonths[date.getUTCMonth()]}`
}

const series = (seed: number, base: number, days: number) =>
  Array.from({ length: days }, (_, day) => ({
    day: dayName(days - 1 - day),
    value: base + ((day * seed + 7) % 11) + Math.round(day / 6),
  }))

const metrics: {
  value: Metric
  label: string
  figure: Record<Period, string>
  change: { value: string; direction: "up" | "down" }
  title: string
  seed: number
  base: number
}[] = [
  { value: "projects", label: "Active projects", figure: { "30": "18", "90": "24" }, change: { value: "12%", direction: "up" }, title: "Projects started", seed: 3, base: 2 },
  { value: "items", label: "Items done", figure: { "30": "342", "90": "1,018" }, change: { value: "8%", direction: "up" }, title: "Items done", seed: 5, base: 6 },
  { value: "people", label: "People", figure: { "30": "26", "90": "26" }, change: { value: "4%", direction: "up" }, title: "People active", seed: 2, base: 14 },
  { value: "hours", label: "Hours logged", figure: { "30": "1,204", "90": "3,560" }, change: { value: "3%", direction: "down" }, title: "Hours logged", seed: 7, base: 30 },
]

// The heatmap's year: 52 full weeks, Monday to Sunday, up to 29 Nov 2026.
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const weekdayNames = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"]
const hours = Array.from({ length: 12 }, (_, index) => `${String(8 + index).padStart(2, "0")}:00`)
const dateOf = (row: number, column: number) => new Date(Date.UTC(2025, 11, 1 + column * 7 + row))
const dateName = (date: Date) => `${weekdays[(date.getUTCDay() + 6) % 7]} ${date.getUTCDate()} ${shortMonths[date.getUTCMonth()]}`

// A month's name over the first week that starts in it.
const weekLabels = Array.from({ length: 52 }, (_, column) => {
  const month = dateOf(0, column).getUTCMonth()
  return column === 0 || dateOf(0, column - 1).getUTCMonth() !== month ? shortMonths[month] : undefined
})

// Made up: busy in the middle of the week, quiet in August and at weekends.
const yearOf = (seed: number, base: number) =>
  weekdays.map((_, row) =>
    weekLabels.map((_, column) => {
      const month = dateOf(row, column).getUTCMonth()
      const season = month === 7 || month === 11 ? 0.4 : 1
      const weekday = [0.9, 1.2, 1.3, 1.1, 0.8, 0.15, 0.05][row]
      return Math.round((base + ((row * 13 + column * 7 * seed) % 11)) * season * weekday)
    })
  )

const hoursOf = (year: number[][]) =>
  year.map((row) => {
    const total = row.reduce((sum, value) => sum + value, 0)
    return [0.03, 0.09, 0.14, 0.13, 0.08, 0.05, 0.09, 0.13, 0.12, 0.08, 0.04, 0.02].map((share) => Math.round(total * share))
  })

const chartConfig = { value: { label: "Per day", color: "var(--primary)" } } satisfies ChartConfig

type Status = "Active" | "Paused" | "Done"

type Project = { id: string; name: string; owner: string; status: Status; updated: string }

const recent: Project[] = [
  { id: "P-101", name: "Website refresh", owner: "Ana Vieira", status: "Active", updated: "4 Dec 2026" },
  { id: "P-102", name: "Spring campaign", owner: "Miguel Costa", status: "Active", updated: "4 Dec 2026" },
  { id: "P-103", name: "Support handbook", owner: "Luísa Brito", status: "Paused", updated: "3 Dec 2026" },
  { id: "P-104", name: "Annual report", owner: "Pedro Matos", status: "Done", updated: "2 Dec 2026" },
  { id: "P-105", name: "New starter guide", owner: "Ana Vieira", status: "Active", updated: "2 Dec 2026" },
]

const tones: Record<Status, "success" | "warning" | "neutral"> = {
  Active: "success",
  Paused: "warning",
  Done: "neutral",
}

const helper = createDataTableColumns<Project>()

const columns = helper.columns([
  helper.accessor("name", { header: "Name", meta: { kind: "text", emphasis: "strong" } }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={tones[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("owner", { header: "Owner", meta: { kind: "person", emphasis: "muted" } }),
  helper.accessor("updated", { header: "Updated", meta: { kind: "date", align: "end", numeric: true } }),
])

const sections: { label: string; icon: IconComponent }[] = [
  { label: "Overview", icon: HomeIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "People", icon: UsersIcon },
  { label: "Reports", icon: BarChartIcon },
]

function Screen({ state, aside }: { state: StarterOverviewState; aside?: AppShellAside | null }) {
  const [metric, setMetric] = React.useState<Metric>("items")
  const [period, setPeriod] = React.useState<Period>("30")
  const [view, setView] = React.useState<View>(state === "year" ? "year" : "days")
  const current = metrics.find((each) => each.value === metric) ?? metrics[0]
  const currentPeriod = periods.find((each) => each.value === period) ?? periods[0]
  const days = Number(period)
  const data = React.useMemo(() => series(current.seed, current.base, days), [current, days])
  const heat = React.useMemo(() => {
    const year = yearOf(current.seed, current.base)
    return view === "hour" ? hoursOf(year) : year
  }, [current, view])
  const spans: Record<View, string> = {
    days: `Per day, ${currentPeriod.label.toLowerCase()}`,
    year: "By week, last 12 months",
    hour: "By weekday and hour, last 12 months",
  }
  const long = state === "long"
  const empty = state === "empty"
  const rows = empty ? [] : long ? recent.map((project) => ({ ...project, name: `${project.name} for the northern region, second half of the year, revised`, owner: `${project.owner} de Albuquerque e Vasconcelos` })) : recent
  const nav: AppShellNavItem[] = sections.map(({ label, icon }) => ({ label, icon, active: label === "Overview" }))

  return (
    <AppShell
      id="starter-overview"
      aside={aside ?? undefined}
      contentAlign="top"
      brand={{ name: "Workspace", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Overview</BreadcrumbSection>
            <BreadcrumbSwitcher label={currentPeriod.label} aria-label={`Period: ${currentPeriod.label}`}>
              <DropdownMenuRadioGroup
                value={period}
                onValueChange={(value) => {
                  const next = periods.find((each) => each.value === value)
                  if (next) setPeriod(next.value)
                }}
              >
                {periods.map((each) => (
                  <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                    {each.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </BreadcrumbSwitcher>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader>
          <PageHeaderRow className="@sm/page-header:items-center">
            <PageHeaderTitle>Overview</PageHeaderTitle>
            <PageHeaderActions primary={{ label: "New project" }} />
          </PageHeaderRow>
        </PageHeader>
      }
    >
      {state === "error" ? (
        <ErrorState>
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateTitle>The overview did not load</ErrorStateTitle>
            <ErrorStateDescription>Nothing is lost. Check the connection and try again.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <Button variant="outline">Try again</Button>
          </ErrorStateContent>
        </ErrorState>
      ) : (
      <div className="flex min-w-0 flex-col gap-10">
        <StatCardTabs
          aria-label={`Metrics, ${currentPeriod.label.toLowerCase()}`}
          value={metric}
          onValueChange={(value) => {
            const next = metrics.find((each) => each.value === value)
            if (next) setMetric(next.value)
          }}
        >
          {metrics.map((each) => (
            <StatCard
              key={each.value}
              look="tab"
              tabValue={each.value}
              label={long ? `${each.label} across every team this period` : each.label}
              value={empty ? "0" : long ? `${each.figure[period]},204,318` : each.figure[period]}
              change={empty ? undefined : each.change}
            />
          ))}
        </StatCardTabs>

        <Card>
          <CardHeader>
            <CardTitle>{current.title}</CardTitle>
            <CardDescription>{spans[view]}</CardDescription>
            {!empty && (
              <CardAction>
                <SegmentedControl
                  aria-label="View"
                  value={view}
                  onValueChange={(value) => {
                    if (value === "days" || value === "year" || value === "hour") setView(value)
                  }}
                >
                  <SegmentedControlItem value="days">Days</SegmentedControlItem>
                  <SegmentedControlItem value="year">Year</SegmentedControlItem>
                  <SegmentedControlItem value="hour">By hour</SegmentedControlItem>
                </SegmentedControl>
              </CardAction>
            )}
          </CardHeader>
          <CardContent>
            {empty ? (
              <Empty className="py-10">
                <EmptyHeader>
                  <EmptyMedia>
                    <BarChartIcon />
                  </EmptyMedia>
                  <EmptyTitle>Nothing to chart yet</EmptyTitle>
                  <EmptyDescription>The first day with work in it shows here.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : view !== "days" ? (
              <ChartHeatmap
                values={heat}
                columnLabels={view === "year" ? weekLabels : hours}
                rowLabels={["Mon", undefined, "Wed", undefined, "Fri", undefined, undefined]}
                squareColumns={52}
                phoneColumns={view === "year" ? 13 : undefined}
                describe={(row, column, value) => `${value} ${view === "year" ? `on ${dateName(dateOf(row, column))}` : `on ${weekdayNames[row]} at ${hours[column]}`}`}
                summary={`${current.title}, ${spans[view].toLowerCase()}. Busiest on Tuesdays and Wednesdays, quiet at weekends.`}
              />
            ) : (
            <ChartContainer config={chartConfig} className="h-40 w-full" aria-label={`${current.title} per day, ${currentPeriod.label.toLowerCase()}`}>
              <BarChart accessibilityLayer data={data} margin={{ left: 12, right: 12 }}>
                <XAxis
                  dataKey="day"
                  ticks={[data[0].day, data[Math.floor(days / 2)].day, data[days - 1].day]}
                  interval={0}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartBar dataKey="value" highlight={days - 1} />
              </BarChart>
            </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent projects</CardTitle>
            <CardAction>
              <Link href="#">View all</Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <DataTable
              id="starter-overview-table"
              columns={columns}
              data={rows}
              empty={
                <Empty className="py-10">
                  <EmptyHeader>
                    <EmptyMedia>
                      <FolderIcon />
                    </EmptyMedia>
                    <EmptyTitle>No projects yet</EmptyTitle>
                    <EmptyDescription>New project starts the first one.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              }
              getRowId={(project) => project.id}
              toolbar="none"
              pagination={false}
              phoneRow={(project) => ({
                title: project.name,
                description: `${project.owner}, ${project.updated}`,
                end: (
                  <Badge look="status" tone={tones[project.status]}>
                    {project.status}
                  </Badge>
                ),
              })}
            />
          </CardContent>
        </Card>
      </div>
      )}
    </AppShell>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own.
function StarterOverviewBlock({ state = "demo", aside }: { state?: StarterOverviewState; aside?: AppShellAside | null }) {
  return <Screen key={state} state={state} aside={aside} />
}

export { StarterOverviewBlock }
