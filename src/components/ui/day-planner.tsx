"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, MicIcon } from "@/components/icons"
import { readToken, usePaint } from "@/components/ui/use-motion"

// Day Planner: today as one line, with a box to tick at every hour. The round
// button records a voice; the app turns what was said into a new item, which
// finds its own hour on the line. Without onRecord there is no button.
// The next thing to do is the one with the ring.
// Reduced motion: a new item is simply there, and the recording shows as
// level bars that do not run.

type Plan = { id: string; time: string; title: string; done?: boolean }

const dayPlannerLabels = { record: "Say what is next", stop: "Add it" }

function DayPlanner({
  plans,
  onDoneChange,
  recording = false,
  onRecord,
  onStop,
  level,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // In any order; time as 24 hours, "09:30".
  plans: Plan[]
  onDoneChange?: (id: string, done: boolean) => void
  recording?: boolean
  onRecord?: () => void
  onStop?: () => void
  // How loud the voice is now, from 0 to 1. Asked on every frame.
  level?: () => number
  labels?: Partial<typeof dayPlannerLabels>
}) {
  const labels = { ...dayPlannerLabels, ...given }
  const sorted = [...plans].sort((a, b) => a.time.padStart(5, "0").localeCompare(b.time.padStart(5, "0")))
  const next = sorted.find(({ done }) => !done)?.id
  const [first] = React.useState(() => new Set(plans.map(({ id }) => id)))
  return (
    <div data-slot="day-planner" className={cn("flex w-full flex-col rounded-xl bg-card p-4 text-sm ring-1 ring-(--raised-edge)", className)} {...props}>
      <ul>
        {sorted.map(({ id, time, title, done }) => (
          <li key={id} className={cn("group/plan relative", !first.has(id) && "animate-in fade-in-0 slide-in-from-bottom-2 duration-move ease-drum motion-reduce:animate-none")}>
            <span aria-hidden="true" className="absolute inset-y-0 left-15 w-px bg-border group-first/plan:top-1/2 group-last/plan:bottom-1/2" />
            <button type="button" role="checkbox" aria-checked={Boolean(done)} onClick={() => onDoneChange?.(id, !done)} className="flex min-h-10 w-full items-center gap-3 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className={cn("w-10 text-right tabular-nums", id !== next && "text-muted-foreground")}>{time}</span>
              <span
                className={cn(
                  "relative flex size-4 shrink-0 items-center justify-center rounded-full bg-card ring-1 transition-[background-color,scale] duration-move ease-spring motion-reduce:transition-none",
                  done ? "bg-foreground text-background ring-foreground" : id === next ? "scale-120 ring-2 ring-foreground" : "ring-control-edge"
                )}
              >
                <CheckIcon className={cn("size-3 transition-[scale] duration-move ease-spring motion-reduce:transition-none", done ? "scale-100" : "scale-0")} />
              </span>
              <span className={cn("min-w-0 flex-1 transition-colors duration-move", done && "text-muted-foreground line-through")}>{title}</span>
            </button>
          </li>
        ))}
      </ul>
      {onRecord && (
        <div className="mt-3 flex h-11 items-center gap-3 rounded-full bg-secondary pr-1 pl-4">
          <span className="h-7 min-w-0 flex-1">{recording ? <Voice level={level} /> : <span className="flex h-full items-center text-muted-foreground">{labels.record}</span>}</span>
          <button
            type="button"
            aria-label={recording ? labels.stop : labels.record}
            onClick={recording ? onStop : onRecord}
            className="relative flex size-9 items-center justify-center rounded-full bg-foreground text-background outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-1"
          >
            {recording ? <CheckIcon className="size-4" /> : <MicIcon className="size-4" />}
          </button>
        </div>
      )}
    </div>
  )
}

// What was said so far, as bars that run to the left.
function Voice({ level }: { level?: () => number }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const said = React.useRef<number[]>([])
  const since = React.useRef(0)
  usePaint(canvas, (c, w, h, dt) => {
    since.current += dt
    if (since.current > 0.04) {
      since.current = 0
      said.current.push(Math.max(0.12, level?.() ?? 0.12))
      if (said.current.length > w / 4) said.current.shift()
    }
    c.fillStyle = readToken(c.canvas, "--foreground")
    said.current.forEach((loud, i) => c.fillRect(w - (said.current.length - i) * 4, (h - loud * h) / 2, 2, loud * h))
  })
  return <canvas ref={canvas} aria-hidden="true" className="block size-full" />
}

export { DayPlanner, dayPlannerLabels }
export type { Plan }
