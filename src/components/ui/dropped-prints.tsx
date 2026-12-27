"use client"

import * as React from "react"
import { cn } from "cn"

import { prefersReducedMotion, useDrag, type Picture } from "@/components/ui/use-motion"

// Dropped Prints: a few photo prints on a desk, a little crooked. Let the top
// one drop and it goes to the back of the pile. Pull it off, press it or
// press Enter. For a handful of pictures from one day.
// Reduced motion: the pile changes at once.

const turns = [1.5, -5, 6, -3, 4, -6]

function DroppedPrints({ pictures, label = "Next print", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string }) {
  const [order, setOrder] = React.useState(() => pictures.map((_, i) => i))
  const [falling, setFalling] = React.useState<number | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const drop = () => {
    if (falling !== null) return
    const next = () => {
      setOrder(([first, ...others]) => [...others, first])
      setFalling(null)
    }
    if (prefersReducedMotion(root.current)) return next()
    setFalling(order[0])
    timer.current = window.setTimeout(next, 420)
  }
  const pull = (x: number, y: number) => {
    root.current?.style.setProperty("--pull-x", `${x}px`)
    root.current?.style.setProperty("--pull-y", `${y}px`)
  }
  const drag = useDrag({
    move: ({ tx, ty }) => pull(tx * 0.5, Math.max(0, ty)),
    up: ({ tx, ty, vy }, moved) => {
      if (!moved || Math.hypot(tx, ty) > 60 || vy > 400) drop()
      pull(0, 0)
    },
  })
  return (
    <div
      ref={root}
      data-slot="dropped-prints"
      role="button"
      tabIndex={0}
      aria-label={`${pictures[order[0]].name}. ${label}`}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        event.preventDefault()
        drop()
      }}
      {...drag}
      className={cn("light relative h-76 w-60 cursor-grab touch-none rounded-sm text-foreground outline-none select-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      {pictures.map(({ src, name }, i) => {
        const place = order.indexOf(i)
        const turn = turns[i % turns.length]
        const falls = falling === i
        return (
          <div
            key={src}
            style={{
              zIndex: pictures.length - place,
              transform: falls
                ? `translate(30px, 460px) rotate(${turn + 26}deg)`
                : place === 0
                  ? `translate(var(--pull-x, 0px), var(--pull-y, 0px)) rotate(${turn * 0.4}deg)`
                  : `translateY(${Math.min(place, 3) * -4}px) rotate(${place > 3 ? 0 : turn}deg) scale(${1 - Math.min(place, 4) * 0.02})`,
            }}
            className={cn(
              "absolute inset-0 flex flex-col gap-3 bg-background p-3 shadow-paper transition-[transform,opacity] duration-theme motion-reduce:transition-none",
              falls ? "ease-[cubic-bezier(.5,0,.9,.6)]" : "ease-spring",
              place === pictures.length - 1 && place > 0 && !falls && "opacity-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" draggable={false} className="min-h-0 w-full flex-1 object-cover" />
            <span className="text-body">{name}</span>
          </div>
        )
      })}
    </div>
  )
}

export { DroppedPrints }
