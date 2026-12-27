"use client"

import * as React from "react"
import { cn } from "cn"

import { StarIcon } from "@/components/icons"
import { Spring, clamp, prefersReducedMotion, useDrag, useFrame } from "@/components/ui/use-motion"

// Rating Bar: the Rating for a phone. One bar to slide a finger across; the
// ink follows the finger, deepens as it goes, and a word says what each step
// means, so nobody has to guess what three stars are. Let go and it settles
// on a whole step. A slider: the arrow keys move it one step.

const words = ["Slide to rate", "Not for me", "It was all right", "Good", "Really good", "Loved it"]

function RatingBar({
  value,
  defaultValue = 0,
  onValueChange,
  labels = words,
  disabled = false,
  className,
  "aria-label": ariaLabel = "Rating",
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  // The words: the first asks, then one for each step.
  labels?: string[]
  disabled?: boolean
}) {
  const steps = labels.length - 1
  const [inner, setInner] = React.useState(defaultValue)
  const [held, setHeld] = React.useState<number | null>(null)
  const settled = value ?? inner
  const shown = held === null ? settled : Math.ceil(held)
  const fill = React.useRef<HTMLSpanElement>(null)
  const spring = React.useRef(new Spring(settled, 260, 26))
  const set = (next: number) => {
    setInner(next)
    onValueChange?.(next)
  }
  useFrame(fill, (dt) => {
    spring.current.to = held ?? settled
    if (prefersReducedMotion(fill.current)) spring.current.jump(spring.current.to)
    if (fill.current) fill.current.style.width = `${(clamp(spring.current.step(dt), 0, steps) / steps) * 100}%`
  })
  const at = ({ x, w }: { x: number; w: number }) => clamp((x / w) * steps, 0.4, steps)
  const drag = useDrag({
    down: (it) => setHeld(at(it)),
    move: (it) => setHeld(at(it)),
    up: (it) => {
      setHeld(null)
      set(Math.ceil(at(it)))
    },
  })
  return (
    <div data-slot="rating-bar" className={cn("flex w-full flex-col items-center gap-4", disabled && "opacity-50", className)} {...props}>
      <p key={shown} aria-hidden="true" className="text-heading font-(--weight-display) animate-in fade-in-0 duration-quick motion-reduce:animate-none">
        {labels[shown]}
      </p>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        aria-valuemin={0}
        aria-valuemax={steps}
        aria-valuenow={shown}
        aria-valuetext={labels[shown]}
        onKeyDown={(event) => {
          const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
          if (!by || disabled) return
          event.preventDefault()
          set(clamp(settled + by, 0, steps))
        }}
        {...(disabled ? {} : drag)}
        className={cn("relative h-13 w-full touch-pan-y overflow-hidden rounded-2xl bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring/50", !disabled && "cursor-pointer")}
      >
        <span ref={fill} aria-hidden="true" style={{ width: `${(settled / steps) * 100}%`, opacity: 0.6 + (shown / steps) * 0.4 }} className="absolute inset-y-0 left-0 rounded-2xl bg-foreground transition-opacity duration-move" />
        <span aria-hidden="true" className="absolute inset-0 flex">
          {labels.slice(1).map((label, i) => (
            <span key={label} className={cn("flex flex-1 items-center justify-center transition-[scale,color] duration-move ease-spring motion-reduce:transition-none", i < shown ? "scale-120 text-background" : "text-quiet-foreground")}>
              <StarIcon className="size-5" fill={i < shown ? "currentColor" : "none"} />
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

export { RatingBar }
