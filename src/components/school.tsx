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
import type { AppShellNavItem, AppShellTakeover } from "@/components/ui/app-shell"
import { AppShellFigure } from "@/components/ui/app-shell"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DayLine } from "@/components/ui/day-line"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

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
  const all = minutesOf(end) - minutesOf(start)
  return `${Math.floor(all / 60)} h${all % 60 ? ` ${all % 60}` : ""}`
}

const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

// What stands on the sky: how long until one booking (its hour is in the
// record), or the sea today with everyone who goes in on the tide's line.
function BookingFigure({ booking, now }: { booking: Booking; now?: string }) {
  const left = now ? minutesOf(booking.start) - minutesOf(now) : undefined
  const hours = left === undefined ? 0 : Math.max(1, Math.round(left / 60))
  const [value, detail] = left === undefined ? [booking.day, `At ${booking.start}`] : left <= 0 ? ["Now", `Until ${booking.end}`] : [`${hours} ${hours === 1 ? "hour" : "hours"}`, "Until the lesson"]
  return (
    <AppShellFigure value={value} detail={detail}>
      <DayLine label="Tide, low at 13:32" points={tide} now={now} marks={[{ id: booking.id, at: booking.start, label: booking.who, media: <Person name={booking.who} /> }]} />
    </AppShellFigure>
  )
}

const sea = { height: "1.2 m", more: "Baleal, water 15°, low tide 13:32" }


function DayFigure({ bookings, now, onOpen }: { bookings: Booking[]; now: string; onOpen: (id: string) => void }) {
  return (
    <AppShellFigure value={sea.height} detail={sea.more}>
      <DayLine label="Tide, low at 13:32" points={tide} now={now} marks={bookings.map(({ id, start, who }) => ({ id, at: start, label: who, media: <Person name={who} />, onSelect: () => onOpen(id) }))} />
    </AppShellFigure>
  )
}

// What to do next with a booking, one main button: confirm it, take the money
// once the lesson has started, else write. Money is never asked for where
// Confirm just was, so a second tap does no harm.
function BookingActions({ booking, now, onConfirm, onPaid, onWrite }: { booking: Booking; now: string; onConfirm: () => void; onPaid: () => void; onWrite: () => void }) {
  const first = booking.who.split(" ")[0]
  const due = Boolean(booking.confirmed) && !booking.paid
  const here = due && booking.day === "Today" && booking.start <= now
  const paid = `Mark €${booking.price} paid`
  return (
    <div className="flex items-center gap-2">
      {!booking.confirmed ? (
        <Button className="flex-1" onClick={onConfirm}>
          Confirm booking
        </Button>
      ) : here ? (
        <Button className="flex-1" onClick={onPaid}>
          {paid}
        </Button>
      ) : (
        <Button variant="secondary" className="flex-1" onClick={onWrite}>
          Write to {first}
        </Button>
      )}
      {!booking.confirmed || here ? (
        <Button variant="secondary" size="icon" aria-label={`Write to ${first}`} onClick={onWrite}>
          <MessagesIcon />
        </Button>
      ) : (
        due && (
          <Button variant="secondary" size="icon" aria-label={paid} onClick={onPaid}>
            <WalletIcon />
          </Button>
        )
      )}
    </div>
  )
}

type Slot = { day: string; start: string; end: string }
type NewBooking = Slot & { who: string; what: string }

const regulars = ["Rita Gomes", "Pedro Matos", "Beatriz Carvalho", "Diogo Ribeiro"]
const kinds = ["Beginner", "Improver", "Private"]
const nextFree: Slot[] = [
  { day: "Tomorrow", start: "11:00", end: "12:30" },
  { day: "Friday", start: "11:00", end: "12:30" },
  { day: "Saturday", start: "11:00", end: "12:30" },
]

// One question with a few answers, each a tap.
function Choose({ id, label, value, options, onChange }: { id: string; label: string; value: string; options: { value: string; label: string; face?: string }[]; onChange: (value: string) => void }) {
  return (
    <Field>
      <FieldLabel id={id}>{label}</FieldLabel>
      <ToggleGroup aria-labelledby={id} size="touch" variant="outline" className="flex-wrap" value={[value]} onValueChange={([next]) => next && onChange(next)}>
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value} aria-label={option.face}>
            {option.face && <Person name={option.face} size="sm" />}
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Field>
  )
}

