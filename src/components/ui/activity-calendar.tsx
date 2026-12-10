"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Activity Calendar: days of activity as a calendar of squares.
// Left to right by default (orientation "horizontal"): one column per week,
// oldest on the left and the week with today on the right, seven day rows
// with Mon, Wed and Fri named at the start, and a month's name along the top
// over the week it begins in. A year (53 weeks) of 12px squares fits in
// 848px; where it does not fit, the weeks scroll sideways and open on today.
// orientation "vertical" turns it on its side: seven day columns under their
// letters, one row per week, oldest at the top and the week with today at
// the foot, a month's name in a column at the start, on the row where that
// month begins. Each day is empty or one
// of four levels, from a faint brand to the full brand. Today carries a ring
// drawn inside its square (todayLook "ring"), or a ring of fine checks in
// the brand and its faint level ("dither"); days after today in the last
// week are left out. With from and until the calendar shows that span
// instead of the last `weeks`: rows from the week holding from to the week
// holding until, days outside the span left blank, and days after today as
// quiet tiles that take no tooltip, focus or select.
// Under it a legend runs Less to More, or, when no day has any activity and
// an empty line is given, that line in its place. Cells are 12 square left
// to right and 28 on their side by default, 4 apart.
//
// Without describe or onDaySelect the whole is one picture for screen
// readers, named by its count of active days. With either, every day up to
// today can be pointed at: the grid is one Tab stop, arrows walk it by day
// and week, Home and End go to the row's ends, and each day reads its own
// name. describe gives the day a Tooltip on hover, keyboard focus and tap;
// Escape closes it. onDaySelect runs on click, Enter and Space.
//
// On its side, align "grid" centres the whole, month names included; "days" fills the
// width it is given and centres the seven day columns in it, so they line up
// under what sits above and below, with the month names hanging to their
// left. Where there is too little room to hang them, the whole slides right
// until the names fit, rather than cutting them.

type ActivityLevel = 0 | 1 | 2 | 3 | 4

const activityCalendarLabels = {
  // The picture's name. {count} active days, {weeks} the weeks shown.
  summary: "{count} active days in the last {weeks} weeks",
  less: "Less",
  more: "More",
  // Sunday first, as Date.getDay counts; weekStart picks the first column.
  weekdays: ["S", "M", "T", "W", "T", "F", "S"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  // A day's name for screen readers, when describe gives no plain text:
  // {weekday} {day} {month} {year} {level}, and {date} as 2026-12-06.
  day: "{weekday} {day} {month}: {level}",
  // Sunday first, for {weekday}.
  weekdayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  // No activity, then levels 1 to 4, for {level}.
  levels: ["No activity", "Light", "Moderate", "High", "Very high"],
}

type ActivityCalendarLabels = typeof activityCalendarLabels

// The faint brand to the full brand, mixed into the card under them.
const levelFill: Record<ActivityLevel, string> = {
  0: "bg-muted",
  1: "bg-[color-mix(in_oklab,var(--primary)_25%,var(--card))]",
  2: "bg-[color-mix(in_oklab,var(--primary)_50%,var(--card))]",
  3: "bg-[color-mix(in_oklab,var(--primary)_75%,var(--card))]",
  4: "bg-primary",
}

// Days still to come in a span: the empty fill at half strength.
const futureFill = "bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))]"

// Today's dither: a 2px ring inside the square, 1px checks of the brand and
// its faint level, cut out of a full square by a mask.
const ditherStyle: React.CSSProperties = {
  backgroundImage: "repeating-conic-gradient(var(--primary) 0 25%, color-mix(in oklab, var(--primary) 25%, var(--card)) 0 50%)",
  backgroundSize: "2px 2px",
  mask: "linear-gradient(var(--primary) 0 0) content-box exclude, linear-gradient(var(--primary) 0 0)",
}

function TodayDither() {
  return <span aria-hidden="true" data-slot="activity-calendar-dither" style={ditherStyle} className="pointer-events-none absolute inset-0 rounded-xs p-0.5" />
}

function dayKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

function parseDay(value: Date | string) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  const [year, month, day] = value.split("-").map(Number)
  return new Date(year, month - 1, day)
}

function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

function fillLabel(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""))
}

type DayPayload = { date: string; level: ActivityLevel }

