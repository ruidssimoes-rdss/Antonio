"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, isNight, prefersReducedMotion, toward, useDrag, usePaint } from "@/components/ui/use-motion"

// Paper Swallow: the swallow from Portuguese walls, folded from one sheet. It
// beats its wings, glides, and turns with the hand; a press startles it. For
// a quiet corner: a page that is not there, the end of something, a wait.
// Reduced motion: it hangs still and turns by hand.

type Point = [number, number, number]
type Fold = { points: Point[]; paint: "blue" | "sky" | "white" | "red" }
const paints = { blue: [38, 74, 138], sky: [52, 92, 160], white: [244, 241, 233], red: [184, 84, 56] }

const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const across = (a: Point, b: Point): Point => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const facing = ([a, b, c]: Point[]) => across(minus(b, a), minus(c, a))

// Every fold of the bird, with its wings at a place in their beat.
function folds(beat: number): Fold[] {
  const inner = Math.sin(beat) * 0.55 + 0.22
  const outer = Math.sin(beat - 0.9) * 0.6 + 0.25
  const [nose, back, tail, keel]: Point[] = [[0, 0.02, 1.02], [0, 0.2, 0.42], [0, 0.06, -0.72], [0, -0.2, 0.3]]
  return [-1, 1].flatMap((side) => {
    const shoulder: Point = [0.17 * side, 0.05, 0.42]
    const hip: Point = [0.12 * side, 0.03, -0.3]
    const wing = (out: number, z: number): Point => [shoulder[0] + Math.cos(inner) * out * side, shoulder[1] + Math.sin(inner) * out, z]
    const [front, rear] = [wing(0.72, 0.5), wing(0.62, -0.02)]
    const tip: Point = [front[0] + Math.cos(outer) * 0.98 * side, front[1] + Math.sin(outer) * 0.98, -0.52]
    const list: Fold[] = [
      { points: [nose, back, shoulder], paint: "blue" },
      { points: [nose, shoulder, keel], paint: "red" },
      { points: [back, tail, hip], paint: "blue" },
      { points: [back, hip, shoulder], paint: "blue" },
      { points: [shoulder, hip, keel], paint: "white" },
      { points: [keel, hip, tail], paint: "white" },
      { points: [shoulder, front, rear], paint: "blue" },
      { points: [shoulder, rear, hip], paint: "sky" },
      { points: [front, tip, rear], paint: "blue" },
      { points: [tail, [0.1 * side, 0.05, -0.6], [0.36 * side, 0.1, -1.55]], paint: "blue" },
      { points: [hip, tail, [0.1 * side, 0.03, -0.75]], paint: "white" },
    ]
    return list
  })
}

function PaperSwallow({ label = "A paper swallow", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const bird = React.useRef({ y: 0.6, x: 0.62, vy: 0.3, beat: 0.6, pace: 1, px: 0, py: 0, held: false })
  const drag = useDrag({
    down: () => {
      bird.current.held = true
    },
    move: ({ dx, dy }) => {
      bird.current.y += dx * 0.01
      bird.current.x = clamp(bird.current.x + dy * 0.008, -1, 1.4)
    },
    up: ({ vx }, moved) => {
      bird.current.held = false
      if (moved) bird.current.vy = clamp(vx * 0.01, -7, 7)
      else bird.current.pace = 4.2
    },
  })
  usePaint(canvas, (c, w, h, dt, now) => {
    const it = bird.current
    const still = prefersReducedMotion(c.canvas)
    if (!it.held) {
      it.y += it.vy * dt
      it.vy = toward(it.vy, still ? 0 : 0.28, dt, still ? 8 : 1.2)
      it.x = toward(it.x, 0.66 + it.py * 0.6, dt, 1.5)
    }
    // Between runs of beats it glides.
    it.pace = toward(it.pace, 1 + Math.max(-0.75, Math.sin(now * 0.5) * 0.9 - 0.2), dt, 1.4)
    if (!still) it.beat += dt * 7.5 * Math.max(0.12, it.pace)
    const lift = -Math.sin(it.beat - 0.4) * 0.05
    const size = Math.min(w, h) * 0.27
    const [cy, sy, cx, sx] = [Math.cos(it.y), Math.sin(it.y), Math.cos(it.x), Math.sin(it.x)]
    const turn = ([x, y, z]: Point): Point => {
      const deep = -x * sy + z * cy
      return [x * cy + z * sy, y * cx - deep * sx, y * sx + deep * cx]
    }
    const dim = isNight(c.canvas) ? 0.94 : 1
    folds(it.beat)
      .map(({ points, paint }) => {
        const at = points.map(([x, y, z]) => turn([x, y + lift, z]))
        const raw = facing(at)
        const length = Math.hypot(...raw) || 1
        const n = raw.map((value) => (value / length) * (raw[2] < 0 ? -1 : 1))
        // Blue paper is white underneath.
        const out = facing(points)
        const up = turn(out[1] < 0 ? [-out[0], -out[1], -out[2]] : out)
        const under = (paint === "blue" || paint === "sky") && up[2] < 0
        return { at, deep: (at[0][2] + at[1][2] + at[2][2]) / 3, light: 0.62 + 0.42 * Math.max(0, n[0] * -0.4 + n[1] * 0.62 + n[2] * 0.62), paint: paints[under ? "white" : paint] }
      })
      .sort((a, b) => a.deep - b.deep)
      .forEach(({ at, light, paint }) => {
        c.beginPath()
        for (const [x, y, z] of at) {
          const near = 4 / (4 - z)
          c.lineTo(w / 2 + (x + it.px * 0.25) * size * near, h / 2 - y * size * near - 6)
        }
        c.closePath()
        c.fillStyle = c.strokeStyle = `rgb(${paint.map((value) => Math.round(Math.min(255, value * light * dim))).join(" ")})`
        c.lineWidth = 0.8
        c.lineJoin = "round"
        c.fill()
        c.stroke()
      })
  })
  return (
    <div
      data-slot="paper-swallow"
      role="img"
      aria-label={label}
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        Object.assign(bird.current, { px: (event.clientX - box.left) / box.width - 0.5, py: (event.clientY - box.top) / box.height - 0.5 })
      }}
      {...drag}
      className={cn("h-96 w-full cursor-grab touch-pan-y active:cursor-grabbing", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

export { PaperSwallow }
