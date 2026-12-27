"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowRightIcon } from "@/components/icons"
import { Spring, clamp, prefersReducedMotion, useDrag, useFrame } from "@/components/ui/use-motion"

// Slide to Confirm: Hold to Confirm for a phone, for the thing that cannot be
// taken back: a call, a payment, a door. The knob is dragged the whole way;
// let go early and it slides home and nothing has happened. Keyboard and
// switch control: hold Enter or Space for a second, as Hold to Confirm.
// Once done it says so and stays done; give it a new key to use it again.

const knob = 56
const pad = 4

function SlideToConfirm({
  children,
  doneLabel,
  onConfirm,
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // What it does, in a few words: "Slide to call the beach".
  children: React.ReactNode
  doneLabel: React.ReactNode
  onConfirm?: () => void
  disabled?: boolean
}) {
  const [done, setDone] = React.useState(false)
  const spring = React.useRef(new Spring(0, 320, 30))
  const track = React.useRef<HTMLDivElement>(null)
  const handle = React.useRef<HTMLSpanElement>(null)
  const words = React.useRef<HTMLSpanElement>(null)
  const held = React.useRef(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const room = () => (track.current?.clientWidth ?? 300) - knob - pad * 2

  useFrame(track, (dt) => {
    const max = room()
    if (done) spring.current.to = max
    if (!held.current) {
      if (prefersReducedMotion(track.current)) spring.current.jump(spring.current.to)
      spring.current.step(dt)
    }
    const x = clamp(spring.current.x, 0, max)
    if (handle.current) handle.current.style.width = `${knob + x}px`
    if (words.current) {
      words.current.style.opacity = String(clamp(1 - (x / max) * 1.6, 0, 1))
      words.current.style.transform = `translateX(${x * 0.25}px)`
    }
  })

  function finish() {
    held.current = false
    setDone(true)
    onConfirm?.()
  }
  const drag = useDrag({
    down: ({ x }) => {
      held.current = !done && !disabled && x < knob + 24
    },
    move: ({ tx }) => {
      if (held.current) spring.current.x = clamp(tx, 0, room())
    },
    up: ({ tx }) => {
      if (!held.current) return
      held.current = false
      spring.current.v = 0
      if (tx > room() * 0.85) finish()
      else spring.current.to = 0
    },
  })
  const stop = () => {
    window.clearTimeout(timer.current)
    if (!done) spring.current.to = 0
  }
  return (
    <div
      ref={track}
      data-slot="slide-to-confirm"
      data-done={done || undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || done || undefined}
      onKeyDown={(event) => {
        if ((event.key !== "Enter" && event.key !== " ") || disabled || done) return
        event.preventDefault()
        if (event.repeat) return
        spring.current.to = room()
        timer.current = window.setTimeout(finish, 1000)
      }}
      onKeyUp={stop}
      onBlur={stop}
      {...drag}
      className={cn("relative h-16 w-full touch-pan-y overflow-hidden rounded-full bg-secondary text-body outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50", disabled ? "opacity-50" : "cursor-grab active:cursor-grabbing", className)}
      {...props}
    >
      <span ref={words} aria-hidden={done} className={cn("absolute inset-0 flex items-center justify-center pr-4 pl-16 text-center", done && "invisible")}>
        {children}
      </span>
      <span ref={handle} className="absolute inset-y-1 left-1 flex w-14 items-center justify-end overflow-hidden rounded-full bg-foreground text-background">
        {done ? (
          <span className="absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap animate-in fade-in-0 duration-move motion-reduce:animate-none [&_svg]:size-4">{doneLabel}</span>
        ) : (
          <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center">
            <ArrowRightIcon className="size-5" />
          </span>
        )}
      </span>
      <span role="status" className="sr-only">
        {done ? doneLabel : ""}
      </span>
    </div>
  )
}

export { SlideToConfirm }
