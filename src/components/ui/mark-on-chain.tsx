"use client"

import * as React from "react"
import { cn } from "cn"

import { Spring, clamp, prefersReducedMotion, useDrag, usePaint } from "@/components/ui/use-motion"

// Mark On Chain: a mark cast in gold on a fine chain. It drops in, swings when
// it is pulled and turns when it is pressed. Give it the path of any mark that
// is one shape. Once, where a brand has a moment: a thank you, an about page.
// Reduced motion: it hangs still and only moves by hand.

const links = 16
const gold = ["#fff3cf", "#dcb35a", "#fff0c2", "#a87b2c"]

function MarkOnChain({
  path,
  size = 192,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // The mark, as the d of an SVG path centred on 0 0.
  path: string
  // The side of the box the path was drawn in.
  size?: number
  label: string
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const chain = React.useRef<{ x: number; y: number; ox: number; oy: number }[]>([])
  const held = React.useRef<{ x: number; y: number } | null>(null)
  const width = React.useRef(0)
  const spin = React.useRef(new Spring(0, 14, 1.2))
  const shape = React.useRef<{ path: string; drawn: Path2D } | null>(null)
  const drag = useDrag({
    down: ({ x, y }) => {
      const end = chain.current[links - 1]
      if (end && Math.hypot(end.x - x, end.y + 40 - y) < 90) held.current = { x, y: y - 40 }
    },
    move: ({ x, y, dx }) => {
      if (!held.current) return
      held.current = { x, y: y - 40 }
      spin.current.v += dx * 0.12
    },
    up: (_, moved) => {
      held.current = null
      if (!moved) spin.current.v += 14
    },
  })
  usePaint(canvas, (c, w, h, dt) => {
    if (shape.current?.path !== path) shape.current = { path, drawn: new Path2D(path) }
    const mark = shape.current.drawn
    const still = prefersReducedMotion(c.canvas)
    const long = Math.min(h * 0.5, 230) / links
    if (width.current !== w) {
      width.current = w
      chain.current = Array.from({ length: links }, (_, i) => {
        const [x, y] = still ? [w / 2, i * long] : [w / 2 + i * long * 0.8, -i * 2]
        return { x, y, ox: x, oy: y }
      })
    }
    const p = chain.current
    // Two steps at 120Hz look like one at 60.
    const frames = clamp(dt * 60, 0, 2)
    for (const link of p) {
      const [vx, vy] = [(link.x - link.ox) * 0.988 ** frames, (link.y - link.oy) * 0.988 ** frames]
      link.ox = link.x
      link.oy = link.y
      link.x += still && !held.current ? 0 : vx
      link.y += vy + 0.42 * frames * frames
    }
    for (let pass = 0; pass < 24; pass++) {
      Object.assign(p[0], { x: w / 2, y: -4 })
      if (held.current) Object.assign(p[links - 1], held.current)
      for (let i = 0; i < links - 1; i++) {
        const [a, b] = [p[i], p[i + 1]]
        const [dx, dy] = [b.x - a.x, b.y - a.y]
        const far = Math.hypot(dx, dy) || 1
        const by = (far - long) / far
        // The mark is heavier than the chain.
        const share = i === links - 2 ? 0.9 : 0.5
        a.x += dx * by * share
        a.y += dy * by * share
        b.x -= dx * by * (1 - share)
        b.y -= dy * by * (1 - share)
      }
    }
    for (let i = 0; i < links - 1; i++) {
      const [a, b] = [p[i], p[i + 1]]
      for (const half of [0, 1]) {
        c.save()
        c.translate(a.x + (b.x - a.x) * (0.25 + half * 0.5), a.y + (b.y - a.y) * (0.25 + half * 0.5))
        c.rotate(Math.atan2(b.y - a.y, b.x - a.x))
        const wire = c.createLinearGradient(0, -4, 0, 4)
        wire.addColorStop(0, "#f3dfa6")
        wire.addColorStop(1, "#8d6a2a")
        c.strokeStyle = wire
        c.lineWidth = 1.8
        c.beginPath()
        c.ellipse(0, 0, Math.hypot(b.x - a.x, b.y - a.y) * 0.32, half ? 1 : 3, 0, 0, 7)
        c.stroke()
        c.restore()
      }
    }
    const [end, above] = [p[links - 1], p[links - 4]]
    const tilt = Math.atan2(end.x - above.x, end.y - above.y)
    const scale = 119 / size
    const turn = still ? 0 : spin.current.step(dt)
    const [face, edge] = [Math.cos(turn), Math.sin(turn)]
    const thick = 9
    c.save()
    c.translate(end.x, end.y)
    c.rotate(-tilt)
    c.translate(0, size * 0.427 * scale + 5)
    // Cast metal: the shape again and again, the lit face last.
    for (let i = thick; i >= 0; i--) {
      c.save()
      c.translate(edge * (i - thick / 2) * 1.3, 0)
      c.scale(scale * (Math.abs(face) < 0.05 ? 0.05 : face), scale)
      if (i) c.fillStyle = i === thick ? "#7a5820" : "#94702d"
      else {
        const shine = c.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2)
        const move = Math.sin(turn * 0.5 + tilt) * 0.2
        ;[0, clamp(0.35 + move, 0.05, 0.6), clamp(0.55 + move, 0.61, 0.8), 1].forEach((at, n) => shine.addColorStop(at, gold[n]))
        c.fillStyle = shine
      }
      c.fill(mark, "evenodd")
      c.restore()
    }
    c.restore()
  })
  return (
    <div
      data-slot="mark-on-chain"
      role="img"
      aria-label={label}
      {...drag}
      className={cn("h-115 w-full cursor-grab touch-none overflow-hidden active:cursor-grabbing", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

export { MarkOnChain }
