"use client"

import * as React from "react"
import { cn } from "cn"

// Schedule: a week with the hours down the side, or one day of it. An event
// sits where its hours are, on the muted fill, its name over one line of
// detail; two at once share the width. Only what changed is drawn louder:
// new, an ink outline; waiting, the same outline dashed, for one still to be
// agreed; moved, gone from here, its name struck through and quiet, with no
// fill. So the changes read at a glance and the rest of the week stays calm.
// A band shades hours that are off (wind, a holiday) with a hatch and says
// why under it. now draws a line across today.
// Under 576 of its own width (or with view "day") it is one day: the days as
// a row of buttons, 48 tall, a dot under each that holds a change, then that
// day's hours at full width. day and onDayChange control which.
// Dates are "2026-12-03" and hours "09:30", read as written: no time zone
// moves them. Without onEventSelect the events are not buttons.

type ScheduleEvent = {
  id: string
  date: string
  start: string
  end: string
  title: string
  detail?: string
  state?: "new" | "waiting" | "moved"
}

type ScheduleBand = { date: string; start: string; end: string; label: string }

const scheduleLabels = {
  today: "Today",
  days: "Days",
  new: "New",
  waiting: "Waiting",
  moved: "Moved",
  changed: "changed",
}

const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}
const dateOf = (date: string) => new Date(`${date}T00:00:00Z`)

// The height of an hour, and the room over the first line for its label.
// Both grow with the reader's text size, as the words inside do.
const hourHeight = 64
const top = 12
const rem = (px: number) => `${px / 16}rem`

// Events that overlap stand side by side: each takes the first lane free at
// its start, and all that touch share the width evenly.
function lanesOf(events: ScheduleEvent[]) {
  const placed: { event: ScheduleEvent; lane: number; lanes: number }[] = []
  let cluster: typeof placed = []
  let until = 0
  const close = () => {
    const lanes = Math.max(0, ...cluster.map(({ lane }) => lane)) + 1
    cluster.forEach((each) => (each.lanes = lanes))
    placed.push(...cluster)
    cluster = []
  }
  for (const event of [...events].sort((a, b) => minutesOf(a.start) - minutesOf(b.start))) {
    const start = minutesOf(event.start)
    if (start >= until) close()
    const busy = new Set(cluster.filter((each) => minutesOf(each.event.end) > start).map(({ lane }) => lane))
    let lane = 0
    while (busy.has(lane)) lane++
    cluster.push({ event, lane, lanes: 1 })
    until = Math.max(until, minutesOf(event.end))
  }
  close()
  return placed
}

function ScheduleEventBox({ event, shared, style, labels, onSelect }: { event: ScheduleEvent; shared: boolean; style: React.CSSProperties; labels: typeof scheduleLabels; onSelect?: (event: ScheduleEvent) => void }) {
  const Tag = onSelect ? "button" : "div"
  const length = minutesOf(event.end) - minutesOf(event.start)
  const short = length < 40
  // An hour and a quarter has room for two lines of each, at full width.
  const line = length < 75 || shared ? "truncate" : "line-clamp-2 shrink-0"
  return (
    <Tag
      type={onSelect ? "button" : undefined}
      data-slot="schedule-event"
      data-state={event.state}
      onClick={onSelect ? () => onSelect(event) : undefined}
      style={style}
      className={cn(
        "absolute flex min-w-0 flex-col overflow-hidden rounded-md bg-muted px-2 text-left text-xs outline-none transition-colors duration-quick focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
        short ? "justify-center" : "py-1.5",
        onSelect && "hover:bg-accent",
        event.state === "new" && "border border-foreground bg-background",
        event.state === "waiting" && "border border-dashed border-foreground bg-background",
        event.state === "moved" && "bg-background text-muted-foreground"
      )}
    >
      <span className="sr-only">
        {event.state ? `${labels[event.state]}: ` : ""}
        {event.start} to {event.end},{" "}
      </span>
      <span className={cn("w-full", line, event.state === "moved" ? "line-through" : "font-medium")}>{event.title}</span>
      {event.detail && !short && <span className={cn("w-full text-muted-foreground", line)}>{event.detail}</span>}
    </Tag>
  )
}

