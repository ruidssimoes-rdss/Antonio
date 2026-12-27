"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, lerp, prefersReducedMotion, useFrame } from "@/components/ui/use-motion"

// Working Line: a Spinner that says what it is doing. Three dots run together
// like drops, hold the icon of the work in hand, then part again. Give it the
// new icon and words when the work moves on: they change while the dots are
// apart, so nothing ever swaps under the eye.
// Reduced motion: the icon holds still and the words change in place.

const cycle = 2.8
const width = 64
const height = 36
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// How far the dots are joined, from 0 to 1, at a moment of the cycle.
function joinedAt(t: number) {
  if (t < 0.7) return 0
  if (t < 1.2) return ease((t - 0.7) / 0.5)
  if (t < 2.25) return 1
  return t < 2.75 ? 1 - ease((t - 2.25) / 0.5) : 0
}

function WorkingLine({
  icon: Icon,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  // The icon of the work in hand.
  icon: React.ComponentType<{ className?: string }>
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const mark = React.useRef<HTMLSpanElement>(null)
  const time = React.useRef(0)
  const lap = React.useRef(0)
  const latest = React.useRef({ Icon, children })
  const [shown, setShown] = React.useState({ Icon, children, lap: 0 })
  React.useEffect(() => {
    latest.current = { Icon, children }
  })

  useFrame(canvas, (dt) => {
    const element = canvas.current
    const context = element?.getContext("2d")
    if (!element || !context || !mark.current) return
    const still = prefersReducedMotion(element)
    time.current += dt
    const at = time.current % cycle
    const joined = still ? 1 : joinedAt(at)
    // Halfway through the join the new words come in.
    const now = Math.floor((time.current + cycle - 0.95) / cycle)
    if (now !== lap.current) {
      lap.current = now
      if (latest.current.Icon !== shown.Icon || latest.current.children !== shown.children) setShown({ ...latest.current, lap: now })
    }
    const ratio = Math.min(3, window.devicePixelRatio || 1)
    const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
    if (element.width !== w) {
      element.width = w
      element.height = h
    }
    const ink = getComputedStyle(element).color.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0]
    const bob = (n: number) => (still ? 0 : Math.sin(time.current * 5.2 - n * 0.8) * 2.4 * (1 - joined))
    const land = Math.sin(clamp((at - 1.2) / 0.4, 0, 1) * Math.PI) * (still ? 0 : 1.4)
    const drops = [
      [lerp(14, 32, joined), 18 + bob(0), lerp(3.2, 9, joined)],
      [32, 18 + bob(1), lerp(3.2, 13.4, joined ** 1.5) + land],
      [lerp(50, 32, joined), 18 + bob(2), lerp(3.2, 9, joined)],
    ]
    const reach = 7 * Math.sin(Math.min(1, joined * 1.02) * Math.PI) + 0.01
    const image = context.createImageData(w, h)
    for (let py = 0; py < h; py++) {
      for (let px = 0; px < w; px++) {
        let near = 99
        for (const [x, y, r] of drops) {
          const d = Math.hypot((px + 0.5) / ratio - x, (py + 0.5) / ratio - y) - r
          const k = clamp(0.5 + (0.5 * (near - d)) / reach, 0, 1)
          near = lerp(near, d, k) - reach * k * (1 - k)
        }
        const o = (py * w + px) * 4
        image.data.set([ink[0], ink[1], ink[2], clamp(0.5 - near * ratio, 0, 1) * 255], o)
      }
    }
    context.putImageData(image, 0, 0)
    const seen = clamp((joined - 0.72) / 0.28, 0, 1)
    mark.current.style.transform = `scale(${0.5 + seen * 0.5})`
    mark.current.style.opacity = String(seen)
  })

  return (
    <span data-slot="working-line" role="status" className={cn("inline-flex items-center gap-2 text-lead", className)} {...props}>
      <span aria-hidden="true" className="relative block h-9 w-16 shrink-0">
        <canvas ref={canvas} className="block size-full text-foreground" />
        <span ref={mark} className="absolute inset-0 flex items-center justify-center text-background opacity-0">
          <shown.Icon className="size-4" />
        </span>
      </span>
      <span key={shown.lap} className="text-muted-foreground animate-in fade-in-0 slide-in-from-bottom-2 duration-move ease-drum motion-reduce:animate-none">
        {shown.children}
      </span>
    </span>
  )
}

export { WorkingLine }
