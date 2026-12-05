"use client"

import * as React from "react"
import { cn } from "cn"

// Density Strip: a slim strip of bars, one per day (or week), that shows
// where the rows of a list fall in time, and a window over it that narrows
// the list. Drag across the strip to draw a window, drag inside it to move
// it, drag either edge to resize it; the list follows on every move, not
// when the pointer lets go. Double click, or Escape, opens the window to
// the whole strip again. The edges are sliders for the keyboard: Arrow
// Left and Right move one bin, Shift moves seven, Home and End go to the
// ends. Bars inside the window are in the text colour, the rest quiet. It
// sits under a Period Picker, which sets the stretch the strip covers, and
// above the table it narrows. Nothing moves on its own; with reduced
// motion the bars change colour at once.

type DensityBin = { date: Date; count: number }

type DensityWindow = { from: Date; to: Date }

const densityStripLabels = {
  strip: "Rows over time",
  start: "Window start",
  end: "Window end",
  summary: "{from} to {to}",
}

type DensityStripLabels = Record<keyof typeof densityStripLabels, string>

const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" })

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

// The bins a window covers, as a first and last index.
function indexOf(bins: DensityBin[], date: Date, edge: "from" | "to") {
  if (edge === "from") {
    const i = bins.findIndex((bin) => bin.date >= date || sameDay(bin.date, date))
    return i === -1 ? bins.length - 1 : i
  }
  for (let i = bins.length - 1; i >= 0; i--) if (bins[i].date <= date || sameDay(bins[i].date, date)) return i
  return 0
}

