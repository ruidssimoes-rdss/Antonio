"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, drawCover, loadPicture, prefersReducedMotion, usePaint, type Picture } from "@/components/ui/use-motion"

// Falling Pictures: a title that pictures fall out of. They drop from the
// pointer or the finger as it moves, bounce once on the floor and are gone.
// The title stays readable and can be selected, because the pictures never
// take a press. Once on a site.
// Reduced motion: nothing falls, and the title is all there is.

const side = 92
const apart = 64
const most = 22

type Falling = { x: number; y: number; vx: number; vy: number; turn: number; spin: number; src: string; hit: boolean; age: number }

function FallingPictures({ pictures, className, children, ...props }: React.ComponentProps<"div"> & { pictures: Picture[] }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const falling = React.useRef<Falling[]>([])
  const last = React.useRef({ x: 0, y: 0, count: 0 })
  const drop = (event: React.PointerEvent, always = false) => {
    if (prefersReducedMotion(canvas.current)) return
    const box = event.currentTarget.getBoundingClientRect()
    const [x, y] = [event.clientX - box.left, event.clientY - box.top]
    const [dx, dy] = [x - last.current.x, y - last.current.y]
    const far = Math.hypot(dx, dy)
    if (far < apart && !always) return
    // A jump is a finger put down somewhere else, not a throw.
    const thrown = far < 400
    if (thrown || always)
      falling.current.push({
        x,
        y,
        vx: thrown ? clamp(dx * 2.4, -260, 260) : 0,
        vy: (thrown ? clamp(dy * 2, -260, 120) : 0) - 160,
        turn: 0,
        spin: thrown ? clamp(dx * 0.012, -1.6, 1.6) : 0.4,
        src: pictures[(last.current.count * 5) % pictures.length].src,
        hit: false,
        age: 0,
      })
    if (falling.current.length > most) falling.current.shift()
    last.current = { x, y, count: last.current.count + 1 }
  }
  usePaint(canvas, (c, _, h, dt) => {
    for (const it of falling.current) {
      it.age += dt
      it.vy += 1500 * dt
      it.x += it.vx * dt
      it.y += it.vy * dt
      it.turn += it.spin * dt
      if (!it.hit && it.y > h - side / 2) {
        it.y = h - side / 2
        it.vy *= -0.46
        it.spin *= -1.4
        it.hit = true
      }
      const size = 0.4 + 0.6 * Math.min(1, it.age / 0.16)
      c.save()
      c.translate(it.x, it.y)
      c.rotate(it.turn)
      c.scale(size, size)
      c.beginPath()
      c.roundRect(-side / 2, -side / 2, side, side, 8)
      c.clip()
      drawCover(c, loadPicture(it.src), -side / 2, -side / 2, side, side)
      c.restore()
    }
    falling.current = falling.current.filter(({ y }) => y < h + side)
  })
  return (
    <div data-slot="falling-pictures" onPointerMove={drop} onPointerDown={(event) => drop(event, true)} className={cn("relative flex h-96 w-full touch-pan-y items-center justify-center overflow-hidden text-center", className)} {...props}>
      {children}
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
    </div>
  )
}

export { FallingPictures }
