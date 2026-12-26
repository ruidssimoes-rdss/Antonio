"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import { BarChartIcon, CalendarIcon, PlusIcon, TriangleAlertIcon } from "@/components/icons"
import { Person, PersonName, school } from "@/components/school"
import { AppShell, type AppShellAside } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { StatCard, StatCardTabs } from "@/components/ui/stat-card"
import { Text } from "@/components/ui/text"

// Overview starter: the first page of an app, in the App Shell (List), told
// with a surf school's day. It answers three questions in order: how is it
// going (four figures), what is worth knowing about it (one chart), what is
// there to do now (who waits for an answer, and today's lessons). A figure is
// a tab: choosing it changes the chart. The chart's title is what the chart
// shows, in a sentence, and only the days that sentence is about are drawn in
// ink; the rest are grey. What was measured is the quiet line under it. An
// answer is given where the question stands, and its row says what became of
// it, with Undo. Swap the figures and the rows for the app's own.
//
// state shows the page under strain, to check before it ships: "long" (names
// and labels two and a half times as long, figures in the millions), "empty"
// (a new school with nothing in it) and "error" (the numbers did not load).

type StarterOverviewState = "demo" | "long" | "empty" | "error"

type Metric = "lessons" | "taken" | "students" | "cancelled"

const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// The last 30 days, up to Wednesday 2 December 2026, read without a time zone.
const days = Array.from({ length: 30 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 10, 3 + index))
  return { name: `${date.getUTCDate()} ${shortMonths[date.getUTCMonth()]}`, weekday: date.getUTCDay() }
})
const saturdays = days.flatMap(({ weekday }, index) => (weekday === 6 ? [index] : []))
const at = (...names: string[]) => days.flatMap(({ name }, index) => (names.includes(name) ? [index] : []))

const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const plain = new Intl.NumberFormat("en-GB")

