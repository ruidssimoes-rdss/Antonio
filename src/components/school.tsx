import * as React from "react"

import { Face } from "@/components/faces"
import {
  AsteriskIcon,
  BarChartIcon,
  CalendarIcon,
  ClockIcon,
  FileTextIcon,
  HomeIcon,
  LifeRingIcon,
  MapPinIcon,
  MessagesIcon,
  ReceiptIcon,
  SchoolIcon,
  ServiceBellIcon,
  SettingsIcon,
  TicketIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import type { AppShellNavItem } from "@/components/ui/app-shell"
import { AppShellFigure } from "@/components/ui/app-shell"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DayLine } from "@/components/ui/day-line"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Text } from "@/components/ui/text"
import { cn } from "@/lib/utils"

// The school every example screen belongs to: one window frame, one menu and
// one person signed in, so the screens read as one app. A screen spreads
// school("Bookings") on its App Shell and brings only its own page. An app
// replaces this file with its own menu.

const pages: { label: string; icon: IconComponent; group: string; count?: string }[] = [
  { label: "Overview", icon: HomeIcon, group: "Day" },
  { label: "Bookings", icon: TicketIcon, group: "Day", count: "10" },
  { label: "Calendar", icon: CalendarIcon, group: "Day" },
  { label: "Messages", icon: MessagesIcon, group: "Day", count: "3" },
  { label: "Assistant", icon: ServiceBellIcon, group: "Day" },
  { label: "Students", icon: UsersIcon, group: "People" },
  { label: "Instructors", icon: LifeRingIcon, group: "People" },
  { label: "Schools", icon: SchoolIcon, group: "People" },
  { label: "Invoices", icon: ReceiptIcon, group: "Money" },
  { label: "Payouts", icon: WalletIcon, group: "Money" },
  { label: "Bills", icon: FileTextIcon, group: "Money" },
  { label: "Reports", icon: BarChartIcon, group: "Money" },
]

// A person's face in an Avatar.
function Person({ name, size }: { name: string; size?: "sm" | "lg" | "xl" }) {
  return (
    <Avatar size={size}>
      <Face name={name} />
    </Avatar>
  )
}

// A person in a table's cell or a line of text: their face, then their name.
function PersonName({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Person name={name} size="sm" />
      <span className="truncate">{name}</span>
    </span>
  )
}

// The picture the school's app stands on, Day and Night. Each crop keeps the
// white of the clouds off the words over it.
const sky = {
  src: "/blocks/editorial/clouds-day.webp",
  srcDark: "/blocks/editorial/clouds-night.webp",
  crop: { phone: "66% 2.75rem / auto 60%", tablet: "70% -5rem / max(100%, 78rem) auto" },
}

// active is the page someone is on. counts changes what waits on a page, and
// 0 takes the number away. items are the pages inside Settings.
function school(active: string, { counts = {}, items }: { counts?: Record<string, number>; items?: AppShellNavItem[] } = {}) {
  return {
    look: "list" as const,
    brand: { name: "Maré", logo: <AsteriskIcon /> },
    list: { icons: true },
    nav: pages.map(({ count, ...page }): AppShellNavItem => {
      const own = counts[page.label]
      return { ...page, count: own === undefined ? count : own ? String(own) : undefined, active: page.label === active }
    }),
    stage: { picture: sky },
    settings: { label: "Settings", icon: SettingsIcon, active: active === "Settings" && !items, items },
    foot: [{ label: "António Ferreira", detail: "Head of Product", face: <Person name="António Ferreira" /> }],
  }
}

// One of the school's bookings, as the home page and the booking's own page
// both show it.
type Booking = {
  id: string
  day: string
  start: string
  end: string
  who: string
  what: string
  teacher: string
  beach: string
  price: number
  paid?: boolean
  confirmed?: boolean
  note: string
  todo: { id: string; label: string; done: boolean }[]
}

const needs = (booking: Booking) => (!booking.confirmed ? "To confirm" : !booking.paid ? `€${booking.price} to pay` : undefined)

