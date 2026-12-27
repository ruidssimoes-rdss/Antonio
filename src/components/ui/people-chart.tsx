"use client"

import * as React from "react"
import { cn } from "cn"

import { useSize } from "@/components/ui/use-motion"

// People Chart: a line for each person, with their face at its end, against
// the pace the work should keep. Press a face and the others step back. Faces
// that end near each other move apart, so all of them can be read and
// pressed. Put the finding in a title above it: "Inês is 34 points behind".
// For up to six people. Values are 0 to 100.

type PeopleChartPerson = { id: string; name: string; media: React.ReactNode; values: number[] }

const face = 28

function PeopleChart({
  people,
  periods,
  pace = true,
  selected,
  onSelectedChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // Values from 0 to 100, one for each period so far. media is an Avatar.
  people: PeopleChartPerson[]
  // The name of every period, the ones still to come too.
  periods: string[]
  // The dotted line from nothing at the start to everything at the end.
  pace?: boolean
  selected?: string | null
  onSelectedChange?: (id: string | null) => void
}) {
  const [ref, { width, height }] = useSize<HTMLDivElement>()
  const now = Math.max(...people.map(({ values }) => values.length)) - 1
  const x = (i: number) => 4 + (i / Math.max(1, periods.length - 1)) * (width - 76)
  const y = (value: number) => height - 24 - (value / 100) * (height - 48)
  const last = (person: PeopleChartPerson) => person.values[person.values.length - 1] ?? 0

  // From the lowest up, each face at least its own height from the one before.
  const places = new Map<string, number>()
  let floor = Infinity
  for (const person of [...people].sort((a, b) => last(a) - last(b))) {
    const place = Math.min(y(last(person)), floor - face)
    places.set(person.id, place)
    floor = place
  }
  return (
    <div ref={ref} data-slot="people-chart" role="group" className={cn("relative h-64 w-full", className)} {...props}>
      {width > 0 && (
        <svg width={width} height={height} aria-hidden="true" className="absolute inset-0 overflow-visible">
          {[0, 50, 100].map((value) => (
            <g key={value}>
              <line x1="0" x2={width} y1={y(value)} y2={y(value)} className="stroke-border" />
              <text x={width} y={y(value) - 5} textAnchor="end" className="fill-muted-foreground text-xs">
                {value}%
              </text>
            </g>
          ))}
          {pace && <line x1={x(0)} y1={y(0)} x2={x(periods.length - 1)} y2={y(100)} strokeDasharray="2 4" className="stroke-quiet-foreground" />}
          {periods.map((period, i) => (
            <text key={period} x={x(i)} y={height - 4} textAnchor={i ? "middle" : "start"} className={cn("text-xs", i === now ? "fill-foreground" : "fill-muted-foreground")}>
              {period}
            </text>
          ))}
          {people.map(({ id, values }) => {
            const path = values.map((value, i) => `${i ? "L" : "M"}${x(i)} ${y(value)}`).join("")
            return (
              <path
                key={id}
                d={path}
                style={{ d: `path("${path}")` } as React.CSSProperties}
                fill="none"
                strokeWidth={selected === id ? 2 : 1.4}
                strokeLinejoin="round"
                className={cn("transition-all duration-move ease-drum motion-reduce:transition-none", selected === id ? "stroke-foreground" : "stroke-control-edge")}
              />
            )
          })}
        </svg>
      )}
      {width > 0 &&
        people.map((person) => {
          const on = selected === person.id
          return (
            <button
              key={person.id}
              type="button"
              aria-pressed={on}
              aria-label={`${person.name}, ${last(person)}%`}
              onClick={() => onSelectedChange?.(on ? null : person.id)}
              style={{ left: x(person.values.length - 1) - face / 2, top: (places.get(person.id) ?? 0) - face / 2, zIndex: on ? 2 : 1 }}
              className={cn(
                "absolute flex items-center gap-1.5 rounded-full text-sm tabular-nums outline-none transition-[top,opacity] duration-move ease-drum focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                selected && !on && "opacity-45"
              )}
            >
              <span className="size-7 rounded-full ring-2 ring-background *:size-full!">{person.media}</span>
              {on && <span className="animate-in fade-in-0 duration-quick">{last(person)}%</span>}
            </button>
          )
        })}
    </div>
  )
}

export { PeopleChart }
export type { PeopleChartPerson }
