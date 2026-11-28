"use client"

import { CopyIcon, InboxIcon, MoreHorizontalIcon, PencilIcon, SearchIcon, TrashIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns, dataTableSelectColumn } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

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
        <Badge
          variant={status === "Confirmed" ? "secondary" : "outline"}
          className={status === "Cancelled" ? "text-muted-foreground" : undefined}
        >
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

// The body holds five rows' height, so filtering does not move the pager.
function DataTableDemo() {
  return (
    <>
      <Row label="Resize, reorder, sort, filter, hide columns, select, page (kept between visits)">
        <DataTable
          id="mare-bookings"
          columns={columns}
          data={bookings}
          getRowId={(booking) => booking.id}
          filterColumn="student"
          filterPlaceholder="Filter students"
          className="w-[60rem] max-w-full"
          bodyClassName="min-h-[247px]"
          empty={noMatch}
        />
      </Row>
      <Row label="Icons in the header row">
        <DataTable
          columns={columns}
          data={bookings}
          getRowId={(booking) => booking.id}
          headerIcons
          className="w-[60rem] max-w-full"
          bodyClassName="min-h-[247px]"
          empty={noMatch}
        />
      </Row>
      <Row label="Empty">
        <DataTable
          columns={columns}
          data={[]}
          filterColumn="student"
          filterPlaceholder="Filter students"
          className="w-[60rem] max-w-full"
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