// The tide at the school's beach on the day of the examples.
const tide = [
  { at: "07:20", level: 0.84 },
  { at: "13:32", level: 0.16 },
  { at: "19:45", level: 0.8 },
]

// "2 h", "1 h 15".
function lasts(start: string, end: string) {
  const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
  const all = minutes(end) - minutes(start)
  return `${Math.floor(all / 60)} h${all % 60 ? ` ${all % 60}` : ""}`
}

// What stands on the sky: the hour of one booking, or the sea today with
// everyone who goes in on the tide's line.
function BookingFigure({ booking, now }: { booking: Booking; now?: string }) {
  return (
    <AppShellFigure value={booking.start} detail={`${booking.day}, ${booking.beach}`}>
      <DayLine label="Tide, low at 13:32" points={tide} now={now} marks={[{ id: booking.id, at: booking.start, label: booking.who, media: <Person name={booking.who} /> }]} />
    </AppShellFigure>
  )
}

const sea = { height: "1.2 m", more: "Baleal, water 15°, low tide 13:32" }

// The sea on one line, for a desktop's page: it has no picture to stand on.
function SeaLine({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <Text>{sea.height}</Text>
      <Text variant="muted">{sea.more}</Text>
    </div>
  )
}

function DayFigure({ bookings, now, onOpen }: { bookings: Booking[]; now: string; onOpen: (id: string) => void }) {
  return (
    <AppShellFigure value={sea.height} detail={sea.more}>
      <DayLine label="Tide, low at 13:32" points={tide} now={now} marks={bookings.map(({ id, start, who }) => ({ id, at: start, label: who, media: <Person name={who} />, onSelect: () => onOpen(id) }))} />
    </AppShellFigure>
  )
}

// A booking on its sheet: who, what they need, the four facts, what is left
// to do. children is what follows (their messages, what happened).
function BookingRecord({ booking, heading: Heading = "h3", onTick, children }: { booking: Booking; heading?: "h1" | "h2" | "h3"; onTick?: (id: string, done: boolean) => void; children?: React.ReactNode }) {
  const { who, what, note, day, start, end, beach, teacher, price, paid, confirmed, todo } = booking
  const facts = [
    { icon: ClockIcon, label: "When", value: `${day}, ${start}`, more: lasts(start, end) },
    { icon: MapPinIcon, label: "Beach", value: beach },
    { icon: UserIcon, label: "Instructor", value: teacher },
    { icon: WalletIcon, label: "Price", value: `€${price}`, more: paid ? "paid" : "to pay" },
  ]
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex items-center gap-4">
        <Person name={who} size="xl" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
          <Heading>
            <Text inline variant="title">
              {who}
            </Text>
          </Heading>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Text variant="muted">{what}</Text>
            {!confirmed && (
              <Badge look="status" tone="warning">
                To confirm
              </Badge>
            )}
          </div>
        </div>
      </div>
      {note && <Text variant="reading">{note}</Text>}
      <DescriptionList layout="icons">
        {facts.map(({ icon: Icon, label, value, more }) => (
          <DescriptionItem key={label}>
            <DescriptionTerm>
              <Icon aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </DescriptionTerm>
            <DescriptionDetails className="flex-wrap gap-y-0">
              {value} {more && <Text inline variant="muted">{more}</Text>}
            </DescriptionDetails>
          </DescriptionItem>
        ))}
      </DescriptionList>
      {todo.length > 0 && (
        <ItemGroup aria-label="To do" className="-mx-2.5 w-auto gap-0">
          {todo.map(({ id, label, done }) => (
            <Item key={id} size="sm" className="flex-nowrap">
              <ItemActions>
                <Checkbox look="round" id={`todo-${booking.id}-${id}`} aria-label={label} checked={done} onCheckedChange={(checked) => onTick?.(id, checked === true)} />
              </ItemActions>
              <ItemContent>
                <ItemTitle>{label}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      )}
      {children}
    </div>
  )
}

export { BookingFigure, BookingRecord, DayFigure, SeaLine, needs as bookingNeeds, type Booking, Person, PersonName, pages as schoolPages, school, sky as schoolSky }
