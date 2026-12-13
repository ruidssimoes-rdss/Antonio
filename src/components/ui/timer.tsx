"use client"

import * as React from "react"
import { cn } from "cn"

import { ClockIcon } from "@/components/icons"

// Timer: the time left on a test, a muted pill 36 tall for a sticky row or
// a Toolbar. A clock and
// the minutes and seconds in tabular figures. Running, it counts down by
// itself from duration (or shows remaining when the app keeps the time);
// paused, it holds in grey with the word Paused; in the last warnAt seconds
// it turns the warning ink; at zero it says Time's up in the destructive ink
// and calls onTimeUp once. The clock is role timer and stays quiet; a
// polite line tells screen readers when the warning starts and when time
// is up.

const timerLabels = { paused: "Paused", up: "Time's up", warn: "{time} left" }

const clock = (seconds: number) => {
  const s = Math.max(0, Math.ceil(seconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`
}

function Timer({
  duration,
  remaining: remainingProp,
  running = true,
  warnAt = 300,
  onTimeUp,
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  // Seconds to count down from, when the Timer keeps the time.
  duration?: number
  // Seconds left, when the app keeps the time.
  remaining?: number
  running?: boolean
  // Seconds left when the warning starts.
  warnAt?: number
  onTimeUp?: () => void
  labels?: Partial<typeof timerLabels>
}) {
  const labels = { ...timerLabels, ...labelsProp }
  const [left, setLeft] = React.useState(duration ?? 0)
  const remaining = remainingProp ?? left
  const counting = remainingProp === undefined && running && remaining > 0

  React.useEffect(() => {
    if (!counting) return
    const end = Date.now() + left * 1000
    const tick = window.setInterval(() => setLeft(Math.max(0, (end - Date.now()) / 1000)), 250)
    return () => window.clearInterval(tick)
    // Restart only when it starts or stops counting, not on every tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counting])

  const up = remaining <= 0
  const warn = !up && remaining <= warnAt
  const fired = React.useRef(false)
  React.useEffect(() => {
    if (up && !fired.current) {
      fired.current = true
      onTimeUp?.()
    }
    if (!up) fired.current = false
  }, [up, onTimeUp])

  const state = up ? "up" : !running ? "paused" : warn ? "warn" : "running"
  return (
    <span
      data-slot="timer"
      data-state={state}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-lg bg-muted px-2.5 text-sm whitespace-nowrap tabular-nums",
        state === "up" ? "text-destructive-ink" : state === "warn" ? "text-warning-ink" : state === "paused" ? "text-muted-foreground" : "text-foreground",
        className
      )}
      {...props}
    >
      <ClockIcon className="size-4 shrink-0" />
      <span role="timer" aria-live="off">{clock(remaining)}</span>
      {state === "paused" && <span>{labels.paused}</span>}
      {state === "up" && <span className="font-medium">{labels.up}</span>}
      <span className="sr-only" aria-live="polite">
        {up ? labels.up : warn ? labels.warn.replace("{time}", clock(warnAt)) : ""}
      </span>
    </span>
  )
}

export { Timer, timerLabels }