function ActivityCalendar({
  days,
  today: todaySet,
  weeks: weeksSet = 15,
  from: fromSet,
  until: untilSet,
  todayLook = "ring",
  weekStart = 1,
  orientation = "horizontal",
  cellSize: cellSizeSet,
  align = "grid",
  empty,
  describe,
  onDaySelect,
  labels: labelsSet,
  className,
}: {
  // A day ("2026-12-06") to its level, 1 to 4; missing or 0 is no activity.
  days: Record<string, ActivityLevel | number>
  // The last day shown, ringed. Pass it from the server's day so the first
  // paint matches; without it, the browser's today.
  today?: Date | string
  // Rows, one per week, the week with today last.
  weeks?: number
  // A fixed span ("2026-10-01" to "2026-12-31"), future days included; it
  // replaces weeks. Both or neither.
  from?: Date | string
  until?: Date | string
  // Today's mark: a 2px ring in the text colour, or 2px of fine checks in
  // the brand and its faint level.
  todayLook?: "ring" | "dither"
  // The first day of a week: 1 Monday (default), 0 Sunday, 6 Saturday.
  weekStart?: 0 | 1 | 6
  // Weeks left to right (default), or weeks down with days across.
  orientation?: "horizontal" | "vertical"
  // A day's square in px: 12 left to right, 28 on its side. The gap stays 4.
  cellSize?: number
  // On its side only: "grid" centres the whole; "days" centres the day
  // columns and hangs the month names to their left.
  align?: "grid" | "days"
  // Shown in the legend's place while no day has activity.
  empty?: React.ReactNode
  // A day's tooltip, for every day up to today. Plain text also becomes the
  // day's name for screen readers; anything else falls back to labels.day.
  describe?: (date: string, level: ActivityLevel) => React.ReactNode
  // Runs on click, Enter and Space on a day up to today.
  onDaySelect?: (date: string) => void
  labels?: Partial<ActivityCalendarLabels>
  className?: string
}) {
  const labels = { ...activityCalendarLabels, ...labelsSet }
  const across = orientation === "horizontal"
  const cellSize = cellSizeSet ?? (across ? 12 : 28)
  const today = parseDay(todaySet ?? new Date())
  const span = fromSet !== undefined && untilSet !== undefined
  const from = span ? parseDay(fromSet) : null
  const until = span ? parseDay(untilSet) : null
  const weekOf = (date: Date) => addDays(date, -((date.getDay() - weekStart + 7) % 7))
  const first = from ? weekOf(from) : addDays(weekOf(today), -(weeksSet - 1) * 7)
  const weeks = until ? Math.round((weekOf(until).getTime() - first.getTime()) / 864e5 / 7) + 1 : weeksSet
  // The last day that can be pointed at, and the first.
  const lastLived = until && until < today ? until : today
  // The summary's {weeks}: in a span, only the weeks lived so far.
  const livedWeeks = span ? Math.max(0, Math.round((weekOf(lastLived).getTime() - first.getTime()) / 864e5 / 7) + 1) : weeks
  const firstDay = from ?? first
  const inSpan = (date: Date) => !from || !until || (date >= from && date <= until)
  const columns = Array.from({ length: 7 }, (_, at) => (weekStart + at) % 7)
  const interactive = describe !== undefined || onDaySelect !== undefined

  const level = (date: Date): ActivityLevel => {
    const value = Math.round(Number(days[dayKey(date)] ?? 0))
    return Math.min(4, Math.max(0, value)) as ActivityLevel
  }
  const rows = Array.from({ length: weeks }, (_, row) => Array.from({ length: 7 }, (_, column) => addDays(first, row * 7 + column)))
  let count = 0
  for (const row of rows) for (const date of row) if (inSpan(date) && date <= today && level(date) > 0) count += 1

  // A month's name on the row it begins in; the first row names its own.
  const monthOf = (row: Date[], at: number) => {
    const start = row.find((date) => date.getDate() === 1 && (span ? inSpan(date) : date <= today))
    if (start) return labels.months[start.getMonth()]
    return at === 0 ? labels.months[(from ?? row[0]).getMonth()] : null
  }

  const quiet = count === 0 && empty !== undefined
  const dither = todayLook === "dither"
  const hang = !across && align === "days"
  // Grid lines. On its side: the month column is 1, days start at 2, weeks
  // run down from row 2. Left to right: weekday names in column 1, weeks
  // from column 2; month names in row 1, days from row 2.
  const place = (week: number, day: number): React.CSSProperties =>
    across ? { gridRow: day + 2, gridColumn: week + 2 } : { gridRow: week + 2, gridColumn: day + 2 }
  // Left to right, a month's name over the week it begins in, running until
  // the next one; a name with under three weeks of room is left out.
  const monthStarts = rows.flatMap((row, at) => {
    const name = monthOf(row, at)
    return name ? [{ at, name }] : []
  })
  // What a screen reader walks as rows: weeks on its side, weekdays left to
  // right, so a row is what the eye reads as one.
  const lines = across
    ? columns.map((_, day) => ({ key: `day-${day}`, cells: rows.map((row, week) => ({ date: row[day], week, day })) }))
    : rows.map((row, week) => ({ key: dayKey(row[0]), cells: row.map((date, day) => ({ date, week, day })) }))
  const scroller = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    // Open on today: the newest weeks are on the right.
    const box = scroller.current
    if (box) box.scrollLeft = box.scrollWidth
  }, [])

  // The one day that takes Tab, roving with the arrows; today until moved.
  const [focusSet, setFocus] = React.useState<string | null>(null)
  const firstKey = dayKey(firstDay)
  const lastKey = dayKey(lastLived)
  const focusKey = focusSet && focusSet >= firstKey && focusSet <= lastKey ? focusSet : lastKey
  const gridRef = React.useRef<HTMLDivElement>(null)
  const [handle] = React.useState(() => TooltipPrimitive.createHandle<DayPayload>())
  const idBase = React.useId()
  const cellId = (key: string) => `${idBase}-${key}`

  const moveTo = (date: Date) => {
    const next = date < firstDay ? firstDay : date > lastLived ? lastLived : date
    const key = dayKey(next)
    setFocus(key)
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${key}"]`)?.focus()
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>, date: Date) => {
    const column = (date.getDay() - weekStart + 7) % 7
    const week = Math.round((weekOf(date).getTime() - first.getTime()) / 864e5 / 7)
    const steps: Record<string, number> = across
      ? { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1, Home: -week * 7, End: (weeks - 1 - week) * 7 }
      : { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -column, End: 6 - column }
    if (event.key in steps) {
      event.preventDefault()
      moveTo(addDays(date, steps[event.key]))
    } else if ((event.key === "Enter" || event.key === " ") && onDaySelect) {
      event.preventDefault()
      onDaySelect(dayKey(date))
    }
  }

  const dayName = (date: Date, at: ActivityLevel) => {
    const text = describe?.(dayKey(date), at)
    if (typeof text === "string" || typeof text === "number") return String(text)
    return fillLabel(labels.day, {
      weekday: labels.weekdayNames[date.getDay()],
      day: date.getDate(),
      month: labels.months[date.getMonth()],
      year: date.getFullYear(),
      level: labels.levels[at],
      date: dayKey(date),
    })
  }

  const square = (date: Date, at: ActivityLevel | null, isToday: boolean) =>
    cn(
      "aspect-square w-full rounded-xs",
      at !== null && levelFill[at],
      isToday && (dither ? "relative" : "ring-2 ring-foreground ring-inset")
    )

  const grid = (
    <div
      ref={gridRef}
      role={interactive ? "grid" : "img"}
      aria-label={fillLabel(labels.summary, { count, weeks: livedWeeks })}
      data-align={align}
      className={cn(
        "grid items-center gap-1",
        // Days: the month column and an empty one on the right share the
        // room left over, so the days sit in the middle; the month column
        // never goes below its names.
        // In a narrow place (a phone, a Split Layout half) the day columns
        // give way, so the squares shrink below cellSize and the seven days
        // still fit beside the month names.
        "max-w-full",
        across
          ? "w-max grid-cols-[auto_repeat(var(--weeks),var(--cell))] grid-rows-[auto_repeat(7,var(--cell))]"
          : hang
            ? "w-full grid-cols-[minmax(max-content,1fr)_repeat(7,minmax(0,var(--cell)))_minmax(0,1fr)]"
            : "grid-cols-[auto_repeat(7,minmax(0,var(--cell)))]"
      )}
      style={{ "--weeks": weeks } as React.CSSProperties}
    >
      {across ? (
        <div aria-hidden="true" className="contents">
          <span style={{ gridRow: 1, gridColumn: 1 }} />
          {monthStarts.map(({ at, name }, index) => {
            const until = monthStarts[index + 1]?.at ?? weeks
            if (until - at < 3) return null
            return (
              <span
                key={at}
                style={{ gridRow: 1, gridColumn: `${at + 2} / ${until + 2}` }}
                className="h-4 truncate pb-1 text-xs leading-3 text-muted-foreground"
              >
                {name.slice(0, 3)}
              </span>
            )
          })}
          {columns.map((day, at) =>
            at % 2 === 0 && at < 6 ? (
              <span
                key={at}
                style={{ gridRow: at + 2, gridColumn: 1 }}
                className="pr-2 text-xs leading-none whitespace-nowrap text-muted-foreground"
              >
                {labels.weekdayNames[day].slice(0, 3)}
              </span>
            ) : null
          )}
        </div>
      ) : (
        <div aria-hidden="true" className="contents">
          <span className="h-4" style={{ gridRow: 1, gridColumn: 1 }} />
          {columns.map((day, at) => (
            <span
              key={at}
              style={{ gridRow: 1, gridColumn: at + 2 }}
              className="flex h-4 items-center justify-center self-end text-xs text-muted-foreground"
            >
              {labels.weekdays[day]}
            </span>
          ))}
        </div>
      )}
      {lines.map(({ key: lineKey, cells }, rowAt) => (
        <div key={lineKey} role={interactive ? "row" : undefined} className="contents">
          {!across && (
            <span
              aria-hidden="true"
              style={{ gridRow: rowAt + 2, gridColumn: 1 }}
              className="pr-2 text-right text-sm whitespace-nowrap text-muted-foreground"
            >
              {monthOf(rows[rowAt], rowAt)}
            </span>
          )}
          {cells.map(({ date, week, day: column }) => {
            const after = date > today
            const isToday = date.getTime() === today.getTime()
            const key = dayKey(date)
            const style = place(week, column)
            // Outside the span: blank. After today in a span: a quiet tile.
            if (!inSpan(date)) return <span key={key} aria-hidden="true" style={style} className="aspect-square w-full" />
            if (after && span) {
              return <span key={key} aria-hidden="true" data-future="" style={style} className={cn("aspect-square w-full rounded-xs", futureFill)} />
            }
            const at = after ? null : level(date)
            if (!interactive || at === null) {
              return (
                <span
                  key={key}
                  aria-hidden="true"
                  data-level={at ?? undefined}
                  data-today={isToday || undefined}
                  style={style}
                  className={square(date, at, isToday)}
                >
                  {isToday && dither && <TodayDither />}
                </span>
              )
            }
            const cellProps = {
              role: "gridcell",
              "data-slot": "activity-calendar-day",
              "data-day": key,
              "data-level": at,
              "data-today": isToday || undefined,
              "aria-label": dayName(date, at),
              "aria-current": isToday ? ("date" as const) : undefined,
              tabIndex: key === focusKey ? 0 : -1,
              style,
              onFocus: () => setFocus(key),
              onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => onKeyDown(event, date),
              onClick: onDaySelect ? () => onDaySelect(key) : undefined,
              className: cn(
                square(date, at, isToday),
                // Focus: António's outline drawn inside the square, so the
                // grid's edge never clips it; inside today's ring on today.
                "outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid",
                // A card line inside it keeps it clear of any fill.
                isToday
                  ? "focus-visible:-outline-offset-4"
                  : "focus-visible:-outline-offset-(--size-focus) focus-visible:inset-ring-(length:--size-focus) focus-visible:inset-ring-card",
                onDaySelect && "cursor-pointer"
              ),
            }
            if (!describe) return <span key={key} {...cellProps}>{isToday && dither && <TodayDither />}</span>
            return (
              <TooltipTrigger
                key={key}
                id={cellId(key)}
                handle={handle}
                payload={{ date: key, level: at }}
                closeOnClick={false}
                render={<span {...cellProps} />}
                // A tap opens it too: touch has no hover.
                onPointerUp={(event: React.PointerEvent<HTMLElement>) => {
                  if (event.pointerType !== "mouse") handle.open(cellId(key))
                }}
              >
                {isToday && dither && <TodayDither />}
              </TooltipTrigger>
            )
          })}
        </div>
      ))}
    </div>
  )

  return (
    <div
      data-slot="activity-calendar"
      style={{ "--cell": `${cellSize}px` } as React.CSSProperties}
      className={cn(
        "flex max-w-full flex-col",
        across ? "w-fit gap-3" : "items-center gap-6",
        hang && "w-full",
        className
      )}
    >
      {across ? (
        // Wider than its room: the weeks scroll sideways, opened on today.
        <div ref={scroller} data-slot="activity-calendar-weeks" className="max-w-full overflow-x-auto overscroll-x-contain">
          {grid}
        </div>
      ) : (
        grid
      )}
      {describe && (
        <Tooltip handle={handle}>
          {({ payload }) => {
            const day = payload as DayPayload | undefined
            return day ? <TooltipContent>{describe(day.date, day.level)}</TooltipContent> : null
          }}
        </Tooltip>
      )}
      {quiet ? (
        <div data-slot="activity-calendar-empty" className={cn("max-w-80 text-sm text-muted-foreground", across ? "self-start" : "text-center")}>
          {empty}
        </div>
      ) : (
        <div data-slot="activity-calendar-legend" aria-hidden="true" className={cn("flex items-center gap-2 text-xs text-muted-foreground", across && "self-end")}>
          <span>{labels.less}</span>
          <span className="flex gap-1">
            {([0, 1, 2, 3, 4] as const).map((each) => (
              <span key={each} className={cn("size-2.5 rounded-xs", levelFill[each])} />
            ))}
          </span>
          <span>{labels.more}</span>
        </div>
      )}
    </div>
  )
}

export { ActivityCalendar, activityCalendarLabels }
export type { ActivityCalendarLabels, ActivityLevel }
