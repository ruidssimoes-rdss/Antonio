"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Feature Shows: what a product does, each thing shown doing it in a small
// box over its name. Three scenes come with it: Show Queue answers a list one
// by one, Show Level rides a line with its number, and Show Fill finds the
// fullest column. They take turns on one clock, and rest off screen.
// Decoration: the name under each says it for a screen reader.
// Reduced motion: every scene stands at its first step.

function useTurn(every = 1500) {
  const still = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const [turn, setTurn] = React.useState(0)
  React.useEffect(() => {
    if (still || !ref.current) return
    let timer = 0
    const watch = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (entry?.isIntersecting) timer = window.setInterval(() => setTurn((now) => now + 1), every)
    })
    watch.observe(ref.current)
    return () => {
      watch.disconnect()
      window.clearInterval(timer)
    }
  }, [still, every])
  return [ref, still ? 0 : turn] as const
}

function FeatureShows({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="feature-shows" className={cn("grid w-full gap-8 sm:grid-cols-3 sm:gap-5", className)} {...props} />
}
function FeatureShow({ title, className, children, ...props }: React.ComponentProps<"li"> & { title: string }) {
  return (
    <li data-slot="feature-show" className={cn("min-w-0", className)} {...props}>
      <div aria-hidden="true" inert className="relative h-40 overflow-hidden rounded-xl bg-card ring-1 ring-(--raised-edge)">
        {children}
      </div>
      <p className="mt-3 text-body">{title}</p>
    </li>
  )
}

const glide = "transition-all duration-theme ease-drum"

// Rows that move up one at a time, each ticked as it reaches the top.
function ShowQueue({ people }: { people: { name: string; media: React.ReactNode }[] }) {
  const [ref, turn] = useTurn()
  const count = people.length
  return (
    <div ref={ref} className="absolute inset-0">
      {people.map(({ name, media }, i) => {
        const place = (((i - turn) % count) + count) % count
        return (
          <div key={name} style={{ top: 16 + place * 50 }} className={cn("absolute inset-x-4 flex h-11 items-center gap-2 rounded-lg bg-secondary px-3 text-sm", glide, place > 2 && "opacity-0")}>
            {media}
            {name}
            {place === 0 && <CheckIcon className="ml-auto size-4 animate-in zoom-in-50 duration-move ease-spring" />}
          </div>
        )
      })}
    </div>
  )
}

// A mark on a wave, from low to high, with what it reads.
function ShowLevel({ levels, unit }: { levels: number[]; unit: string }) {
  const [ref, turn] = useTurn()
  const at = turn % levels.length
  const [low, high] = [Math.min(...levels), Math.max(...levels)]
  const x = (i: number) => 24 + (i / (levels.length - 1)) * 192
  const y = (value: number) => 128 - ((value - low) / (high - low || 1)) * 52
  const path = levels.map((value, i) => (i ? `C${x(i) - 24} ${y(levels[i - 1])} ${x(i) - 24} ${y(value)} ${x(i)} ${y(value)}` : `M${x(0)} ${y(value)}`)).join("")
  return (
    <div ref={ref} className="absolute inset-0">
      <svg viewBox="0 0 240 160" preserveAspectRatio="none" fill="none" className="size-full">
        <path d={path} strokeWidth="1.4" vectorEffect="non-scaling-stroke" className="stroke-control-edge" />
      </svg>
      <span style={{ left: `${(x(at) / 240) * 100}%`, top: `${(y(levels[at]) / 160) * 100}%` }} className={cn("absolute size-3 -translate-1/2 rounded-full bg-foreground", glide)} />
      <span className="absolute top-4 left-4 flex items-baseline gap-1 text-heading font-(--weight-display)">
        <RollingCounter value={levels[at]} format={{ minimumFractionDigits: 1 }} />
        {unit}
      </span>
    </div>
  )
}

// Columns, the fullest of them dark. Values are 0 to 100.
function ShowFill({ weeks }: { weeks: number[][] }) {
  const [ref, turn] = useTurn()
  const week = weeks[turn % weeks.length]
  return (
    <div ref={ref} className="absolute inset-0 flex items-end justify-center gap-2 p-4">
      {week.map((value, i) => (
        <span key={i} style={{ height: `${value}%` }} className={cn("w-7 rounded-md", glide, value === Math.max(...week) ? "bg-foreground" : "bg-secondary")} />
      ))}
    </div>
  )
}

export { FeatureShow, FeatureShows, ShowFill, ShowLevel, ShowQueue }