// The two things any screen can start: book someone, or write to them. Each
// rises over the page (App Shell's takeover). With a name it starts on them.
function useSchoolSheets({ start, slots = nextFree, onBook, onSend }: { start?: "book"; slots?: Slot[]; onBook?: (booking: NewBooking) => void; onSend?: (who: string) => void }) {
  const [open, setOpen] = React.useState(start !== undefined)
  const [asked, setAsked] = React.useState<"book" | "write">("book")
  const [named, setNamed] = React.useState<string>()
  const [who, setWho] = React.useState(regulars[0])
  const [what, setWhat] = React.useState("Private")
  const [at, setAt] = React.useState(0)
  const words = React.useRef<HTMLTextAreaElement>(null)
  const ask = (kind: "book" | "write", name?: string) => {
    toast.close()
    setAsked(kind)
    setNamed(name)
    setWho(name ?? regulars[0])
    setOpen(true)
  }
  const first = who.split(" ")[0]
  const slot = slots[at]
  const whom = !named && <Choose id="sheet-who" label={asked === "book" ? "Who" : "To"} value={who} options={regulars.map((name) => ({ value: name, label: name.split(" ")[0], face: name }))} onChange={setWho} />
  const takeover: AppShellTakeover =
    asked === "book"
      ? {
          open,
          onOpenChange: setOpen,
          title: named ? `Book ${first}` : "New booking",
          actions: (
            <Button
              onClick={() => {
                onBook?.({ ...slot, who, what })
                setOpen(false)
              }}
            >
              Book {first}, {/day$/.test(slot.day) ? slot.day : slot.day.toLowerCase()} {slot.start}
            </Button>
          ),
          children: (
            <FieldGroup>
              {whom}
              <Choose id="sheet-what" label="Lesson" value={what} options={kinds.map((kind) => ({ value: kind, label: kind }))} onChange={setWhat} />
              <Choose id="sheet-when" label="When" value={String(at)} options={slots.map(({ day, start: from }, index) => ({ value: String(index), label: `${day}, ${from}` }))} onChange={(next) => setAt(Number(next))} />
            </FieldGroup>
          ),
        }
      : {
          open,
          onOpenChange: setOpen,
          title: named ? `Write to ${first}` : "New message",
          actions: (
            <Button
              onClick={() => {
                if (!words.current?.value.trim()) return words.current?.focus()
                onSend?.(who)
                setOpen(false)
              }}
            >
              Send to {first}
            </Button>
          ),
          children: (
            <FieldGroup>
              {whom}
              <Field>
                <FieldLabel htmlFor="sheet-words">Message</FieldLabel>
                <Textarea key={who} ref={words} id="sheet-words" rows={4} placeholder={`Hi ${first},`} />
              </Field>
            </FieldGroup>
          ),
        }
  return { takeover, book: (name?: string) => ask("book", name), write: (name?: string) => ask("write", name) }
}

// A booking on its sheet: who, what they need, the four facts, what is left
// to do. children is what follows (their messages, what happened).
// apart leaves the list out, for a page that gives it a place of its own.
function BookingRecord({ booking, heading: Heading = "h3", apart, onTick, children }: { booking: Booking; apart?: boolean; heading?: "h1" | "h2" | "h3"; onTick?: (id: string, done: boolean) => void; children?: React.ReactNode }) {
  const { who, what, note, day, start, end, beach, teacher, price, paid, confirmed } = booking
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
      {!apart && <BookingTodo booking={booking} onTick={onTick} />}
      {children}
    </div>
  )
}

// What is left to do for a booking, each line ticked where it stands.
function BookingTodo({ booking: { id: owner, todo }, onTick }: { booking: Booking; onTick?: (id: string, done: boolean) => void }) {
  if (todo.length === 0) return null
  return (
        <ItemGroup aria-label="To do" className="-mx-2.5 w-auto gap-0">
          {todo.map(({ id, label, done }) => (
            <Item key={id} size="sm" className="flex-nowrap">
              <ItemActions>
                <Checkbox look="round" id={`todo-${owner}-${id}`} aria-label={label} checked={done} onCheckedChange={(checked) => onTick?.(id, checked === true)} />
              </ItemActions>
              <ItemContent>
                <ItemTitle>{label}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
  )
}

export { BookingActions, BookingFigure, BookingRecord, BookingTodo, Choose, DayFigure, needs as bookingNeeds, type Booking, Person, PersonName, pages as schoolPages, school, sky as schoolSky, useSchoolSheets, type NewBooking }
