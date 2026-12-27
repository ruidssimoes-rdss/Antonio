"use client"

import * as React from "react"
import { cn } from "cn"

import { useSize } from "@/components/ui/use-motion"

// Return Chart: how many of each month's new people came back after one
// month, two, three. Lines and a table of the same numbers stand over each
// other, in one ink: darker is more. The title is the finding, and reads
// whatever you touch in the table.
// Every number can be reached with the keyboard and is named in full.

// Room for the name of a group: the lines above start where it ends.
const side = 68

type ReturnGroup = { name: string; values: number[] }
type ReturnCell = { group: ReturnGroup; after: number; value: number }

function ReturnChart({
  groups,
  title,
  marked,
  after = (n) => `after ${n}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "children"> & {
  // Values from 0 to 100, the first always 100: everyone was there.
  groups: ReturnGroup[]
  // What the chart says: at rest with nothing, else about one number.
  title: (cell: ReturnCell | null) => string
  // The name of the group whose line is dark at rest.
  marked?: string
  // How a column is read aloud.
  after?: (n: number) => string
}) {
  const [at, setAt] = React.useState<[number, number] | null>(null)
  const [ref, { width, height }] = useSize<HTMLDivElement>()
  const columns = Math.max(...groups.map(({ values }) => values.length))
  const x = (i: number) => side + 2 + ((width - side - 2) / columns) * (i + 0.5)
  const y = (value: number) => 6 + (1 - value / 100) * (height - 12)
  const cell = at && { group: groups[at[0]], after: at[1], value: groups[at[0]].values[at[1]] }
  const move = (event: React.KeyboardEvent, row: number, column: number) => {
    const by = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[event.key]
    if (!by) return
    event.preventDefault()
    event.currentTarget.closest("[data-slot=return-chart]")?.querySelector<HTMLElement>(`[data-cell="${row + by[0]} ${column + by[1]}"]`)?.focus()
  }
  return (
    <div data-slot="return-chart" onPointerLeave={() => setAt(null)} className={cn("flex w-full flex-col", className)} {...props}>
      <p aria-live="polite" className="min-h-14 text-balance text-heading font-(--weight-display)">
        {title(cell)}
      </p>
      <div ref={ref} aria-hidden="true" className="min-h-28 flex-1">
        {width > 0 && (
          <svg width={width} height={height} className="overflow-visible">
            {groups.map(({ name, values }, i) => (
              <path
                key={name}
                d={values.map((value, k) => `${k ? "L" : "M"}${x(k)} ${y(value)}`).join("")}
                fill="none"
                strokeWidth={at?.[0] === i ? 2 : 1.4}
                className={cn("transition-[stroke,stroke-width] duration-quick", at ? (at[0] === i ? "stroke-foreground" : "stroke-border") : name === marked ? "stroke-foreground" : "stroke-control-edge")}
              />
            ))}
            {cell && at && <circle cx={x(at[1])} cy={y(cell.value)} r="4" className="fill-foreground" />}
          </svg>
        )}
      </div>
      <div style={{ gridTemplateColumns: `${side}px repeat(${columns}, 1fr)` }} className="mt-2 grid gap-0.5 text-center text-xs tabular-nums">
        {groups.map(({ name, values }, row) => (
          <div key={name} className="contents">
            <span className="flex items-center text-muted-foreground">{name}</span>
            {Array.from({ length: columns }, (_, i) => {
              const value = values[i]
              if (value === undefined) return <span key={i} />
              const ink = i ? value * 1.1 : 88
              return (
                <button
                  key={i}
                  type="button"
                  data-cell={`${row} ${i}`}
                  tabIndex={(at ? at[0] === row && at[1] === i : !row && !i) ? 0 : -1}
                  aria-label={`${name}, ${after(i)}, ${value}%`}
                  onPointerEnter={() => setAt([row, i])}
                  onFocus={() => setAt([row, i])}
                  onClick={() => setAt([row, i])}
                  onKeyDown={(event) => move(event, row, i)}
                  style={{ background: `color-mix(in oklab, var(--mark) ${Math.round(ink)}%, var(--background))` }}
                  className={cn(
                    "h-7 rounded-sm outline-none transition-opacity duration-quick pointer-coarse:h-9",
                    ink > 50 ? "text-background" : "text-foreground",
                    at && at[0] !== row && at[1] !== i && "opacity-40",
                    at?.[0] === row && at[1] === i && "ring-2 ring-foreground"
                  )}
                >
                  {value}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export { ReturnChart }
export type { ReturnCell, ReturnGroup }
