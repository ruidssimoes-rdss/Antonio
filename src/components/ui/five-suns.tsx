"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, lerp, prefersReducedMotion, usePaint } from "@/components/ui/use-motion"

// Five Suns: a welcome. Five suns come in low, ride round once and settle
// together, and what stands in children comes up under them. Once, the first
// time someone comes in; press the suns to see it again.
// Reduced motion: the suns are already together.

const suns = [
  ["#f7d08a", "#e8843f"],
  ["#f6b8a0", "#c9506a"],
  ["#fbe7b2", "#d9a441"],
  ["#bcd8ee", "#4f83b8"],
  ["#cfe0c0", "#5f9270"],
]
const settles = 1.9
const ends = 3.2

function FiveSuns({ againLabel = "Play again", className, children, ...props }: React.ComponentProps<"div"> & { againLabel?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const time = React.useRef(0)
  const [ready, setReady] = React.useState(false)
  usePaint(canvas, (c, w, h, dt) => {
    time.current += dt
    const now = prefersReducedMotion(c.canvas) ? 9 : time.current
    if (now > ends - 0.6) setReady(true)
    const [mx, my] = [w / 2, h / 2]
    const start = -Math.PI * 0.75
    const settled = 1 - (1 - clamp((now - settles) / (ends - settles), 0, 1)) ** 3
    suns.forEach(([light, deep], i) => {
      const age = now - i * 0.24
      if (age < 0) return
      const inn = clamp(age / 0.5, 0, 1)
      const radius = lerp(116, 52, settled)
      const riding = start - (age - 0.5) * 3.4
      // Its place among the five, which keep turning a little.
      const slot = start - (settles - 0.12) * 3.4 - (now - settles) * lerp(3.4, 0.35, settled) + i * ((Math.PI * 2) / 5)
      const whole = Math.PI * 2
      const angle = now < settles ? riding : lerp(riding, slot + Math.round((riding - slot) / whole) * whole, settled)
      let [x, y] = [mx + Math.cos(-angle) * radius, my + Math.sin(-angle) * radius]
      if (inn < 1) {
        const [ex, ey] = [mx + Math.cos(Math.PI * 0.75) * 116, my + Math.sin(Math.PI * 0.75) * 116]
        x = lerp(ex - 120, ex, inn)
        y = lerp(ey + 90, ey, inn)
      }
      const paint = c.createLinearGradient(x, y - 21, x, y + 21)
      paint.addColorStop(0, light)
      paint.addColorStop(1, deep)
      c.globalAlpha = inn
      c.fillStyle = paint
      c.beginPath()
      c.arc(x, y, 21, 0, 7)
      c.fill()
    })
    c.globalAlpha = 1
  })
  return (
    <div data-slot="five-suns" className={cn("flex w-full flex-col items-center", className)} {...props}>
      <button
        type="button"
        aria-label={againLabel}
        onClick={() => {
          time.current = 0
          setReady(false)
        }}
        className="size-72 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <canvas ref={canvas} aria-hidden="true" className="block size-full" />
      </button>
      <div inert={!ready} className={cn("flex flex-col items-center gap-4 text-center transition-[opacity,translate] duration-move ease-drum motion-reduce:transition-none", !ready && "translate-y-2 opacity-0")}>
        {children}
      </div>
    </div>
  )
}

export { FiveSuns }