function DensityStrip({
  bins,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  binDays = 1,
  formatDate = (date: Date) => dayMonth.format(date),
  labels: labelsSet,
  className,
  "aria-label": ariaLabel,
}: {
  bins: DensityBin[]
  // The window, or null for the whole strip.
  value?: DensityWindow | null
  defaultValue?: DensityWindow | null
  onValueChange?: (value: DensityWindow | null) => void
  // How many days one bin covers: 1 for days, 7 for weeks. A window's `to`
  // is the last day of its last bin.
  binDays?: number
  formatDate?: (date: Date) => string
  labels?: Partial<DensityStripLabels>
  className?: string
  "aria-label"?: string
}) {
  const labels = { ...densityStripLabels, ...labelsSet }
  const [own, setOwn] = React.useState<DensityWindow | null>(defaultValue)
  const value = valueProp !== undefined ? valueProp : own
  const n = bins.length
  const max = Math.max(1, ...bins.map((bin) => bin.count))
  const track = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ mode: "draw" | "move" | "from" | "to"; anchor: number; a: number; b: number; moved: boolean } | null>(null)

  const a = value ? indexOf(bins, value.from, "from") : 0
  const b = value ? Math.max(a, indexOf(bins, value.to, "to")) : n - 1
  const whole = !value

  const lastDay = (i: number) => {
    const date = new Date(bins[i].date)
    date.setDate(date.getDate() + binDays - 1)
    return date
  }

  const set = (from: number, to: number) => {
    const lo = Math.max(0, Math.min(from, to))
    const hi = Math.min(n - 1, Math.max(from, to))
    const next = lo === 0 && hi === n - 1 ? null : { from: bins[lo].date, to: lastDay(hi) }
    if (valueProp === undefined) setOwn(next)
    onValueChange?.(next)
  }

  const binAt = (clientX: number) => {
    const box = track.current?.getBoundingClientRect()
    if (!box) return 0
    return Math.max(0, Math.min(n - 1, Math.floor(((clientX - box.left) / box.width) * n)))
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !n) return
    const target = event.target as HTMLElement
    const edge = target.closest<HTMLElement>("[data-edge]")?.dataset.edge as "from" | "to" | undefined
    const i = binAt(event.clientX)
    event.currentTarget.setPointerCapture(event.pointerId)
    if (edge) drag.current = { mode: edge, anchor: i, a, b, moved: false }
    else if (!whole && i >= a && i <= b) drag.current = { mode: "move", anchor: i, a, b, moved: false }
    else drag.current = { mode: "draw", anchor: i, a: i, b: i, moved: false }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const i = binAt(event.clientX)
    if (i !== d.anchor) d.moved = true
    if (d.mode === "draw") set(d.anchor, i)
    else if (d.mode === "from") set(Math.min(i, d.b), d.b)
    else if (d.mode === "to") set(d.a, Math.max(i, d.a))
    else {
      const shift = Math.max(-d.a, Math.min(n - 1 - d.b, i - d.anchor))
      set(d.a + shift, d.b + shift)
    }
  }

  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    // A click without a drag picks its one bin.
    if (d && !d.moved && d.mode === "draw") set(d.anchor, d.anchor)
  }

  const onEdgeKey = (edge: "from" | "to") => (event: React.KeyboardEvent) => {
    const by = event.shiftKey ? 7 : 1
    const at = edge === "from" ? a : b
    let next = at
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = at - by
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = at + by
    else if (event.key === "Home") next = edge === "from" ? 0 : a
    else if (event.key === "End") next = edge === "from" ? b : n - 1
    else if (event.key === "Escape") return set(0, n - 1)
    else return
    event.preventDefault()
    if (edge === "from") set(Math.max(0, Math.min(next, b)), b)
    else set(a, Math.min(n - 1, Math.max(next, a)))
  }

  if (!n) return null
  const left = (a / n) * 100
  const width = ((b - a + 1) / n) * 100

  return (
    <div data-slot="density-strip" className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      <div
        ref={track}
        role="group"
        aria-label={ariaLabel ?? labels.strip}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => set(0, n - 1)}
        onKeyDown={(event) => event.key === "Escape" && set(0, n - 1)}
        className="relative h-8 w-full cursor-crosshair touch-none select-none"
      >
        <div aria-hidden="true" className={cn("absolute inset-0 flex items-end", n <= 120 && "gap-px")}>
          {bins.map((bin, i) => {
            const on = i >= a && i <= b
            return (
              <span
                key={bin.date.getTime()}
                data-on={on ? "" : undefined}
                style={{ height: bin.count ? `max(2px, ${(bin.count / max) * 100}%)` : "1px" }}
                className={cn(
                  "min-w-0 flex-1 rounded-t-xs bg-muted-foreground/30 transition-colors duration-quick ease-even motion-reduce:transition-none data-on:bg-foreground/80",
                  whole && "data-on:bg-muted-foreground/60",
                  !bin.count && "bg-border data-on:bg-border"
                )}
              />
            )
          })}
        </div>
        {!whole && (
          <div
            aria-hidden="true"
            data-slot="density-strip-window"
            style={{ left: `${left}%`, width: `${width}%` }}
            className="pointer-events-none absolute -inset-y-0.5 rounded-sm bg-foreground/5 ring-1 ring-foreground/15"
          />
        )}
        {(["from", "to"] as const).map((edge) => {
          const at = edge === "from" ? a : b
          const date = edge === "from" ? bins[a].date : lastDay(b)
          return (
            <div
              key={edge}
              data-edge={edge}
              role="slider"
              tabIndex={0}
              aria-label={edge === "from" ? labels.start : labels.end}
              aria-valuemin={0}
              aria-valuemax={n - 1}
              aria-valuenow={at}
              aria-valuetext={formatDate(date)}
              onKeyDown={onEdgeKey(edge)}
              style={{ left: `${edge === "from" ? left : left + width}%` }}
              className="group/edge absolute -inset-y-1 z-10 flex w-3 -translate-x-1/2 cursor-ew-resize justify-center outline-none"
            >
              <span
                className={cn(
                  "h-full w-0.5 rounded-full bg-foreground/40 transition-colors duration-quick ease-even group-hover/edge:bg-foreground group-focus-visible/edge:bg-foreground group-focus-visible/edge:ring-3 group-focus-visible/edge:ring-ring/50",
                  whole && "bg-transparent"
                )}
              />
            </div>
          )
        })}
      </div>
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground tabular-nums">
        <span>{formatDate(bins[0].date)}</span>
        {!whole && (
          <span className="text-foreground">
            {labels.summary.replace("{from}", formatDate(bins[a].date)).replace("{to}", formatDate(lastDay(b)))}
          </span>
        )}
        <span>{formatDate(lastDay(n - 1))}</span>
      </div>
    </div>
  )
}

export { DensityStrip, densityStripLabels }
export type { DensityBin, DensityWindow, DensityStripLabels }
