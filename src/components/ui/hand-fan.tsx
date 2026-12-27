"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, useSize, type Picture } from "@/components/ui/use-motion"

// Hand Fan: a few pictures held like a hand of cards. A mouse over it, or a
// first press, opens it; pressing one lifts it out and says its name. For
// three to seven pictures of one thing.
// Reduced motion: the cards change places at once.

function HandFan({
  pictures,
  onPick,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  pictures: Picture[]
  // Told which one is lifted, or null.
  onPick?: (index: number | null) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [up, setUp] = React.useState<number | null>(null)
  const [ref, { width }] = useSize<HTMLDivElement>()
  const step = clamp(width / 70, 4.4, 8)
  const pick = (index: number | null) => {
    setUp(index)
    onPick?.(index)
  }
  return (
    <div
      ref={ref}
      data-slot="hand-fan"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        setOpen(false)
        pick(null)
      }}
      className={cn("relative h-64 w-full max-w-120", className)}
      {...props}
    >
      {pictures.map(({ src, name }, i) => {
        const side = i - (pictures.length - 1) / 2
        const on = up === i
        return (
          <button
            key={src}
            type="button"
            aria-label={name}
            aria-pressed={on}
            onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(true)}
            onClick={() => {
              if (!open) setOpen(true)
              else pick(on ? null : i)
            }}
            style={{
              zIndex: on ? 9 : 5 - Math.round(Math.abs(side)),
              transform: `rotate(${side * (open ? step : 0.8)}deg) translateY(${on ? -26 : 0}px)`,
              transformOrigin: "50% 380%",
              transitionDelay: open ? `${Math.abs(side) * 45}ms` : "0ms",
            }}
            className="group/card absolute top-6 left-1/2 -ml-18 h-48 w-36 outline-none transition-transform duration-theme ease-spring motion-reduce:transition-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" draggable={false} className="size-full rounded-xl object-cover ring-3 ring-background group-focus-visible/card:ring-ring" />
            <span aria-hidden="true" className={cn("absolute inset-x-0 -top-7 text-center text-sm transition-opacity duration-quick", !on && "opacity-0")}>
              {name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { HandFan }
