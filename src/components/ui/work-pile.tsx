"use client"

import * as React from "react"
import { cn } from "cn"

import { Spring, clamp, prefersReducedMotion, toward, useDrag, useFrame } from "@/components/ui/use-motion"

// Work Pile: a few pieces of work as a pile of cards. Throw the top one either
// way, as fast as you like, and it comes back at the bottom; the next rises as
// you pull. Hold a card low and it tips the other way, as a card does.
// The arrow keys and a press throw it. Reduced motion: the pile just changes.

type WorkCard = { title: string; text: string; picture: string; colour: string }

function WorkPile({ cards, label = "Next in the pile", onChange, className, ...props }: Omit<React.ComponentProps<"div">, "children" | "onChange"> & {
  // colour is the card itself: a light one, its text is dark.
  cards: WorkCard[]
  label?: string
  onChange?: (index: number) => void
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const pile = React.useRef<{ x: Spring; y: Spring; deep: Spring; fly: number; seen: number; tip: number }[]>([])
  const order = React.useRef<number[]>([])
  const [top, setTop] = React.useState(0)
  React.useEffect(() => {
    order.current = cards.map((_, i) => i)
    pile.current = cards.map((_, i) => ({ x: new Spring(0, 190, 21), y: new Spring(0, 190, 21), deep: new Spring(i, 150, 19), fly: 0, seen: 1, tip: 1 }))
  }, [cards])

  useFrame(root, (dt) => {
    const element = root.current
    if (!element || !pile.current.length) return
    const out = Math.max(420, element.clientWidth + 60)
    const still = prefersReducedMotion(element)
    const first = pile.current[order.current[0]]
    const pull = first.fly ? 0 : clamp(Math.abs(first.x.x) / 170, 0, 1)
    element.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
      const it = pile.current[i]
      const place = order.current.indexOf(i)
      if (it.fly) {
        it.x.v += it.fly * 2600 * dt
        it.x.x += it.x.v * dt
        it.y.x += it.y.v * dt
        if (Math.abs(it.x.x) > out || still) {
          it.fly = 0
          it.x.jump(0)
          it.y.jump(0)
          it.deep.jump(3.4)
          it.seen = 0
        }
      } else {
        it.x.step(dt)
        it.y.step(dt)
        it.deep.to = place - (place ? pull * 0.85 : 0)
        if (still) it.deep.jump(place)
        it.deep.step(dt)
      }
      it.seen = still ? 1 : toward(it.seen, 1, dt, 7)
      const deep = it.fly ? 0 : it.deep.x
      card.style.zIndex = String(it.fly ? cards.length + 1 : cards.length - place)
      card.style.opacity = String(it.seen * clamp(3.6 - deep, 0, 1))
      card.style.transform = `translate3d(${it.x.x}px, ${it.y.x + deep * 15}px, 0) rotate(${it.x.x * 0.045 * it.tip}deg) scale(${1 - deep * 0.05})`
    })
  })
  const go = (side: number, vx = 0, vy = 0) => {
    const it = pile.current[order.current[0]]
    if (!it) return
    it.fly = side
    it.x.v = side * Math.max(700, Math.abs(vx))
    it.y.v = vy * 0.5
    order.current = [...order.current.slice(1), order.current[0]]
    setTop(order.current[0])
    onChange?.(order.current[0])
  }
  const drag = useDrag({
    down: ({ y, h }) => {
      const it = pile.current[order.current[0]]
      if (it) it.tip = y > h * 0.6 ? -1 : 1
    },
    move: ({ tx, ty }) => {
      const it = pile.current[order.current[0]]
      it?.x.jump(tx)
      it?.y.jump(ty * 0.35)
    },
    up: ({ tx, vx, vy }, moved) => {
      const it = pile.current[order.current[0]]
      if (!it) return
      it.x.to = it.y.to = 0
      if (!moved) go(-1)
      else if (Math.abs(vx) > 420) go(Math.sign(vx), vx, vy)
      else if (Math.abs(tx) > 90) go(Math.sign(tx), vx, vy)
    },
  })
  return (
    <div
      ref={root}
      data-slot="work-pile"
      role="button"
      tabIndex={0}
      aria-label={`${cards[top].title}, ${cards[top].text}. ${label}`}
      onKeyDown={(event) => {
        const side = { ArrowLeft: -1, ArrowRight: 1, Enter: -1, " ": -1 }[event.key]
        if (!side) return
        event.preventDefault()
        go(side)
      }}
      {...drag}
      className={cn("light relative mb-12 h-72 w-full max-w-110 cursor-grab touch-pan-y rounded-2xl text-foreground outline-none select-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      {cards.map(({ title, text, picture, colour }, i) => (
        <div key={title} data-card style={{ background: colour, zIndex: cards.length - i }} className="absolute inset-0 flex gap-4 rounded-2xl p-4 ring-1 ring-border">
          <span className="flex min-w-0 flex-1 flex-col justify-between">
            <span className="text-heading font-(--weight-display)">{title}</span>
            <span className="text-body">{text}</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={picture} alt="" draggable={false} className="h-full w-1/2 rounded-xl object-cover" />
        </div>
      ))}
    </div>
  )
}

export { WorkPile }
export type { WorkCard }
