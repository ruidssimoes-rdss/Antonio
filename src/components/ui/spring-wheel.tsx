"use client"

import * as React from "react"
import { cn } from "cn"

import { Spring, clamp, prefersReducedMotion, toward, useDrag, useFrame, wrap, type Picture } from "@/components/ui/use-motion"

// Spring Wheel: pictures on the rim of a large wheel, each joined to the next
// by a spring: pull one and the others catch up in turn. It always rests with
// one at the top, and its name over it. Carousel is for things to read.
// The arrow keys and a press at either side turn it.
// Reduced motion: the wheel turns as one piece.

function SpringWheel({ pictures, label = "Pictures", onChange, className, ...props }: Omit<React.ComponentProps<"div">, "children" | "onChange"> & {
  // Nine or more, so the rim is never empty.
  pictures: Picture[]
  label?: string
  onChange?: (index: number) => void
}) {
  const count = pictures.length
  const root = React.useRef<HTMLDivElement>(null)
  const wheel = React.useRef({ at: 0, lead: 0, side: 1, held: false, springs: [] as Spring[] })
  const [shown, setShown] = React.useState(0)
  useFrame(root, (dt) => {
    const it = wheel.current
    while (it.springs.length < count) it.springs.push(new Spring(it.lead, 340, 24))
    const still = prefersReducedMotion(root.current)
    it.lead = it.held ? it.at : toward(it.lead, Math.round(it.at), dt, 7)
    // From the side that is pulled, each follows the one before it.
    let before = it.lead
    for (let n = 0; n < count; n++) {
      const spring = it.springs[it.side > 0 ? n : count - 1 - n]
      spring.to = before
      before = still ? spring.jump(it.lead) : spring.step(dt)
    }
    root.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
      const away = wrap(i - it.springs[i].x + count / 2, count) - count / 2
      card.style.transform = `rotate(${away * 13}deg)`
      card.style.opacity = Math.abs(away) > 4.4 ? "0" : "1"
      card.style.zIndex = String(20 - Math.round(Math.abs(away) * 2))
    })
    const top = wrap(Math.round(it.lead), count)
    if (top !== shown) {
      setShown(top)
      onChange?.(top)
    }
  })
  const step = (by: number) => {
    wheel.current.side = -by
    wheel.current.at = Math.round(wheel.current.at) + by
  }
  const drag = useDrag({
    down: () => {
      wheel.current.held = true
    },
    move: ({ dx }) => {
      if (dx) wheel.current.side = dx < 0 ? -1 : 1
      wheel.current.at -= dx / 130
    },
    up: ({ x, w, vx }, moved) => {
      wheel.current.held = false
      if (moved) wheel.current.at = Math.round(wheel.current.at - clamp(vx / 900, -2, 2))
      else if (Math.abs(x - w / 2) > 60) step(x > w / 2 ? 1 : -1)
    },
  })
  return (
    <div
      ref={root}
      data-slot="spring-wheel"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={shown + 1}
      aria-valuetext={pictures[shown].name}
      onKeyDown={(event) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!by) return
        event.preventDefault()
        step(by)
      }}
      {...drag}
      className={cn("relative h-110 w-full cursor-grab touch-pan-y overflow-hidden rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", className)}
      {...props}
    >
      <p key={shown} aria-hidden="true" className="absolute inset-x-0 top-8 text-center text-heading font-(--weight-display) animate-in fade-in-0 duration-quick">
        {pictures[shown].name}
      </p>
      {pictures.map(({ src }, i) => (
        <div key={src} data-card style={{ transformOrigin: "50% 720px" }} className="absolute top-[24%] left-1/2 -ml-19 h-50 w-38">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" draggable={false} className="size-full rounded-xl object-cover" />
        </div>
      ))}
    </div>
  )
}

export { SpringWheel }