const metrics: {
  value: Metric
  label: string
  change: { value: string; direction: "up" | "down"; good?: "up" | "down" }
  // What the chart shows, said as a sentence, and the days it is about.
  finding: string
  measured: string
  key: number[]
  series: number[]
  format: (value: number) => string
}[] = [
  {
    value: "lessons",
    label: "Lessons taught",
    change: { value: "12%", direction: "up" },
    finding: "Saturday 21 November was the busiest day, with 14 lessons",
    measured: "Lessons a day, last 30 days",
    key: at("21 Nov"),
    series: [4, 5, 4, 5, 9, 8, 3, 4, 4, 5, 6, 10, 8, 3, 4, 5, 1, 6, 14, 9, 4, 4, 5, 5, 6, 11, 8, 3, 5, 6],
    format: plain.format,
  },
  {
    value: "taken",
    label: "Taken",
    change: { value: "8%", direction: "up" },
    finding: "Four Saturdays brought in a third of the money",
    measured: "Euros a day, last 30 days",
    key: saturdays,
    series: [180, 225, 190, 240, 690, 430, 135, 180, 190, 225, 270, 745, 420, 135, 190, 230, 45, 280, 980, 460, 180, 190, 225, 235, 280, 810, 415, 135, 225, 270],
    format: euros.format,
  },
  {
    value: "students",
    label: "New students",
    change: { value: "4", direction: "up" },
    finding: "The open day on 15 November brought 11 of the 42 new students",
    measured: "First bookings a day, last 30 days",
    key: at("15 Nov"),
    series: [1, 0, 1, 1, 2, 3, 0, 1, 0, 1, 1, 3, 11, 2, 1, 1, 0, 1, 3, 2, 0, 1, 0, 1, 1, 2, 1, 0, 1, 0],
    format: plain.format,
  },
  {
    value: "cancelled",
    label: "Cancelled",
    change: { value: "3", direction: "down", good: "down" },
    finding: "Wind on 19 November took 5 of the 9 cancelled lessons",
    measured: "Lessons cancelled a day, last 30 days",
    key: at("19 Nov"),
    series: [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    format: plain.format,
  },
]

const chartConfig = { value: { label: "Per day", color: "var(--primary)" } } satisfies ChartConfig

type Status = "Checked in" | "Confirmed" | "Not paid"

type Lesson = { id: string; time: string; student: string; what: string; instructor: string; school: string; status: Status }

const lessons: Lesson[] = [
  { id: "l6", time: "09:00", student: "Sofia Nunes", what: "Private", instructor: "Miguel Costa", school: "Costa da Caparica", status: "Checked in" },
  { id: "l7", time: "11:30", student: "Matilde Teixeira", what: "Improver", instructor: "Ana Vieira", school: "Ericeira", status: "Confirmed" },
  { id: "l8", time: "16:00", student: "Francisco Almeida", what: "Group of 8", instructor: "Miguel Costa", school: "Peniche", status: "Not paid" },
]

const tones: Record<Status, "success" | "info" | "warning"> = { "Checked in": "success", Confirmed: "info", "Not paid": "warning" }

const helper = createDataTableColumns<Lesson>()

const columns = helper.columns([
  helper.accessor("time", { header: "Time", meta: { kind: "date", numeric: true } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" }, cell: ({ getValue }) => <PersonName name={getValue()} /> }),
  helper.accessor("what", { header: "Lesson", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("instructor", { header: "Instructor", meta: { kind: "person", emphasis: "muted" }, cell: ({ getValue }) => <PersonName name={getValue()} /> }),
  helper.accessor("school", { header: "Beach", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={tones[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
])

const waiting = [
  { id: "leonor", from: "Leonor Santos", asks: "Friday doesn't work, is there anything on Saturday?", answer: "Offer 11:00", done: "Offered Saturday at 11:00" },
  { id: "duarte", from: "Duarte Pereira", asks: "€90 for Tuesday was refused, second try", answer: "Send a new link", done: "New link sent" },
  { id: "carolina", from: "Carolina Rocha", asks: "Can my son join on Saturday? He is nine", answer: "Add him", done: "Added to Saturday, 09:00" },
]

const longer = " de Albuquerque e Vasconcelos"

function Screen({ state, aside }: { state: StarterOverviewState; aside?: AppShellAside | null }) {
  const [metric, setMetric] = React.useState<Metric>("taken")
  const [answered, setAnswered] = React.useState<string[]>([])
  const current = metrics.find((each) => each.value === metric) ?? metrics[0]
  const data = React.useMemo(() => days.map(({ name }, index) => ({ day: name, value: current.series[index] })), [current])
  const long = state === "long"
  const empty = state === "empty"
  const rows = empty ? [] : long ? lessons.map((lesson) => ({ ...lesson, student: `${lesson.student}${longer}`, instructor: `${lesson.instructor}${longer}` })) : lessons
  const asks = empty ? [] : waiting
  const left = asks.filter(({ id }) => !answered.includes(id)).length

  return (
    <AppShell
      id="starter-overview"
      {...school("Overview", { counts: empty ? { Bookings: 0, Messages: 0 } : { Messages: left } })}
      aside={aside ?? undefined}
      contentAlign="top"
      stripActions={<Button>New booking</Button>}
      phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: () => {} } }}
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
            aria-label="Figures, last 30 days"
            value={metric}
            onValueChange={(value) => {
              const next = metrics.find((each) => each.value === value)
              if (next) setMetric(next.value)
            }}
          >
            {metrics.map((each) => {
              const total = each.series.reduce((sum, value) => sum + value, 0)
              return (
                <StatCard
                  key={each.value}
                  look="tab"
                  tabValue={each.value}
                  label={long ? `${each.label} across every beach this season` : each.label}
                  value={each.format(empty ? 0 : long ? total * 1204 : total)}
                  change={empty ? undefined : each.change}
                />
              )
            })}
          </StatCardTabs>

          <Card>
            <CardHeader>
              <CardTitle>{empty ? "Nothing to show yet" : current.finding}</CardTitle>
              <CardDescription>{current.measured}</CardDescription>
            </CardHeader>
            <CardContent>
              {empty ? (
                <Empty className="py-10">
                  <EmptyHeader>
                    <EmptyMedia>
                      <BarChartIcon />
                    </EmptyMedia>
                    <EmptyTitle>No lessons taught yet</EmptyTitle>
                    <EmptyDescription>The first day with a lesson in it shows here.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              ) : (
                <ChartContainer config={chartConfig} className="h-48 w-full" aria-label={`${current.finding}. ${current.measured}.`}>
                  <BarChart accessibilityLayer data={data} margin={{ left: 12, right: 12 }}>
                    <XAxis dataKey="day" ticks={[data[0].day, data[14].day, data[29].day]} interval={0} tickLine={false} axisLine={false} />
                    <ChartBar dataKey="value" highlight={current.key} />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{empty || !left ? "Nobody is waiting" : left === 1 ? "1 person is waiting for you" : `${left} people are waiting for you`}</CardTitle>
              <CardAction>
                <Link href="#">Messages</Link>
              </CardAction>
            </CardHeader>
            <CardContent>
              {asks.length > 0 && (
                <ItemGroup className="-mx-2.5 w-auto">
                  {asks.map(({ id, from, asks: words, answer, done }) => {
                    const settled = answered.includes(id)
                    return (
                      <Item key={id} size="sm">
                        <ItemMedia>
                          <Person name={from} />
                        </ItemMedia>
                        <ItemContent>
                          <ItemTitle>{long ? `${from}${longer}` : from}</ItemTitle>
                          <ItemDescription role={settled ? "status" : undefined}>{settled ? done : words}</ItemDescription>
                        </ItemContent>
                        <ItemActions>
                          <Button
                            variant={settled ? "ghost" : "outline"}
                            size="sm"
                            onClick={() => setAnswered((all) => (settled ? all.filter((each) => each !== id) : [...all, id]))}
                          >
                            {settled ? "Undo" : answer}
                          </Button>
                        </ItemActions>
                      </Item>
                    )
                  })}
                </ItemGroup>
              )}
              {empty && <Text variant="muted">New messages that need an answer show here.</Text>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today</CardTitle>
              <CardAction>
                <Link href="#">Calendar</Link>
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
                        <CalendarIcon />
                      </EmptyMedia>
                      <EmptyTitle>No lessons today</EmptyTitle>
                      <EmptyDescription>New booking starts the first one.</EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                }
                getRowId={(lesson) => lesson.id}
                toolbar="none"
                pagination={false}
                phoneRow={(lesson) => ({
                  media: <Person name={lesson.student} />,
          title: lesson.student,
                  description: `${lesson.time}, ${lesson.what}, ${lesson.school}`,
                  end: (
                    <Badge look="status" tone={tones[lesson.status]}>
                      {lesson.status}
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
