"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, drawCover, loadPicture, prefersReducedMotion, toward, useDrag, usePaint, type Picture } from "@/components/ui/use-motion"

// Picture Ball: many pictures on a ball you can flick. It always comes to
// rest with one in front, and says its name; press one further round and it
// comes to the front. The arrow keys turn it.
// Reduced motion: it turns with the hand and stops with it.

type Point = [number, number, number]
const count = 42
// The name has the foot to itself, so no picture passes over it.
const foot = 44
// Spread evenly by the golden angle.
const points = Array.from({ length: count }, (_, i): Point => {
  const y = 1 - (i / (count - 1)) * 2
  const r = Math.sqrt(1 - y * y)
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r]
})

function PictureBall({ pictures, label = "A ball of pictures", onFrontChange, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string; onFrontChange?: (index: number) => void }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const ball = React.useRef({ turn: [1, 0, 0, 0, 1, 0, 0, 0, 1], x: 0.25, y: 0.05, held: false, want: -1, front: 0 })
  const [front, setFront] = React.useState(0)
  const spin = (across: number, down: number) => {
    const m = ball.current.turn
    const [cy, sy, cx, sx] = [Math.cos(across), Math.sin(across), Math.cos(down), Math.sin(down)]
    const r = [cy, 0, sy, sx * sy, cx, -sx * cy, -cx * sy, sx, cx * cy]
    ball.current.turn = [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => r[i * 3] * m[j] + r[i * 3 + 1] * m[3 + j] + r[i * 3 + 2] * m[6 + j]))
  }
  const place = ([x, y, z]: Point): Point => {
    const m = ball.current.turn
    return [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z]
  }
  const near = (z: number) => 2.4 / (2.4 - z)
  const drag = useDrag({
    down: () => Object.assign(ball.current, { held: true, x: 0, y: 0, want: -1 }),
    move: ({ dx, dy }) => spin(dx * 0.006, dy * 0.006),
    up: ({ x, y, vx, vy, w, h }, moved) => {
      const it = ball.current
      it.held = false
      if (moved) {
        Object.assign(it, { x: clamp(vx * 0.006, -9, 9), y: clamp(vy * 0.006, -9, 9) })
        return
      }
      const size = Math.min(w, h - foot) * 0.42
      let high = 0
      points.forEach((point, i) => {
        const at = place(point)
        const k = near(at[2])
        if (at[2] > high && Math.hypot(w / 2 + at[0] * size * k - x, (h - foot) / 2 + at[1] * size * k - y) < 36 * k) {
          it.want = i
          high = at[2]
        }
      })
    },
  })
  usePaint(canvas, (c, w, h, dt) => {
    const it = ball.current
    const size = Math.min(w, h) * 0.42
    if (!it.held) {
      if (prefersReducedMotion(c.canvas)) it.x = it.y = 0
      spin(it.x * dt, it.y * dt)
      it.x = toward(it.x, 0, dt, 2.1)
      it.y = toward(it.y, 0, dt, 2.1)
      const places = points.map(place)
      const best = it.want >= 0 ? it.want : places.reduce((at, point, i) => (point[2] > places[at][2] ? i : at), 0)
      if (it.want >= 0 || Math.hypot(it.x, it.y) < 0.5) spin(-Math.asin(clamp(places[best][0], -1, 1)) * dt * 5, -Math.asin(clamp(places[best][1], -1, 1)) * dt * 5)
      if (best !== it.front && places[best][2] > 0.985) {
        it.front = best
        setFront(best)
        onFrontChange?.(best % pictures.length)
      }
    }
    points
      .map((point, i) => ({ i, at: place(point) }))
      .sort((a, b) => a.at[2] - b.at[2])
      .forEach(({ i, at: [x, y, z] }) => {
        const k = near(z)
        const side = 44 * k * (1 + (Math.max(0, z - 0.93) / 0.07) * 0.5)
        c.save()
        c.translate(w / 2 + x * size * k, h / 2 + y * size * k)
        c.transform(Math.sqrt(1 - Math.min(0.94, x * x)), 0, 0, Math.sqrt(1 - Math.min(0.94, y * y)), 0, 0)
        c.beginPath()
        c.roundRect(-side / 2, -side / 2, side, side, 7 * k)
        c.globalAlpha = 0.16 + 0.84 * clamp((z + 1) / 1.6, 0, 1) ** 1.6
        c.clip()
        drawCover(c, loadPicture(pictures[i % pictures.length].src), -side / 2, -side / 2, side, side)
        c.restore()
      })
  })
  return (
    <div
      data-slot="picture-ball"
      role="application"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        const by = { ArrowRight: [-2.4, 0], ArrowLeft: [2.4, 0], ArrowDown: [0, -2.4], ArrowUp: [0, 2.4] }[event.key]
        if (!by) return
        event.preventDefault()
        if (prefersReducedMotion(event.currentTarget)) spin(by[0] / 5, by[1] / 5)
        else Object.assign(ball.current, { x: by[0], y: by[1], want: -1 })
      }}
      {...drag}
      className={cn("relative h-120 w-full cursor-grab touch-none rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" style={{ height: `calc(100% - ${foot}px)` }} className="block w-full" />
      <p key={front} aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm animate-in fade-in-0 duration-quick">
        {pictures[front % pictures.length].name}
      </p>
    </div>
  )
}

export { PictureBall }
