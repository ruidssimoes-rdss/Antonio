"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Hold to Confirm: a Button that acts only after it has been held, 1.2s by
// default. While held a fill sweeps across it at an even pace; let go early
// and it drains back, 300 on the even curve. Both are driven from the held
// state, so letting go always stops it. Keyboard: hold Space or Enter.
// Screen readers hear the full instruction ("Hold to delete booking") and
// the done text once it has happened. Reduced motion: no sweep across the
// button; a thin bar along its foot fills at the same pace and empties at
// once. The button keeps one width from rest through hold to done.
function HoldToConfirm({
  children,
  doneLabel,
  "aria-label": ariaLabel,
  tone = "default",
  duration = 1200,
  onConfirm,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "onClick" | "variant"> & {
  doneLabel: React.ReactNode
  "aria-label": string
  tone?: "default" | "danger"
  duration?: number
  onConfirm?: () => void
}) {
  const reduced = useReducedMotion()
  const [held, setHeld] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function start() {
    if (disabled || done || held) return
    setHeld(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setHeld(false)
      setDone(true)
      onConfirm?.()
    }, duration)
  }

  function stop() {
    window.clearTimeout(timer.current)
    setHeld(false)
  }

  const danger = tone === "danger"
  const fill = danger ? "bg-destructive/20 dark:bg-destructive/30" : "bg-selected"
  // In: linear over the hold. Out: the drain, or at once with reduced motion.
  const timing = held
    ? { transitionDuration: `${duration}ms`, transitionTimingFunction: "linear" }
    : reduced
      ? { transitionDuration: "0ms" }
      : { transitionDuration: "var(--duration-move)", transitionTimingFunction: "var(--ease-even)" }
  const on = held || done

  return (
    <Button
      data-slot="hold-to-confirm"
      data-tone={tone}
      data-held={held ? "" : undefined}
      data-done={done ? "" : undefined}
      variant={danger ? "destructive" : "outline"}
      aria-label={done ? undefined : ariaLabel}
      aria-disabled={done || undefined}
      disabled={disabled}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        start()
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        if (!event.repeat) start()
      }}
      onKeyUp={(event) => {
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        stop()
      }}
      onBlur={stop}
      onContextMenu={(event) => event.preventDefault()}
      className={cn("relative touch-none overflow-hidden active:not-aria-[haspopup]:translate-y-0", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        style={{ ...timing, transform: `scaleX(${on ? 1 : 0})` }}
        className={cn(
          "pointer-events-none absolute origin-left transition-transform",
          reduced ? "inset-x-0 bottom-0 h-0.5" : "inset-0",
          reduced ? (danger ? "bg-destructive" : "bg-primary") : fill,
          done && reduced && "opacity-0"
        )}
      />
      {/* Both labels share one cell, so the button keeps the wider one's
          width from rest through done; the shown one sits centred. */}
      <span className="relative grid">
        <span className={cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", done && "invisible")}>
          {children}
        </span>
        <span className={cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", !done && "invisible")}>
          {doneLabel}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {done ? doneLabel : ""}
      </span>
    </Button>
  )
}

export { HoldToConfirm }
