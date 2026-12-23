"use client"

import { CopyIcon, InboxIcon, MoreHorizontalIcon, PencilIcon, SearchIcon, TrashIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns, dataTableSelectColumn, type DataTableTotal } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { TruncateLine } from "@/components/ui/truncate"

import { BookingsRetry } from "./data-table-retry"
import { Row } from "./row"

type Booking = {
  id: string
  student: string
  school: string
  lesson: "Beginner" | "Improver" | "Private"
  // Lisbon time, yyyy-mm-ddThh:mm, so it sorts as text.
  date: string
  instructor: string
  status: "Confirmed" | "Weather hold" | "Cancelled"
  amount: number
}

const bookings: Booking[] = [
  { id: "MR-2041", student: "Marta Silva", school: "Ericeira", lesson: "Beginner", date: "2026-11-30T09:00", instructor: "Miguel Costa", status: "Confirmed", amount: 45 },
  { id: "MR-2042", student: "Duarte Pereira", school: "Peniche (Baleal)", lesson: "Improver", date: "2026-11-30T11:30", instructor: "Pedro Matos", status: "Weather hold", amount: 55 },
  { id: "MR-2043", student: "Leonor Santos", school: "Costa da Caparica", lesson: "Private", date: "2026-12-01T08:30", instructor: "Ana Vieira", status: "Confirmed", amount: 90 },
  { id: "MR-2044", student: "Gonçalo Martins", school: "Carcavelos", lesson: "Beginner", date: "2026-12-01T10:00", instructor: "João Freitas", status: "Cancelled", amount: 45 },
  { id: "MR-2045", student: "Carolina Rocha", school: "Ericeira", lesson: "Improver", date: "2026-12-02T09:00", instructor: "Miguel Costa", status: "Confirmed", amount: 55 },
  { id: "MR-2046", student: "Francisco Almeida", school: "Nazaré", lesson: "Private", date: "2026-12-02T14:00", instructor: "Vasco Reis", status: "Confirmed", amount: 120 },
  { id: "MR-2047", student: "Sofia Nunes", school: "Sagres", lesson: "Beginner", date: "2026-12-03T09:30", instructor: "Luísa Brito", status: "Weather hold", amount: 45 },
  { id: "MR-2048", student: "Henrique Gomes", school: "Carcavelos", lesson: "Improver", date: "2026-12-03T16:00", instructor: "João Freitas", status: "Confirmed", amount: 55 },
  { id: "MR-2049", student: "Matilde Teixeira", school: "Peniche (Baleal)", lesson: "Beginner", date: "2026-12-04T10:30", instructor: "Pedro Matos", status: "Confirmed", amount: 45 },
  { id: "MR-2050", student: "Rodrigo Pinto", school: "Ericeira", lesson: "Private", date: "2026-12-04T15:00", instructor: "Miguel Costa", status: "Cancelled", amount: 90 },
  { id: "MR-2051", student: "Mariana Cardoso", school: "Costa da Caparica", lesson: "Improver", date: "2026-12-05T09:00", instructor: "Ana Vieira", status: "Confirmed", amount: 55 },
  { id: "MR-2052", student: "Afonso Moreira", school: "Sagres", lesson: "Improver", date: "2026-12-05T11:00", instructor: "Luísa Brito", status: "Confirmed", amount: 55 },
  { id: "MR-2053", student: "Catarina Correia", school: "Nazaré", lesson: "Beginner", date: "2026-12-06T10:00", instructor: "Vasco Reis", status: "Weather hold", amount: 45 },
  { id: "MR-2054", student: "Tomás Amaro", school: "Ericeira", lesson: "Beginner", date: "2026-12-06T12:30", instructor: "Miguel Costa", status: "Confirmed", amount: 45 },
  { id: "MR-2055", student: "Rita Fonseca", school: "Carcavelos", lesson: "Private", date: "2026-12-07T08:00", instructor: "João Freitas", status: "Confirmed", amount: 90 },
]

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "Mon 30 Nov, 09:00", read from the text so the time zone never shifts it.
function formatDate(value: string) {
  const [day, time] = value.split("T")
  const [year, month, date] = day.split("-").map(Number)
  const weekday = weekdays[new Date(Date.UTC(year, month - 1, date)).getUTCDay()]
  return `${weekday} ${date} ${months[month - 1]}, ${time}`
}

const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })

const helper = createDataTableColumns<Booking>()

