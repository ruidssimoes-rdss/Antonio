import * as React from "react"
import { cn } from "cn"

// Activity Calendar: days of activity as a vertical calendar of squares.
// Seven day columns under their letters, one row per week, oldest at the
// top and the week with today at the foot; a month's name sits in a column
// at the start, on the row where that month begins. Each day is empty or one
// of four levels, from a faint brand to the full brand. Today carries a ring
// drawn inside its square; days after today in the last week are left out.
// Under it a legend runs Less to More, or, when no day has any activity and
// an empty line is given, that line in its place. Cells are 28 square by
// default, 4 apart. The whole is one picture for screen readers, named by
// its count of active days.

type ActivityLevel = 0 | 1 | 2 | 3 | 4

const activityCalendarLabels = {
  // The picture's name. {count} active days, {weeks} the weeks shown.
  summary: "{count} active days in the last {weeks} weeks",
  less: "Less",
  more: "More",
  // Sunday first, as Date.getDay counts; weekStart picks the first column.
  weekdays: ["S", "M", "T", "W", "T", "F", "S"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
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

function ActivityCalendar({
  days,
  today: todaySet,
  weeks = 15,
  weekStart = 1,
  cellSize = 28,
  empty,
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
  // The first column: 1 Monday (default), 0 Sunday, 6 Saturday.
  weekStart?: 0 | 1 | 6
  // A day's square in px; the gap stays 4.
  cellSize?: number
  // Shown in the legend's place while no day has activity.
  empty?: React.ReactNode
  labels?: Partial<ActivityCalendarLabels>
  className?: string
}) {
  const labels = { ...activityCalendarLabels, ...labelsSet }
  const today = parseDay(todaySet ?? new Date())
  const lead = (today.getDay() - weekStart + 7) % 7
  const first = addDays(today, -lead - (weeks - 1) * 7)
  const columns = Array.from({ length: 7 }, (_, at) => (weekStart + at) % 7)

  const level = (date: Date): ActivityLevel => {
    const value = Math.round(Number(days[dayKey(date)] ?? 0))
    return Math.min(4, Math.max(0, value)) as ActivityLevel
  }
  const rows = Array.from({ length: weeks }, (_, row) => Array.from({ length: 7 }, (_, column) => addDays(first, row * 7 + column)))
  let count = 0
  for (const row of rows) for (const date of row) if (date <= today && level(date) > 0) count += 1

  // A month's name on the row it begins in; the first row names its own.
  const monthOf = (row: Date[], at: number) => {
    const start = row.find((date) => date.getDate() === 1 && date <= today)
    if (start) return labels.months[start.getMonth()]
    return at === 0 ? labels.months[row[0].getMonth()] : null
  }

  const quiet = count === 0 && empty !== undefined

  return (
    <div
      data-slot="activity-calendar"
      style={{ "--cell": `${cellSize}px` } as React.CSSProperties}
      className={cn("flex flex-col items-center gap-6", className)}
    >
      <div
        role="img"
        aria-label={fillLabel(labels.summary, { count, weeks })}
        className="grid grid-cols-[auto_repeat(7,var(--cell))] items-center gap-1"
      >
        <span aria-hidden="true" className="h-4" />
        {columns.map((day, at) => (
          <span key={at} aria-hidden="true" className="flex h-4 items-center justify-center self-end text-xs text-muted-foreground">
            {labels.weekdays[day]}
          </span>
        ))}
        {rows.map((row, at) => (
          <React.Fragment key={dayKey(row[0])}>
            <span aria-hidden="true" className="pr-2 text-right text-sm whitespace-nowrap text-muted-foreground">
              {monthOf(row, at)}
            </span>
            {row.map((date) => {
              const after = date > today
              const isToday = date.getTime() === today.getTime()
              return (
                <span
                  key={dayKey(date)}
                  aria-hidden="true"
                  data-level={after ? undefined : level(date)}
                  data-today={isToday || undefined}
                  className={cn(
                    "size-(--cell) rounded-xs",
                    !after && levelFill[level(date)],
                    isToday && "ring-2 ring-foreground ring-inset"
                  )}
                />
              )
            })}
          </React.Fragment>
        ))}
      </div>
      {quiet ? (
        <div data-slot="activity-calendar-empty" className="max-w-80 text-center text-sm text-muted-foreground">
          {empty}
        </div>
      ) : (
        <div data-slot="activity-calendar-legend" aria-hidden="true" className="flex items-center gap-2 text-xs text-muted-foreground">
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
