"use client"

import {
  AsteriskIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  SchoolIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { createDataTableColumns } from "@/components/ui/data-table"

// What the pilot screens show: one made up day at Maré, whose figures add up.

type Status = "Confirmed" | "Pending" | "Cancelled"

type Booking = { id: string; student: string; time: string; school: string; instructor: string; status: Status; price: number }

const bookings: Booking[] = [
  { id: "MR-2041", student: "Marta Silva", time: "08:30", school: "Ericeira", instructor: "Miguel Costa", status: "Confirmed", price: 45 },
  { id: "MR-2042", student: "Duarte Pereira", time: "09:00", school: "Peniche", instructor: "Pedro Matos", status: "Pending", price: 55 },
  { id: "MR-2043", student: "Leonor Santos", time: "09:00", school: "Carcavelos", instructor: "João Freitas", status: "Confirmed", price: 90 },
  { id: "MR-2044", student: "Gonçalo Martins", time: "10:00", school: "Carcavelos", instructor: "João Freitas", status: "Cancelled", price: 45 },
  { id: "MR-2045", student: "Carolina Rocha", time: "10:30", school: "Ericeira", instructor: "Miguel Costa", status: "Confirmed", price: 55 },
  { id: "MR-2046", student: "Francisco Almeida", time: "11:00", school: "Ericeira", instructor: "Miguel Costa", status: "Confirmed", price: 90 },
  { id: "MR-2047", student: "Sofia Nunes", time: "13:30", school: "Peniche", instructor: "Pedro Matos", status: "Pending", price: 45 },
  { id: "MR-2048", student: "Henrique Gomes", time: "14:00", school: "Carcavelos", instructor: "João Freitas", status: "Confirmed", price: 55 },
  { id: "MR-2049", student: "Matilde Teixeira", time: "15:00", school: "Peniche", instructor: "Pedro Matos", status: "Confirmed", price: 45 },
  { id: "MR-2050", student: "Rodrigo Pinto", time: "16:00", school: "Ericeira", instructor: "Miguel Costa", status: "Confirmed", price: 90 },
]

const kept = bookings.filter((booking) => booking.status !== "Cancelled")

const schools = ["Ericeira", "Peniche", "Carcavelos"].map((name) => {
  const own = kept.filter((booking) => booking.school === name)
  return { name, instructor: own[0].instructor, lessons: own.length }
})

const hours = ["08", "09", "10", "11", "12", "13", "14", "15", "16"].map((hour) => ({
  hour: `${hour}:00`,
  value: kept.filter((booking) => booking.time.startsWith(hour)).length,
}))

const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

const figures = [
  { label: "Lessons today", value: String(kept.length) },
  { label: "Taken today", value: euros.format(kept.reduce((sum, booking) => sum + booking.price, 0)) },
  { label: "To confirm", value: String(bookings.filter((booking) => booking.status === "Pending").length) },
  { label: "Cancelled", value: String(bookings.length - kept.length) },
]

const tones = { Confirmed: "success", Pending: "warning", Cancelled: "destructive" } as const

function BookingStatus({ status }: { status: Status }) {
  return (
    <Badge look="status" tone={tones[status]}>
      {status}
    </Badge>
  )
}

const helper = createDataTableColumns<Booking>()

const columns = helper.columns([
  helper.accessor("time", { header: "Time", meta: { kind: "date", numeric: true } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("status", { header: "Status", meta: { kind: "status" }, cell: ({ getValue }) => <BookingStatus status={getValue()} /> }),
  helper.accessor("school", { header: "School", meta: { kind: "text" } }),
  helper.accessor("price", { header: "Price", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
])

const phoneRow = (booking: Booking) => ({
  title: booking.student,
  description: `${booking.time}, ${booking.school}`,
  end: <BookingStatus status={booking.status} />,
})

const nav = [
  { label: "Overview", icon: HomeIcon },
  { label: "Bookings", icon: CalendarCheckIcon },
  { label: "Calendar", icon: CalendarIcon },
  { label: "Schools", icon: SchoolIcon },
  { label: "Instructors", icon: UsersIcon },
  { label: "Students", icon: CircleUserIcon },
  { label: "Payouts", icon: WalletIcon },
  { label: "Messages", icon: MessagesIcon },
]

const brand = { name: "Maré", logo: <AsteriskIcon /> }
const settings = { label: "Settings", icon: SettingsIcon }

export { BookingStatus, bookings, brand, columns, euros, figures, hours, nav, phoneRow, schools, settings }
