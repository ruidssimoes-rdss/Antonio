"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import { BarChartIcon, CalendarIcon, MessagesIcon, PlusIcon, TriangleAlertIcon } from "@/components/icons"
import { BookingFigure, BookingRecord, DayFigure, Person, PersonName, SeaLine, bookingNeeds, school, type Booking } from "@/components/school"
import { AppShell, type AppShellAside } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Item, ItemActions, ItemContent, ItemCount, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { StatCard, StatCardTabs } from "@/components/ui/stat-card"
import { Text } from "@/components/ui/text"
import { Toaster, toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Overview starter: the first page of an app, in the App Shell (List), told
// with a surf school's day. It keeps the picture over the page on a tablet too
// (stage.keep), as the one page that does. On it stands the one thing
// that decides the day, large (the sea), and a line of the day with everyone
// who comes on it. The page says what is next and how long until it, then
// who waits for an answer, then the days after. A row, or a face on the
// line, opens the booking in a column beside the page. On an upright tablet it
// takes the whole screen, and on a phone the page's place, where the picture
// shows that booking's hour. A desktop has no picture: the sea is one line at
// the top of the page. A status is there only when it asks for something. Swap the figure and the rows for the app's
// own.
//
// state "open" has a booking open, "new" the New booking sheet, and "figures"
// is the same job for an app led by numbers: four figures, one chart that
// says what it shows, who waits, and a table. The others show the page under
// strain, to check before it ships: "long" (names and labels two and a half
// times as long, figures in the millions), "empty" (a new school with
// nothing in it) and "error" (the page did not load).

type StarterOverviewState = "demo" | "open" | "new" | "figures" | "long" | "empty" | "error"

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

function Figures({ state, aside }: { state: StarterOverviewState; aside?: AppShellAside | null }) {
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
      {...school("Reports", { counts: empty ? { Bookings: 0, Messages: 0 } : { Messages: left } })}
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

// The home page's own: this week's bookings, from Wednesday 2 December, 09:47.
const now = "09:47"
const todo = (...labels: string[]) => labels.map((label, index) => ({ id: `t${index}`, label: label.replace(/^x /, ""), done: label.startsWith("x ") }))
const week: Booking[] = [
  { id: "sofia", day: "Today", start: "09:00", end: "10:15", who: "Sofia Nunes", what: "Private", teacher: "Miguel Costa", beach: "Baleal", price: 60, paid: true, confirmed: true, note: "Birthday present from her sister. Second lesson, wants to stand up on her own.", todo: todo("x Board 7'6 set aside", "Send her the photos") },
  { id: "matilde", day: "Today", start: "11:30", end: "13:00", who: "Matilde Teixeira", what: "Improver", teacher: "Ana Vieira", beach: "Baleal", price: 45, paid: true, confirmed: true, note: "Working on her left turn. Prefers small waves.", todo: todo("x Wetsuit S", "Film two waves") },
  { id: "francisco", day: "Today", start: "16:00", end: "18:00", who: "Francisco Almeida", what: "Group of 10", teacher: "Miguel Costa", beach: "Peniche", price: 270, note: "A group of friends. They booked for eight and are ten since this morning, so Ana joins Miguel.", todo: todo("x Ask Ana to join Miguel", "x Take two more boards", "Tell Francisco that ten is fine", "Pack ten wetsuits") },
  { id: "beatriz", day: "Tomorrow", start: "10:00", end: "11:30", who: "Beatriz Carvalho", what: "Beginner", teacher: "Ana Vieira", beach: "Baleal", price: 45, paid: true, confirmed: true, note: "First time in the sea.", todo: todo("Wetsuit M") },
  { id: "joana", day: "Tomorrow", start: "14:00", end: "15:30", who: "Joana Reis", what: "Private", teacher: "Miguel Costa", beach: "Baleal", price: 60, note: "Asked for the same teacher as last time.", todo: todo("x Check Miguel is free") },
  { id: "henrique", day: "Friday", start: "09:30", end: "11:00", who: "Henrique Gomes", what: "Private", teacher: "Ana Vieira", beach: "Peniche", price: 60, paid: true, confirmed: true, note: "Back after a shoulder injury. Take it slowly.", todo: todo("Long board") },
  { id: "marta", day: "Saturday", start: "09:00", end: "10:30", who: "Marta Silva", what: "Beginner, 2 people", teacher: "Ana Vieira", beach: "Baleal", price: 90, paid: true, confirmed: true, note: "Coming with a friend who is 1.86, so one tall wetsuit.", todo: todo("Wetsuit XL") },
  { id: "duarte", day: "Saturday", start: "14:00", end: "16:00", who: "Duarte Pereira", what: "Improver, 2 people", teacher: "Miguel Costa", beach: "Peniche", price: 90, confirmed: true, note: "The card was refused twice. He may pay at the beach.", todo: todo("Bring the card reader") },
]
const wrote: Record<string, { mine?: boolean; text: string }[]> = {
  francisco: [{ mine: true, text: "See you at 16:00 in Peniche. Bring a towel, we bring the rest." }, { text: "We are ten now, not eight. Two more want to come. Is that a problem?" }],
  marta: [{ text: "I am bringing a friend who is 1.86. Do you have a wetsuit?" }],
  duarte: [{ text: "My card was refused again. Can I pay at the beach?" }],
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

// "now", or the hours left, to the nearest whole one.
function until(booking: Booking) {
  const left = minutes(booking.start) - minutes(now)
  if (left <= 0) return { value: "now", current: true }
  const hours = Math.max(1, Math.round(left / 60))
  return { value: hours, unit: hours === 1 ? "hour" : "hours" }
}

function said(title: string, undo: () => void) {
  const id = toast.add({ title, actionProps: { children: "Undo", onClick: () => (undo(), toast.close(id)) } })
}

const order = ["Today", "Tomorrow", "Friday", "Saturday"]
const people = ["Rita Gomes", "Pedro Matos", "Beatriz Carvalho", "Diogo Ribeiro"]
const kinds = ["Beginner", "Improver", "Private"]
const free = [
  { day: "Tomorrow", start: "11:00", end: "12:30" },
  { day: "Friday", start: "11:00", end: "12:30" },
  { day: "Saturday", start: "11:00", end: "12:30" },
]

function Home({ state, aside }: { state: StarterOverviewState; aside?: AppShellAside | null }) {
  const long = state === "long"
  const [bookings, setBookings] = React.useState(() => (state === "empty" ? [] : long ? week.map((each) => ({ ...each, who: `${each.who}${longer}`, teacher: `${each.teacher}${longer}` })) : week))
  const [openId, setOpenId] = React.useState<string | null>(state === "open" ? "francisco" : null)
  const [adding, setAdding] = React.useState(state === "new")
  const [draft, setDraft] = React.useState({ who: people[0], what: "Private", at: 0 })
  const open = bookings.find(({ id }) => id === openId)
  const today = bookings.filter(({ day }) => day === "Today")
  const later = [...new Set(bookings.map(({ day }) => day))].filter((day) => day !== "Today")
  const change = (id: string, part: Partial<Booking>) => setBookings((all) => all.map((each) => (each.id === id ? { ...each, ...part } : each)))
  const settle = (booking: Booking, part: Partial<Booking>, words: string) => {
    change(booking.id, part)
    said(words, () => change(booking.id, booking))
  }
  const add = () => {
    const slot = free[draft.at]
    const id = `new-${bookings.length}`
    setBookings((all) => [...all, { id, who: draft.who, what: draft.what, ...slot, teacher: "Miguel Costa", beach: "Baleal", price: draft.what === "Private" ? 60 : 45, confirmed: true, note: "", todo: todo("Set a board aside") }].sort((a, b) => order.indexOf(a.day) - order.indexOf(b.day) || minutes(a.start) - minutes(b.start)))
    setAdding(false)
    said(`${draft.who.split(" ")[0]} is booked for ${slot.day.toLowerCase()}`, () => setBookings((all) => all.filter((each) => each.id !== id)))
  }
  const first = open?.who.split(" ")[0]

  return (
    <>
      <AppShell
        id="starter-overview"
        {...school("Overview", { counts: state === "empty" ? { Bookings: 0, Messages: 0 } : undefined })}
        stage={{ ...school("Overview").stage, keep: true, children: state === "error" ? undefined : (
            <>
              {/* An open booking takes the picture on a phone. On a tablet it stands beside the page, or covers it. */}
              {open && (
                <div className="w-full @2xl/app-shell:hidden">
                  <BookingFigure booking={open} now={open.day === "Today" ? now : undefined} />
                </div>
              )}
              <div className={open ? "hidden w-full @2xl/app-shell:block" : "w-full"}>
                <DayFigure bookings={today} now={now} onOpen={setOpenId} />
              </div>
            </>
          ) }}
        trail={[{ label: "Today" }]}
        aside={aside ?? undefined}
        stripActions={<Button onClick={() => setAdding(true)}>New booking</Button>}
        phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: () => setAdding(true) } }}
        takeover={{
          open: adding,
          onOpenChange: setAdding,
          title: "New booking",
          actions: (
            <Button onClick={add}>
              Book {draft.who.split(" ")[0]}, {free[draft.at].day.toLowerCase()} {free[draft.at].start}
            </Button>
          ),
          children: (
            <FieldGroup>
              <Field>
                <FieldLabel id="new-who">Who</FieldLabel>
                <ToggleGroup aria-labelledby="new-who" size="touch" variant="outline" className="flex-wrap" value={[draft.who]} onValueChange={([who]) => who && setDraft({ ...draft, who })}>
                  {people.map((who) => (
                    <ToggleGroupItem key={who} value={who} aria-label={who}>
                      <Person name={who} size="sm" />
                      {who.split(" ")[0]}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </Field>
              <Field>
                <FieldLabel id="new-what">Lesson</FieldLabel>
                <ToggleGroup aria-labelledby="new-what" size="touch" variant="outline" className="flex-wrap" value={[draft.what]} onValueChange={([what]) => what && setDraft({ ...draft, what })}>
                  {kinds.map((what) => (
                    <ToggleGroupItem key={what} value={what}>
                      {what}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </Field>
              <Field>
                <FieldLabel id="new-when">When</FieldLabel>
                <ToggleGroup aria-labelledby="new-when" size="touch" variant="outline" className="flex-wrap" value={[String(draft.at)]} onValueChange={([at]) => at && setDraft({ ...draft, at: Number(at) })}>
                  {free.map(({ day, start }, index) => (
                    <ToggleGroupItem key={day} value={String(index)}>
                      {day}, {start}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </Field>
            </FieldGroup>
          ),
        }}
        panel={
          open && {
            open: true,
            onOpenChange: (next) => !next && setOpenId(null),
            title: open.who,
            showTitle: false,
            foot: (
              <div className="flex items-center gap-2">
                {!open.confirmed ? (
                  <Button className="flex-1" onClick={() => settle(open, { confirmed: true }, `${first} is confirmed`)}>
                    Confirm booking
                  </Button>
                ) : !open.paid ? (
                  <Button className="flex-1" onClick={() => settle(open, { paid: true }, `€${open.price} from ${first}`)}>
                    Take €{open.price}
                  </Button>
                ) : (
                  <Button variant="secondary" className="flex-1">
                    Write to {first}
                  </Button>
                )}
                {(!open.confirmed || !open.paid) && (
                  <Button variant="secondary" size="icon" aria-label={`Write to ${first}`}>
                    <MessagesIcon />
                  </Button>
                )}
              </div>
            ),
            children: (
              <BookingRecord booking={open} onTick={(id, done) => change(open.id, { todo: open.todo.map((each) => (each.id === id ? { ...each, done } : each)) })}>
                {wrote[open.id] && (
                  <div className="flex flex-col gap-3">
                    <Text variant="muted">Messages</Text>
                    <BubbleGroup>
                      {wrote[open.id].map(({ mine, text }) => (
                        <Bubble key={text} variant={mine ? "default" : "muted"} align={mine ? "end" : "start"}>
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      ))}
                    </BubbleGroup>
                  </div>
                )}
              </BookingRecord>
            ),
          }
        }
      >
        {state === "error" ? (
          <ErrorState>
            <ErrorStateHeader>
              <ErrorStateMedia>
                <TriangleAlertIcon />
              </ErrorStateMedia>
              <ErrorStateTitle>Today did not load</ErrorStateTitle>
              <ErrorStateDescription>Nothing is lost. Check the connection and try again.</ErrorStateDescription>
            </ErrorStateHeader>
            <ErrorStateContent>
              <Button variant="outline">Try again</Button>
            </ErrorStateContent>
          </ErrorState>
        ) : bookings.length === 0 ? (
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia>
                <CalendarIcon />
              </EmptyMedia>
              <EmptyTitle>No lessons today</EmptyTitle>
              <EmptyDescription>New booking starts the first one.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="flex min-w-0 flex-col gap-5">
            <SeaLine className="@max-7xl/app-shell:hidden" />
            <ItemGroup aria-label="Today" className="-mx-2.5 w-auto gap-0">
              {today.map((booking) => (
                <Item key={booking.id} size="sm" className="flex-nowrap" aria-current={booking.id === openId || undefined} render={<button type="button" onClick={() => setOpenId(booking.id)} />}>
                  <ItemCount {...until(booking)} />
                  <ItemContent className="gap-0">
                    <ItemDescription>
                      {booking.start} to {booking.end}, {booking.beach}
                    </ItemDescription>
                    <ItemTitle>{booking.who}</ItemTitle>
                    <ItemDescription>
                      {booking.what}, with {booking.teacher.split(" ")[0]}
                    </ItemDescription>
                  </ItemContent>
                  <Person name={long ? booking.who.replace(longer, "") : booking.who} size="lg" />
                </Item>
              ))}
            </ItemGroup>
            {later.map((day) => (
              <section key={day} aria-label={day} className="flex min-w-0 flex-col gap-1">
                <Text variant="muted">{day}</Text>
                <ItemGroup className="-mx-2.5 w-auto gap-0">
                  {bookings
                    .filter((booking) => booking.day === day)
                    .map((booking) => (
                      <Item key={booking.id} size="sm" className="flex-nowrap" aria-current={booking.id === openId || undefined} render={<button type="button" onClick={() => setOpenId(booking.id)} />}>
                        <Person name={long ? booking.who.replace(longer, "") : booking.who} size="lg" />
                        <ItemContent className="gap-0">
                          <ItemTitle>{booking.who}</ItemTitle>
                          <ItemDescription>
                            {booking.what}, {booking.beach}
                          </ItemDescription>
                        </ItemContent>
                        <div className="flex shrink-0 flex-col items-end">
                          <Text>{booking.start}</Text>
                          {bookingNeeds(booking) && <Text tone={booking.confirmed ? "muted" : "warning"}>{bookingNeeds(booking)}</Text>}
                        </div>
                      </Item>
                    ))}
                </ItemGroup>
              </section>
            ))}
          </div>
        )}
      </AppShell>
      <Toaster />
    </>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own.
function StarterOverviewBlock({ state = "demo", aside }: { state?: StarterOverviewState; aside?: AppShellAside | null }) {
  return state === "figures" ? <Figures key={state} state={state} aside={aside} /> : <Home key={state} state={state} aside={aside} />
}

export { StarterOverviewBlock }
