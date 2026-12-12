"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronRightIcon } from "@/components/icons"
import { rubber, Spring } from "@/components/ui/slider"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

const keyStep = 25

// Slide to Confirm: a 28px track with a thumb to drag to the end, for an
// action that should not happen by a slip. Let go short of the end and the
// thumb springs back; reach the end and it confirms: the track fills and the
// label turns to the done text. The grab offset from pointerdown is kept, so
// the thumb never jumps under the finger. Keyboard: Enter or Space takes
// hold, Arrow Right moves it a quarter at a time (Arrow Left back), reaching
// the end confirms; Escape or leaving lets it spring back. Reduced motion:
// no spring, it goes straight back. The label fades out behind the thumb (a
// mask that follows it), so the thumb never sits on its letters. Disabled,
// the thumb drops its lift and, in Night, its light fill, so it reads less
// active than an enabled one.
function SlideToConfirm({
  label,
  doneLabel,
  tone = "default",
  onConfirm,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onChange"> & {
  label: string
  doneLabel: string
  tone?: "default" | "danger"
  onConfirm?: () => void
  disabled?: boolean
}) {
  const track = React.useRef<HTMLDivElement>(null)
  const thumb = React.useRef<HTMLDivElement>(null)
  // Progress from 0 to 1 on the Slider's rubber spring, read and written
  // outside React while it moves.
  const live = React.useRef({ spring: new Spring(0, rubber.stiffness, rubber.damping, 0.001), frame: 0, last: 0 })
  const [progress, setProgress] = React.useState(0)
  const [grabbed, setGrabbed] = React.useState(false)
  const [done, setDone] = React.useState(false)
  const drag = React.useRef<{ offset: number; id: number } | null>(null)

  const span = () => {
    const t = track.current
    const h = thumb.current
    return t && h ? Math.max(1, t.clientWidth - h.offsetWidth - 4) : 1
  }

  const paint = React.useCallback((value: number) => {
    live.current.spring.value = value
    setProgress(value)
  }, [])

  const confirm = React.useCallback(() => {
    cancelAnimationFrame(live.current.frame)
    live.current.spring.velocity = 0
    paint(1)
    setGrabbed(false)
    setDone(true)
    onConfirm?.()
  }, [onConfirm, paint])

  // Runs the spring toward its target.
  const settle = React.useCallback(() => {
    const state = live.current
    const { spring } = state
    cancelAnimationFrame(state.frame)
    if (prefersReducedMotion(track.current)) {
      spring.velocity = 0
      paint(spring.target)
      return
    }
    state.last = performance.now()
    const tick = (now: number) => {
      spring.step(Math.min(0.05, (now - state.last) / 1000))
      state.last = now
      // The track's start is a wall: the overshoot stops there.
      if (spring.value < 0) {
        spring.value = 0
        spring.velocity = 0
      }
      const still = spring.settled
      paint(still ? spring.target : Math.min(1, spring.value))
      if (!still) state.frame = requestAnimationFrame(tick)
    }
    state.frame = requestAnimationFrame(tick)
  }, [paint])

  React.useEffect(() => () => cancelAnimationFrame(live.current.frame), [])

  function release() {
    live.current.spring.target = 0
    settle()
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled || done || event.button !== 0) return
    cancelAnimationFrame(live.current.frame)
    const left = thumb.current?.getBoundingClientRect().left ?? event.clientX
    drag.current = { offset: event.clientX - left, id: event.pointerId }
    // A played pointer (the stage's Replay) has nothing to capture.
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {}
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const hold = drag.current
    const t = track.current
    if (!hold || hold.id !== event.pointerId || !t) return
    const start = t.getBoundingClientRect().left + 2
    const value = Math.max(0, Math.min(1, (event.clientX - hold.offset - start) / span()))
    live.current.spring.velocity = 0
    paint(value)
    if (value >= 1) {
      drag.current = null
      confirm()
    }
  }

  function onPointerUp() {
    if (!drag.current) return
    drag.current = null
    release()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled || done) return
    if (!grabbed) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault()
        setGrabbed(true)
      }
      return
    }
    if (event.key === "Escape") {
      event.preventDefault()
      setGrabbed(false)
      release()
      return
    }
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = Math.max(0, Math.min(100, Math.round(live.current.spring.target * 100) + step * keyStep))
    if (next >= 100) {
      confirm()
      return
    }
    live.current.spring.target = next / 100
    settle()
  }

  const danger = tone === "danger"
  const percent = Math.round(progress * 100)
  // Clear up to the thumb's far edge, then the label over 16px.
  const thumbEnd = `calc(${progress} * (100% - 36px) + 34px)`
  const labelMask = `linear-gradient(to right, transparent ${thumbEnd}, black calc(${progress} * (100% - 36px) + 50px))`

  return (
    <div
      ref={track}
      data-slot="slide-to-confirm"
      data-tone={tone}
      data-done={done ? "" : undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        "relative h-7 w-72 overflow-hidden rounded-md bg-muted select-none aria-disabled:opacity-50 data-done:has-[[role=slider]:focus-visible]:outline-(length:--size-focus) data-done:has-[[role=slider]:focus-visible]:outline-offset-1 data-done:has-[[role=slider]:focus-visible]:outline-ring data-done:has-[[role=slider]:focus-visible]:outline-solid",
        className
      )}
      {...props}
    >
      {/* The fill runs to the thumb's far edge, and over the whole track once done. */}
      <span
        aria-hidden="true"
        style={{ width: done ? "100%" : `calc(${progress} * (100% - 36px) + 36px)` }}
        className={cn(
          "absolute inset-y-0 left-0 rounded-md",
          done && "transition-[width,background-color] duration-quick ease-even",
          done ? (danger ? "bg-destructive" : "bg-primary") : "bg-selected"
        )}
      />
      <span
        aria-hidden="true"
        style={done ? undefined : { maskImage: labelMask, WebkitMaskImage: labelMask }}
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center gap-1.5 pl-7 text-sm",
          done ? "pl-0 text-primary-foreground" : "text-muted-foreground"
        )}
      >
        {done && <CheckIcon className="size-4" />}
        {done ? doneLabel : label}
      </span>
      <div
        ref={thumb}
        role="slider"
        // Done, it keeps its place in the Tab order (focus never drops to
        // the page) and says it can no longer move; the track draws the ring.
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={done ? doneLabel : grabbed ? `${percent} percent, Arrow Right to slide` : "Press Enter to take hold"}
        aria-disabled={disabled || done || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onBlur={() => {
          if (grabbed && !done) {
            setGrabbed(false)
            release()
          }
        }}
        style={{ left: `calc(2px + ${done ? 1 : progress} * (100% - 36px))` }}
        className={cn(
          "absolute top-0.5 z-10 flex h-6 w-8 cursor-grab touch-none items-center justify-center rounded-thumb bg-background shadow-thumb outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid active:cursor-grabbing dark:bg-foreground aria-disabled:cursor-default aria-disabled:shadow-none dark:aria-disabled:bg-background",
          done && "cursor-default opacity-0 transition-opacity duration-quick ease-even",
          grabbed && "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"
        )}
      >
        <ChevronRightIcon
          className={cn(
            "size-4",
            danger ? "text-destructive" : "text-muted-foreground dark:text-background",
            disabled && "dark:text-muted-foreground"
          )}
        />
      </div>
    </div>
  )
}

export { SlideToConfirm }