const columns = helper.columns([
  dataTableSelectColumn<Booking>(),
  helper.accessor("student", {
    header: "Student",
    meta: { kind: "person" },
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  helper.accessor("school", { header: "School", meta: { kind: "text" } }),
  helper.accessor("lesson", { header: "Lesson", meta: { kind: "text" } }),
  helper.accessor("date", {
    header: "Date",
    meta: { kind: "date" },
    // Filters on the date as shown.
    filterFn: (row, columnId, value) =>
      formatDate(String(row.getValue(columnId))).toLowerCase().includes(String(value).toLowerCase()),
    cell: ({ getValue }) => <span className="tabular-nums">{formatDate(getValue())}</span>,
  }),
  helper.accessor("instructor", {
    header: "Instructor",
    meta: { kind: "person" },
    cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
  }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => {
      const status = getValue()
      return (
        <Badge look="status" tone={status === "Confirmed" ? "success" : status === "Cancelled" ? "neutral" : "warning"}>
          {status}
        </Badge>
      )
    },
  }),
  helper.accessor("amount", {
    header: "Amount",
    meta: { kind: "number", align: "end" },
    cell: ({ getValue }) => <div className="text-right tabular-nums">{euros.format(getValue())}</div>,
  }),
  helper.display({
    id: "actions",
    enableHiding: false,
    meta: { fixed: true },
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.id}`} />}
          >
            <MoreHorizontalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <PencilIcon />
                Change lesson
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigator.clipboard?.writeText(row.original.id)}>
                <CopyIcon />
                Copy booking ref
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Cancel booking
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  }),
])

const noMatch = (
  <Empty className="py-8">
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <SearchIcon />
      </EmptyMedia>
      <EmptyTitle>No booking matches</EmptyTitle>
      <EmptyDescription>Try another name, or clear the filter.</EmptyDescription>
    </EmptyHeader>
  </Empty>
)

// Maré's beginner course, lesson by lesson, in three folding weeks. The
// student is on lesson 6; its week starts open.
type Lesson = { id: string; week: string; number: number; title: string; drills: number; drillsOf: number; passed: boolean }

const lessons: Lesson[] = [
  { id: "l1", week: "w1", number: 1, title: "Reading the beach and the flags", drills: 3, drillsOf: 3, passed: true },
  { id: "l2", week: "w1", number: 2, title: "Paddling on the foam board", drills: 4, drillsOf: 4, passed: true },
  { id: "l3", week: "w1", number: 3, title: "The pop up, on sand", drills: 3, drillsOf: 3, passed: true },
  { id: "l4", week: "w1", number: 4, title: "First white water waves", drills: 2, drillsOf: 2, passed: true },
  { id: "l5", week: "w2", number: 5, title: "Standing up and staying up", drills: 4, drillsOf: 4, passed: true },
  { id: "l6", week: "w2", number: 6, title: "Turning with your shoulders", drills: 1, drillsOf: 3, passed: false },
  { id: "l7", week: "w2", number: 7, title: "Catching a wave on your own", drills: 0, drillsOf: 3, passed: false },
  { id: "l8", week: "w2", number: 8, title: "Etiquette in the line up", drills: 0, drillsOf: 2, passed: false },
  { id: "l9", week: "w3", number: 9, title: "Duck diving the small sets", drills: 0, drillsOf: 3, passed: false },
  { id: "l10", week: "w3", number: 10, title: "Angling down the green face", drills: 0, drillsOf: 4, passed: false },
  { id: "l11", week: "w3", number: 11, title: "Reading a forecast", drills: 0, drillsOf: 2, passed: false },
]

const weeks = [
  { id: "w1", label: "Week 1, white water", detail: "Lessons 1 to 4", end: "4 of 4" },
  { id: "w2", label: "Week 2, standing up", detail: "Lessons 5 to 8", end: "1 of 4", defaultOpen: true },
  { id: "w3", label: "Week 3, green waves", detail: "Lessons 9 to 11", end: "0 of 3" },
]

const lessonHelper = createDataTableColumns<Lesson>()

const lessonColumns = lessonHelper.columns([
  lessonHelper.accessor("number", {
    header: "Lesson",
    meta: { numeric: true, emphasis: "muted" },
  }),
  lessonHelper.accessor("title", {
    header: "Title",
    meta: { emphasis: "strong" },
    cell: ({ row, getValue }) => (
      <span className="flex min-w-0 items-center gap-2">
        <span className="truncate">{getValue()}</span>
        {row.original.id === "l6" && <Badge>Now</Badge>}
      </span>
    ),
  }),
  lessonHelper.accessor("drills", {
    header: "Drills",
    meta: { numeric: true },
    cell: ({ row }) => (
      <span className={row.original.drills ? undefined : "text-muted-foreground"}>
        {row.original.drills} of {row.original.drillsOf}
      </span>
    ),
  }),
  lessonHelper.accessor("passed", {
    header: "Passed",
    meta: { numeric: true },
    cell: ({ getValue }) =>
      getValue() ? (
        <Badge look="status" tone="success">
          Passed
        </Badge>
      ) : (
        <span className="text-muted-foreground">To do</span>
      ),
  }),
])

// The first six bookings and their totals foot: what is confirmed, what
// waits on the weather, then what the week brings in. Cancelled lessons
// count for nothing.
const weekBookings = bookings.slice(0, 6)
const sum = (status?: string) =>
  weekBookings
    .filter((booking) => (status ? booking.status === status : booking.status !== "Cancelled"))
    .reduce((total, booking) => total + booking.amount, 0)
const weekTotals: DataTableTotal[] = [
  { kind: "subtotal", label: "Confirmed", values: { amount: euros.format(sum("Confirmed")) } },
  { kind: "subtotal", label: "Weather hold", values: { amount: euros.format(sum("Weather hold")) } },
  { kind: "total", label: "This week, 5 lessons", values: { amount: euros.format(sum()) } },
]

// A note per booking, the long text a table has to give way to.
const notes: Record<string, string> = {
  "MR-2041": "First lesson. Bring a wetsuit in size M, the school lends boards. Parking at the north car park.",
  "MR-2042": "Moved twice for the swell. Prefers mornings, call before 9:00 if the forecast changes again.",
  "MR-2043": "Private with Ana. Wants video of the session for the coaching review afterwards.",
  "MR-2044": "Cancelled by the student, refund sent.",
  "MR-2045": "Second week of the improver course, working on the pop up and reading the set.",
  "MR-2046": "Group of four friends booked as one private, all beginners, one under 16 with a signed form.",
}
// The signed waiver on file: names that share their start and differ at
// the end, the student's surname.
const slug = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")
const waiver = (booking: Booking) => `waiver-2026-${slug(booking.school)}-${slug(booking.student)}.pdf`
const notedBookings = weekBookings.map((booking) => ({ ...booking, note: notes[booking.id] ?? "", waiver: waiver(booking) }))
const noteHelper = createDataTableColumns<Booking & { note: string; waiver: string }>()
const noteColumns = noteHelper.columns([
  noteHelper.accessor("student", { header: "Student", meta: { emphasis: "strong" } }),
  noteHelper.accessor("note", { header: "Note", meta: { truncate: true, emphasis: "muted" } }),
  noteHelper.accessor("waiver", {
    header: "Waiver",
    // A file name gives way in the middle, so its end still tells rows apart.
    cell: ({ getValue }) => (
      <TruncateLine cut="middle" className="w-40">
        {getValue()}
      </TruncateLine>
    ),
  }),
  noteHelper.accessor("date", { header: "Date", cell: ({ getValue }) => <span className="tabular-nums">{formatDate(getValue())}</span> }),
  noteHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end", numeric: true },
    cell: ({ getValue }) => euros.format(getValue()),
  }),
])

// The body holds five rows' height, so filtering does not move the pager.
function DataTableDemo() {
  return (
    <>
      <Row label="Full table, kept between visits">
        <DataTable
          id="mare-bookings"
          columns={columns}
          data={bookings}
          getRowId={(booking) => booking.id}
          filterColumn="student"
          filterPlaceholder="Filter students"
          className="w-240 max-w-full"
          bodyClassName="min-h-61.75"
          empty={noMatch}
        />
      </Row>
      <Row label="Icons in the header row">
        <DataTable
          columns={columns}
          data={bookings}
          getRowId={(booking) => booking.id}
          headerIcons
          className="w-240 max-w-full"
          bodyClassName="min-h-61.75"
          empty={noMatch}
        />
      </Row>
      <Row label="Groups, one open">
        <DataTable
          columns={lessonColumns}
          data={lessons}
          getRowId={(lesson) => lesson.id}
          toolbar="none"
          groupBy={(lesson) => lesson.week}
          groups={weeks}
          groupEndColumn="passed"
          hideHeaderWhenFolded
          currentRowId="l6"
          phoneRow={(lesson) => ({
            title: lesson.title,
            description: `Lesson ${lesson.number}, ${lesson.drills} of ${lesson.drillsOf} drills`,
            end: lesson.passed ? (
              <Badge look="status" tone="success">
                Passed
              </Badge>
            ) : undefined,
          })}
          className="w-240 max-w-full"
        />
      </Row>
      <Row label="School and Instructor hidden at first, back from Columns">
        <DataTable
          columns={columns}
          data={bookings}
          getRowId={(booking) => booking.id}
          defaultHidden={["school", "instructor"]}
          filterColumn="student"
          filterPlaceholder="Filter students"
          className="w-240 max-w-full"
          bodyClassName="min-h-61.75"
          empty={noMatch}
        />
      </Row>
      <Row label="A long note gives way to the figures, a file name in the middle">
        <DataTable
          columns={noteColumns}
          data={notedBookings}
          getRowId={(booking) => booking.id}
          toolbar="none"
          pagination={false}
          className="w-180 max-w-full"
        />
      </Row>
      <Row label="Totals under the rows">
        <DataTable
          columns={columns}
          data={weekBookings}
          getRowId={(booking) => booking.id}
          toolbar="none"
          pagination={false}
          totals={weekTotals}
          className="w-240 max-w-full"
        />
      </Row>
      <Row label="Loading">
        <DataTable columns={columns} data={[]} toolbar="none" pagination={false} loading className="w-240 max-w-full" />
      </Row>
      <Row label="Did not load">
        <BookingsRetry columns={columns} />
      </Row>
      <Row label="Empty">
        <DataTable
          columns={columns}
          data={[]}
          filterColumn="student"
          filterPlaceholder="Filter students"
          className="w-240 max-w-full"
          empty={
            <Empty className="py-8">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>No bookings yet</EmptyTitle>
                <EmptyDescription>Bookings show here once the first lesson is booked.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          }
        />
      </Row>
    </>
  )
}

export { DataTableDemo }
