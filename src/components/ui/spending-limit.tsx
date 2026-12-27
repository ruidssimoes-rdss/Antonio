"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { clamp, readToken, useDrag, usePaint } from "@/components/ui/use-motion"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Spending Limit: what something has spent, who spent it, and a line to drag
// to say where it stops. The money is a field of dots: each spender has its
// own strength of ink, what is left up to the limit is faint, and past the
// limit fainter still. Pointing at a spender leaves only its dots. Pause sends
// a ring out from the button's side and the dots fade behind it.
// The line is a slider: the arrow keys move it one step. It never goes under
// what is already spent.

const strengths = [1, 0.55, 0.28, 0.18]
const gap = 5

type Spender = { label: string; amount: number }

const spendingLimitLabels = { of: "of {limit}", limit: "Spending limit", pause: "Pause", resume: "Carry on" }

function SpendingLimit({
  title,
  status,
  spenders,
  limit,
  max,
  step = 0.25,
  running = true,
  currency = "EUR",
  locale = "en-GB",
  onLimitChange,
  onRunningChange,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children"> & {
  title: React.ReactNode
  // Said on the right of the title: when it stops, or that it has.
  status?: React.ReactNode
  spenders: Spender[]
  limit: number
  // Where the scale ends.
  max: number
  step?: number
  running?: boolean
  currency?: string
  locale?: string
  onLimitChange?: (limit: number) => void
  // Without it there is no Pause.
  onRunningChange?: (running: boolean) => void
  labels?: Partial<typeof spendingLimitLabels>
}) {
  const labels = { ...spendingLimitLabels, ...given }
  const money = (value: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(value)
  const spent = spenders.reduce((sum, { amount }) => sum + amount, 0)
  const floor = Math.ceil(spent / step) * step
  const [lit, setLit] = React.useState<number | null>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const ring = React.useRef({ at: -1, was: running })
  const move = (value: number) => onLimitChange?.(clamp(Math.round(value / step) * step, floor, max))
  const drag = useDrag({ down: ({ x, w }) => move((x / w) * max), move: ({ x, w }) => move((x / w) * max) })

  usePaint(canvas, (c, w, h, dt) => {
    const wave = ring.current
    if (wave.at >= 0) wave.at = wave.at > w * 1.3 ? -1 : wave.at + dt * 520
    const columns = Math.floor(w / gap)
    const rows = Math.floor(h / gap)
    const ends = spenders.map((_, i) => spenders.slice(0, i + 1).reduce((sum, { amount }) => sum + amount, 0))
    c.fillStyle = readToken(c.canvas, "--foreground")
    for (let i = 0; i < columns; i++) {
      const value = (i / columns) * max
      const who = ends.findIndex((end) => value < end)
      for (let j = 0; j < rows; j++) {
        const x = i * gap + gap / 2
        const y = j * gap + gap / 2 + (h - rows * gap) / 2
        const grain = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1
        let ink = who < 0 ? (value < limit ? 0.13 : 0.05) : lit !== null && lit !== who ? 0.16 : (strengths[who] ?? 0.12)
        const far = Math.hypot(x - w, y - h / 2)
        const awake = wave.at >= 0 && far > wave.at ? wave.was : running
        if (who >= 0 && !awake) ink *= 0.35
        const near = wave.at < 0 ? 0 : clamp(1 - Math.abs(far - wave.at) / 24, 0, 1)
        c.globalAlpha = ink * (0.72 + grain * 0.28)
        c.beginPath()
        c.arc(x, y, 1.25 + near * 1.1, 0, 7)
        c.fill()
      }
    }
    c.globalAlpha = 1
  })

  return (
    <section data-slot="spending-limit" className={cn("flex w-full flex-col rounded-xl bg-card p-4 text-sm ring-1 ring-(--raised-edge)", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium">{title}</h3>
        <p aria-live="polite" className="text-muted-foreground tabular-nums">
          {status}
        </p>
      </div>
      <p className="mt-2 flex items-baseline gap-1.5">
        <RollingCounter value={spent} format={{ style: "currency", currency }} className="text-figure font-(--weight-display)" />
        <span className="text-muted-foreground tabular-nums">{labels.of.replace("{limit}", money(limit))}</span>
      </p>
      <div
        role="slider"
        tabIndex={0}
        aria-label={labels.limit}
        aria-valuemin={floor}
        aria-valuemax={max}
        aria-valuenow={limit}
        aria-valuetext={money(limit)}
        onKeyDown={(event) => {
          const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
          if (!by) return
          event.preventDefault()
          move(limit + by * step)
        }}
        {...drag}
        className="relative mt-4 h-11 cursor-ew-resize touch-none rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <canvas ref={canvas} aria-hidden="true" className="block size-full" />
        <span aria-hidden="true" style={{ left: `${(limit / max) * 100}%` }} className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground transition-[left] duration-overlay ease-even motion-reduce:transition-none">
          <span className="absolute top-1/2 left-1/2 h-5 w-2 -translate-1/2 rounded-full bg-foreground ring-2 ring-card" />
        </span>
      </div>
      <ul className="-mx-2 mt-3" onPointerLeave={() => setLit(null)}>
        {spenders.map(({ label, amount }, i) => (
          <li key={label} onPointerEnter={() => setLit(i)} className={cn("flex min-h-8 items-center gap-2 rounded-md px-2 transition-opacity duration-quick ease-even", lit !== null && lit !== i && "opacity-40")}>
            <span aria-hidden="true" style={{ opacity: strengths[i] ?? 0.12 }} className="size-2 shrink-0 rounded-full bg-foreground" />
            <span className="min-w-0 flex-1">{label}</span>
            <span className="tabular-nums">{money(amount)}</span>
          </li>
        ))}
      </ul>
      {onRunningChange && (
        <Button
          variant="secondary"
          className="mt-2 w-full"
          onClick={() => {
            if (!prefersReducedMotion(canvas.current)) ring.current = { at: 0, was: running }
            onRunningChange(!running)
          }}
        >
          {running ? labels.pause : labels.resume}
        </Button>
      )}
    </section>
  )
}

export { SpendingLimit, spendingLimitLabels }
export type { Spender }
