"use client"

import * as React from "react"
import { cn } from "cn"

import { isReady, loadPicture, prefersReducedMotion, toward, useDrag, usePaint, wrap, type Picture } from "@/components/ui/use-motion"

// Curved Wall: two rows of pictures on a wall that bends round you. It goes
// past slowly by itself, and faster when it is thrown. A background or a band
// across a page, not a gallery: nothing on it can be opened.
// The arrow keys walk along it. Reduced motion: it only moves by hand.

const gap = 12
const round = 10

function CurvedWall({ pictures, label = "A wall of pictures", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const wall = React.useRef({ x: 0, v: 22, held: false })
  const drag = useDrag({
    down: () => Object.assign(wall.current, { held: true, v: 0 }),
    move: ({ dx }) => {
      wall.current.x -= dx
    },
    up: ({ vx }) => Object.assign(wall.current, { held: false, v: -vx }),
  })
  usePaint(canvas, (c, w, h, dt) => {
    const it = wall.current
    if (!it.held) {
      it.v = toward(it.v, prefersReducedMotion(c.canvas) ? 0 : 22, dt, 1.6)
      it.x += it.v * dt
    }
    const size = h * 0.44
    const half = w / 2
    // One thin upright strip at a time, each as far away as the wall is there.
    const strip = 0.5
    for (let at = 0; at < w; at += strip) {
      const angle = ((at - half) / half) * 0.95
      const near = 1 + (1 / Math.cos(angle) - 1) * 1.15
      const along = it.x + Math.tan(angle) * half * 0.72
      const column = Math.floor(along / (size + gap))
      const off = along - column * (size + gap)
      if (off > size) continue
      const edge = Math.min(off, size - off)
      const cut = edge < round ? round - Math.sqrt(round * round - (round - edge) ** 2) : 0
      for (const row of [0, 1]) {
        const picture = loadPicture(pictures[wrap(column * 3 + row * 11, pictures.length)].src)
        if (!isReady(picture)) continue
        const full = Math.min(picture.naturalWidth, picture.naturalHeight)
        const tall = size * near
        const top = row ? h / 2 + (gap / 2) * near : h / 2 - (gap / 2) * near - tall
        c.drawImage(picture, (picture.naturalWidth - full) / 2 + (off / size) * full * 0.999, (cut / size) * full, Math.max(1, (full / size) * strip * 0.6), full * (1 - (2 * cut) / size), at, top + cut * near, strip + 0.3, tall - 2 * cut * near)
      }
    }
  })
  return (
    <div
      data-slot="curved-wall"
      role="img"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
        if (!by) return
        event.preventDefault()
        wall.current.v = by * 520
      }}
      {...drag}
      className={cn("h-96 w-full cursor-grab touch-pan-y overflow-hidden outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

export { CurvedWall }
