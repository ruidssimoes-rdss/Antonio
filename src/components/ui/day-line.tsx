"use client"

import * as React from "react"
import { cn } from "cn"

// Day Line: a day as one line that rises and falls (the tide, a load, how
// busy a place gets), with who or what is on it. points are its highs and
// lows, each a time and a height from 0 to 1, and the line runs smoothly from
// one to the next. A mark sits on the line at its time, usually an Avatar, and
// is a button when it can be opened. now draws an upright line, the one accent
// on it. It takes the colour of the text around it, so it reads on a picture
// as on a page, and it is as wide as its place and 112 tall, 160 with room.
// A screen reader hears label, then the marks by name and time.

type DayLinePoint = { at: string; level: number }

type DayLineMark = { id: string; at: string; label: string; media: React.ReactNode; onSelect?: () => void }

const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

// The height at a minute: half a wave between the two points around it.
function levelAt(points: [minute: number, level: number][], minute: number) {
  const after = points.findIndex(([at]) => at >= minute)
  if (after === -1) return points.at(-1)?.[1] ?? 0.5
  if (after === 0) return points[0][1]
  const [a, from] = points[after - 1]
  const [b, to] = points[after]
  return from + ((to - from) * (1 - Math.cos(((minute - a) / (b - a)) * Math.PI))) / 2
}

function DayLine({
  points,
  marks = [],
  from = "07:00",
  to = "19:00",
  now,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  points: DayLinePoint[]
  marks?: DayLineMark[]
  from?: string
  to?: string
  now?: string
  // What the line is: "Tide at Baleal, low at 13:32".
  label: string
}) {
  const start = minutesOf(from)
  const end = minutesOf(to)
  const heights = points.map(({ at, level }): [number, number] => [minutesOf(at), level])
  const x = (minute: number) => ((minute - start) / (end - start)) * 100
  const y = (minute: number) => 88 - levelAt(heights, minute) * 76
  const line = Array.from({ length: 49 }, (_, index) => start + ((end - start) * index) / 48)
  const spot = "absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
  return (
    <div data-slot="day-line" role="group" aria-label={label} className={cn("relative h-28 w-full @2xl/app-shell:h-40", className)} {...props}>
      {now && <span aria-hidden="true" style={{ left: `${x(minutesOf(now))}%` }} className="absolute -inset-y-1 w-px bg-info" />}
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <polyline points={line.map((minute) => `${x(minute).toFixed(2)},${y(minute).toFixed(2)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {marks.map(({ id, at, label: name, media, onSelect }) => {
        const minute = minutesOf(at)
        const face = <span className="rounded-full bg-sheet shadow-paper ring-3 ring-sheet *:block">{media}</span>
        const style = { left: `${x(minute)}%`, top: `${y(minute)}%` }
        return onSelect ? (
          <button key={id} type="button" aria-label={`${name}, ${at}`} style={style} onClick={onSelect} className={cn(spot, "outline-none focus-visible:ring-3 focus-visible:ring-ring/50")}>
            {face}
          </button>
        ) : (
          <span key={id} role="img" aria-label={`${name}, ${at}`} style={style} className={spot}>
            {face}
          </span>
        )
      })}
    </div>
  )
}

export { DayLine, type DayLineMark, type DayLinePoint }
