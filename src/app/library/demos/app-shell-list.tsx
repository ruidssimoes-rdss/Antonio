"use client"

import * as React from "react"
import { cn } from "cn"

import { AsteriskIcon, CalendarIcon, MessagesIcon, DownloadIcon, FilterLinesIcon, HomeIcon, LogOutIcon, MoonIcon, PlusIcon, SlidersIcon, SunIcon, TicketIcon, UserIcon, UsersIcon } from "@/components/icons"
import { Person, schoolSky } from "@/components/school"
import { AppShell, AppShellFigure, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DayLine } from "@/components/ui/day-line"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldGroup } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { FocusedColumn } from "@/components/ui/page-column"
import { Text } from "@/components/ui/text"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { useDemoTheme } from "./demo-theme"
import { Row } from "./row"

type Payment = "Paid" | "Part-paid" | "Unpaid"
type Booking = { id: string; day: string; time: string; student: string; lesson: string; school: string; payment: Payment; due: number }

const bookings: Booking[] = [
  { id: "MR-3101", day: "2026-12-01", time: "09:00", student: "Marta Silva", lesson: "Beginner", school: "Ericeira", payment: "Paid", due: 0 },
  { id: "MR-3102", day: "2026-12-01", time: "09:30", student: "Duarte Pereira", lesson: "Improver", school: "Carcavelos", payment: "Unpaid", due: 90 },
  { id: "MR-3103", day: "2026-12-01", time: "11:00", student: "Leonor Santos", lesson: "Private", school: "Costa da Caparica", payment: "Paid", due: 0 },
  { id: "MR-3104", day: "2026-12-01", time: "14:00", student: "Carolina Rocha", lesson: "Beginner", school: "Ericeira", payment: "Paid", due: 0 },
  { id: "MR-3105", day: "2026-12-01", time: "16:00", student: "Francisco Almeida", lesson: "Group of 8", school: "Peniche", payment: "Part-paid", due: 180 },
  { id: "MR-3106", day: "2026-12-02", time: "09:00", student: "Sofia Nunes", lesson: "Private", school: "Costa da Caparica", payment: "Paid", due: 0 },
  { id: "MR-3107", day: "2026-12-02", time: "10:00", student: "Henrique Gomes", lesson: "Beginner", school: "Peniche", payment: "Paid", due: 0 },
  { id: "MR-3108", day: "2026-12-02", time: "11:30", student: "Matilde Teixeira", lesson: "Improver", school: "Ericeira", payment: "Unpaid", due: 90 },
  { id: "MR-3109", day: "2026-12-02", time: "14:00", student: "Tomás Amaro", lesson: "Beginner", school: "Carcavelos", payment: "Paid", due: 0 },
  { id: "MR-3110", day: "2026-12-02", time: "15:30", student: "Beatriz Carvalho", lesson: "Group of 8", school: "Peniche", payment: "Paid", due: 0 },
]
const days = { "2026-12-01": "Tuesday 1 December", "2026-12-02": "Wednesday 2 December" }
const tones = { Paid: "neutral", "Part-paid": "warning", Unpaid: "destructive" } as const
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })

const helper = createDataTableColumns<Booking>()
const columns = helper.columns([
  helper.accessor("time", { header: "Time", meta: { kind: "date", numeric: true, emphasis: "muted" } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("lesson", { header: "Lesson", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("payment", { header: "Payment", meta: { kind: "status" }, cell: ({ getValue }) => <Payment value={getValue()} /> }),
  helper.accessor("due", { header: "To pay", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => (getValue() ? money.format(getValue()) : "") }),
])

function Payment({ value }: { value: Payment }) {
  return (
    <Badge look="status" tone={tones[value]}>
      {value}
    </Badge>
  )
}

function Tool({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} className={className} />}>{children}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

const settings = ["General", "Team", "Payments", "Notifications", "Plan"]

// A school's app: the bookings with one open beside them, and Settings with
// its pages under it.
function ListDemo() {
  const [page, setPage] = React.useState("Bookings")
  const [picked, setPicked] = React.useState<string | null>(null)
  const [night, setNight] = React.useState<boolean | null>(null)
  const theme = useDemoTheme(night)
  const booking = bookings.find(({ id }) => id === picked)
  const item = (label: string, group?: string, count?: string): AppShellNavItem => ({
    label,
    group,
    count,
    active: label === page,
    onSelect: () => {
      setPage(label)
      setPicked(null)
    },
  })
  return (
    <Row label="List" id="list">
      <div className={cn("h-160 w-256 max-w-full overflow-hidden rounded-lg border", night === null ? undefined : theme.themeClass)}>
        <AppShell
          id="mare-list-demo"
          look="list"
          mainAs="section"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={[
            item("Overview", "Today"),
            item("Bookings", "Today", String(bookings.length)),
            item("Calendar", "Today"),
            item("Messages", "Today", "3"),
            item("Students", "People"),
            item("Instructors", "People"),
            item("Schools", "People"),
            item("Payouts", "Money"),
            item("Reports", "Money"),
          ]}
          settings={{ ...item("Settings"), active: false, onSelect: () => setPage("General"), items: settings.map((label) => item(label)) }}
          foot={[
            {
              label: "António Ferreira",
              detail: "Head of Product",
              menu: (
                <>
                  <DropdownMenuItem>
                    <UserIcon />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setNight(!theme.night)}>
                    {theme.night ? <SunIcon /> : <MoonIcon />}
                    {theme.night ? "Day" : "Night"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOutIcon />
                    Sign out
                  </DropdownMenuItem>
                </>
              ),
            },
          ]}
          stripActions={
            page === "Bookings" ? (
              <>
                <Tool label="Filter">
                  <FilterLinesIcon />
                </Tool>
                <Tool label="Columns" className="@max-4xl/app-shell:hidden">
                  <SlidersIcon />
                </Tool>
                <Tool label="Export" className="@max-4xl/app-shell:hidden">
                  <DownloadIcon />
                </Tool>
                <Button>New booking</Button>
              </>
            ) : settings.includes(page) ? (
              <Button>Save changes</Button>
            ) : undefined
          }
          phoneLayout={page === "Bookings" ? { action: { label: "New booking", icon: PlusIcon, onClick: () => {} } } : undefined}
          panel={
            booking && {
              open: true,
              onOpenChange: (open) => !open && setPicked(null),
              title: booking.student,
              children: <BookingDetails booking={booking} />,
            }
          }
        >
          {page === "Bookings" ? (
            <DataTable
              columns={columns}
              data={bookings}
              getRowId={({ id }) => id}
              toolbar="none"
              pagination={false}
              onRowClick={({ id }) => setPicked(id)}
              currentRowId={picked ?? undefined}
              focusColumns={booking ? ["time", "student", "payment"] : undefined}
              groupBy={({ day }) => day}
              groups={Object.entries(days).map(([id, label]) => ({ id, label, detail: `${bookings.filter(({ day }) => day === id).length} bookings`, defaultOpen: true }))}
              phoneRow={({ student, time, lesson, school, payment }) => ({ title: student, description: `${time}, ${lesson}, ${school}`, end: payment === "Paid" ? undefined : <Payment value={payment} /> })}
            />
          ) : page === "General" ? (
            <General />
          ) : (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Nothing in {page} yet</EmptyTitle>
              </EmptyHeader>
            </Empty>
          )}
        </AppShell>
      </div>
    </Row>
  )
}

// On your own picture: the page is a sheet, the tide stands over it, and the
// bar's icons are the first four pages. The demo is wide, so it stands beside.
const tide = [
  { at: "06:00", level: 0.82 },
  { at: "13:32", level: 0.12 },
  { at: "20:00", level: 0.9 },
]

function StageDemo() {
  const [page, setPage] = React.useState("Today")
  const today = bookings.slice(0, 5)
  return (
    <Row label="On your own picture" id="stage">
      <div className="h-160 w-256 max-w-full overflow-hidden rounded-lg border">
        <AppShell
          id="mare-stage-demo"
          look="list"
          list={{ icons: true }}
          mainAs="section"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={[
            { label: "Today", icon: HomeIcon },
            { label: "Bookings", icon: TicketIcon },
            { label: "Calendar", icon: CalendarIcon },
            { label: "Messages", icon: MessagesIcon },
            { label: "Students", icon: UsersIcon },
          ].map((item) => ({ ...item, active: item.label === page, onSelect: () => setPage(item.label) }))}
          stage={{
            picture: schoolSky,
            children: (
              <AppShellFigure value="1.2 m" detail="Baleal, low tide 13:32">
                <DayLine label="Tide, low at 13:32" points={tide} now="10:15" marks={[today[0], today[3]].map((booking) => ({ id: booking.id, at: booking.time, label: booking.student, media: <Person name={booking.student} /> }))} />
              </AppShellFigure>
            ),
          }}
          phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: () => setPage("Bookings") } }}
        >
          <ItemGroup className="gap-0">
            {today.map((booking) => (
              <Item key={booking.id} size="sm" className="flex-nowrap px-0">
                <Person name={booking.student} />
                <ItemContent className="gap-0">
                  <ItemTitle>{booking.student}</ItemTitle>
                  <ItemDescription>{booking.lesson}</ItemDescription>
                </ItemContent>
                <Text>{booking.time}</Text>
              </Item>
            ))}
          </ItemGroup>
        </AppShell>
      </div>
    </Row>
  )
}

function BookingDetails({ booking }: { booking: Booking }) {
  const facts: [string, React.ReactNode][] = [
    ["Payment", <Payment key="payment" value={booking.payment} />],
    ...(booking.due ? [["To pay", money.format(booking.due)] as [string, string]] : []),
    ["Time", booking.time],
    ["Lesson", booking.lesson],
    ["School", booking.school],
    ["Booking", booking.id],
  ]
  return (
    <div className="flex flex-col gap-6">
      <DescriptionList>
        {facts.map(([term, value]) => (
          <DescriptionItem key={term}>
            <DescriptionTerm>{term}</DescriptionTerm>
            <DescriptionDetails>{value}</DescriptionDetails>
          </DescriptionItem>
        ))}
      </DescriptionList>
      <div className="flex gap-2">
        {booking.due > 0 && <Button variant="outline">Send reminder</Button>}
        <Button variant="ghost">Move lesson</Button>
      </div>
    </div>
  )
}

function General() {
  return (
    <FocusedColumn>
      <Card>
        <CardHeader>
          <CardTitle>School</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-3">
            <Field>
              <InputGroup>
                <InputGroupInput id="mare-list-name" label="Name" defaultValue="Maré" />
              </InputGroup>
            </Field>
            <Field>
              <InputGroup>
                <InputGroupInput id="mare-list-email" label="Contact email" defaultValue="hello@example.com" />
              </InputGroup>
            </Field>
            <Field>
              <InputGroup>
                <InputGroupInput id="mare-list-city" label="City" defaultValue="Lisbon" />
              </InputGroup>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </FocusedColumn>
  )
}

export { ListDemo, StageDemo }