function Schedule({
  days,
  events,
  bands = [],
  from = 8,
  to = 19,
  today,
  now,
  view = "week",
  day: givenDay,
  onDayChange,
  onEventSelect,
  locale = "en-GB",
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // The dates shown, in order.
  days: string[]
  events: ScheduleEvent[]
  bands?: ScheduleBand[]
  // The first and last hour drawn.
  from?: number
  to?: number
  today?: string
  now?: string
  view?: "week" | "day"
  // The day on screen when one shows at a time; today, or the first, unless set.
  day?: string
  onDayChange?: (day: string) => void
  onEventSelect?: (event: ScheduleEvent) => void
  locale?: string
  labels?: Partial<typeof scheduleLabels>
}) {
  const labels = { ...scheduleLabels, ...given }
  const [innerDay, setInnerDay] = React.useState<string | null>(null)
  const wanted = givenDay ?? innerDay ?? today
  const day = wanted && days.includes(wanted) ? wanted : days[0]
  const format = (options: Intl.DateTimeFormatOptions) => {
    const formatter = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" })
    return (date: string) => formatter.format(dateOf(date))
  }
  const weekday = format({ weekday: "short" })
  const number = format({ day: "numeric" })
  const full = format({ weekday: "long", day: "numeric", month: "long" })
  const at = (time: string) => ((minutesOf(time) - from * 60) / 60) * hourHeight + top
  const hours = Array.from({ length: to - from + 1 }, (_, index) => from + index)
  const height = (to - from) * hourHeight + top * 2

  const gutter = (
    <div aria-hidden="true" className="relative w-14 shrink-0">
      {hours.map((hour) => (
        <span key={hour} className="absolute end-3 -translate-y-1/2 text-xs text-muted-foreground tabular-nums" style={{ top: rem((hour - from) * hourHeight + top) }}>
          {`${String(hour).padStart(2, "0")}:00`}
        </span>
      ))}
    </div>
  )

  const column = (date: string) => (
    <section key={date} aria-label={full(date)} className="relative min-w-0 flex-1 border-s">
      {bands
        .filter((band) => band.date === date)
        .map((band) => (
          <div key={band.start} className="absolute inset-x-0" style={{ top: rem(at(band.start)), height: rem(at(band.end) - at(band.start)) }}>
            <span aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 7px)" }} />
            <p className="absolute top-full inset-x-0 truncate px-3 pt-1.5 text-xs text-muted-foreground">{band.label}</p>
          </div>
        ))}
      {lanesOf(events.filter((event) => event.date === date)).map(({ event, lane, lanes }) => (
        <ScheduleEventBox
          key={event.id}
          event={event}
          shared={lanes > 1}
          labels={labels}
          onSelect={onEventSelect}
          style={{
            top: rem(at(event.start) + 1),
            height: rem(at(event.end) - at(event.start) - 2),
            insetInlineStart: `calc(${(lane / lanes) * 100}% + 4px)`,
            width: `calc(${100 / lanes}% - 8px)`,
          }}
        />
      ))}
      {now && date === today && minutesOf(now) >= from * 60 && minutesOf(now) <= to * 60 && (
        <div aria-hidden="true" data-slot="schedule-now" className="pointer-events-none absolute inset-x-0 z-10 h-px bg-foreground" style={{ top: rem(at(now)) }}>
          <span className="absolute start-0 top-1/2 size-1.5 -translate-1/2 rounded-full bg-foreground" />
        </div>
      )}
    </section>
  )

  return (
    <div data-slot="schedule" data-view={view} className={cn("group/schedule @container/schedule isolate flex h-full min-h-0 w-full min-w-0 flex-col overflow-y-auto", className)} {...props}>
      <div data-slot="schedule-week" className="hidden min-w-0 flex-col pb-4 group-data-[view=week]/schedule:@xl/schedule:flex">
        <div aria-hidden="true" className="sticky top-0 z-20 flex h-11 shrink-0 items-center border-b bg-background ps-14 pe-4 text-sm">
          {days.map((date) => (
            <span key={date} className={cn("min-w-0 flex-1 truncate px-2 tabular-nums", date === today ? "font-medium" : "text-muted-foreground")}>
              {`${date === today ? labels.today : weekday(date)} ${number(date)}`}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 pe-4" style={{ height: rem(height) }}>
          {gutter}
          {days.map(column)}
        </div>
      </div>

      <div data-slot="schedule-day" className="flex min-w-0 flex-col pb-4 group-data-[view=week]/schedule:@xl/schedule:hidden">
        <div role="group" aria-label={labels.days} className="sticky top-0 z-20 flex shrink-0 gap-1 border-b bg-background px-4 py-2">
          {days.map((date) => {
            const changed = events.some((event) => event.date === date && event.state)
            return (
              <button
                key={date}
                type="button"
                aria-pressed={date === day}
                aria-label={`${full(date)}${date === today ? `, ${labels.today}` : ""}${changed ? `, ${labels.changed}` : ""}`}
                onClick={() => {
                  setInnerDay(date)
                  onDayChange?.(date)
                }}
                className="relative flex h-12 min-w-0 flex-1 flex-col items-center justify-center rounded-md text-xs text-muted-foreground outline-none transition-colors duration-quick hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-selected aria-pressed:text-foreground motion-reduce:transition-none"
              >
                <span>{weekday(date)}</span>
                <span className={cn("text-sm text-foreground tabular-nums", date === today && "font-medium")}>{number(date)}</span>
                {changed && <span aria-hidden="true" className="absolute bottom-1 size-1 rounded-full bg-foreground" />}
              </button>
            )
          })}
        </div>
        <div className="flex shrink-0 pe-4" style={{ height: rem(height) }}>
          {gutter}
          {day && column(day)}
        </div>
      </div>
    </div>
  )
}

export { Schedule, scheduleLabels }
export type { ScheduleBand, ScheduleEvent }
