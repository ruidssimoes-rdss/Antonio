"use client"

import * as React from "react"
import { cn } from "cn"

import { lerp, prefersReducedMotion, toward, useFrame, usePaint } from "@/components/ui/use-motion"

// Bay Window: a card with a real distance in it. The drawn bay at dusk moves
// in layers as you lean, by pointer or by itself, and a press steps through:
// the card grows to fill its box and the page behind is gone. Escape or a
// second press steps back. What stands in children comes up once inside.
// Reduced motion: the bay is still and the step is at once.

function BayWindow({
  title,
  inLabel = "Step through",
  outLabel = "Step back",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  // The words on the window.
  title: string
  inLabel?: string
  outLabel?: string
}) {
  const [inside, setInside] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const card = React.useRef<HTMLButtonElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const it = React.useRef({ x: 0, y: 0, tx: 0, ty: 0, inn: 0, rest: 0 })

  useFrame(root, (dt, now) => {
    const [box, page] = [card.current, root.current]
    if (!box || !page) return
    const lean = it.current
    const still = prefersReducedMotion(page)
    lean.rest -= dt
    // Left alone, it leans a little by itself.
    if (lean.rest < 0) Object.assign(lean, still ? { tx: 0, ty: 0 } : { tx: Math.sin(now * 0.6) * 0.6, ty: Math.cos(now * 0.45) * 0.3 })
    lean.x = still ? 0 : toward(lean.x, lean.tx, dt, 4.4)
    lean.y = still ? 0 : toward(lean.y, lean.ty, dt, 4.4)
    lean.inn = still ? Number(inside) : toward(lean.inn, Number(inside), dt, 4.4)
    const near = lean.inn
    box.style.width = `${lerp(230, page.clientWidth, near)}px`
    box.style.height = `${lerp(Math.min(330, page.clientHeight - 40), page.clientHeight, near)}px`
    box.style.borderRadius = `${lerp(22, 0, near)}px`
    box.style.transform = `rotateY(${lean.x * 16 * (1 - near)}deg) rotateX(${-lean.y * 12 * (1 - near)}deg)`
  })
  usePaint(canvas, (c, w, h, _, now) => drawBay(c, w, h, prefersReducedMotion(c.canvas) ? 0 : now, it.current))

  return (
    <div
      ref={root}
      data-slot="bay-window"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        Object.assign(it.current, { tx: ((event.clientX - box.left) / box.width - 0.5) * 2, ty: ((event.clientY - box.top) / box.height - 0.5) * 2, rest: 3 })
      }}
      onKeyDown={(event) => event.key === "Escape" && setInside(false)}
      className={cn("relative flex h-120 w-full touch-pan-y items-center justify-center overflow-hidden perspective-distant", className)}
      {...props}
    >
      <button
        ref={card}
        type="button"
        aria-expanded={inside}
        aria-label={`${inside ? outLabel : inLabel}: ${title}`}
        onClick={() => setInside(!inside)}
        className="relative h-80 w-58 shrink-0 overflow-hidden rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <canvas ref={canvas} aria-hidden="true" className="block size-full" />
        <span aria-hidden="true" className={cn("pointer-events-none absolute bottom-4 left-4 text-[length:var(--text-section)] leading-(--text-section--line-height) text-on-scrim transition-opacity duration-move", inside && "opacity-0")}>
          {title}
        </span>
      </button>
      {children && (
        <div inert={!inside} style={{ transitionDelay: inside ? "300ms" : "0ms" }} className={cn("pointer-events-none absolute inset-x-6 bottom-6 text-on-scrim transition-opacity duration-move *:pointer-events-auto", !inside && "opacity-0")}>
          {children}
        </div>
      )}
    </div>
  )
}

// The bay: sky, sun, its road on the water, a cliff, the shore and grass,
// each moved by how far away it is.
function drawBay(c: CanvasRenderingContext2D, w: number, h: number, now: number, { x, y, inn }: { x: number; y: number; inn: number }) {
  const shift = (depth: number) => ({ dx: -x * depth * (26 + inn * 30), dy: -y * depth * 12 })
  const ridge = (top: number, tall: number, waves: number, start: number, left: number, colour: string) => {
    c.fillStyle = colour
    c.beginPath()
    c.moveTo(-60, h + 60)
    for (let px = -60; px <= w + 60; px += 8) {
      const u = (px - left) / w
      c.lineTo(px, top - (Math.sin(u * waves + start) * 0.6 + Math.sin(u * waves * 2.3 + start * 2) * 0.3 + Math.sin(u * waves * 5.1 + start) * 0.1) * tall)
    }
    c.lineTo(w + 60, h + 60)
    c.fill()
  }
  const sky = c.createLinearGradient(0, 0, 0, h * 0.62)
  sky.addColorStop(0, "#5f86b0")
  sky.addColorStop(0.55, "#e2b79c")
  sky.addColorStop(1, "#f7d9ae")
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)

  const sun = { x: w * 0.62 + shift(0.15).dx, y: h * 0.4 + shift(0.15).dy, r: Math.min(w, h) * 0.11 * (1 + inn * 0.15) }
  c.fillStyle = "#fff3d8"
  c.beginPath()
  c.arc(sun.x, sun.y, sun.r, 0, 7)
  c.fill()

  const horizon = h * 0.55
  c.fillStyle = "#6e8fa6"
  c.fillRect(0, horizon + shift(0.2).dy, w, h)
  for (let i = 0; i < 26; i++) {
    const near = i / 26
    const wide = sun.r * (0.8 + near * 2.6) * (0.6 + 0.4 * Math.sin(i * 7.3 + now * 1.4))
    c.fillStyle = `rgba(255,240,214,${0.55 - near * 0.42})`
    c.fillRect(sun.x + shift(near * 0.5).dx - wide / 2 + Math.sin(i * 3.1 + now) * 5, horizon + shift(0.2 + near * 0.5).dy + near * near * h * 0.45 + 3, wide, 1.2 + near * 2)
  }

  const cliff = shift(0.45)
  const edge = w * 0.4 + cliff.dx
  c.save()
  c.beginPath()
  c.moveTo(-60, 0)
  c.lineTo(edge, 0)
  for (const [out, down] of [[0, 0.5], [0.02, 0.54], [0.018, 0.575], [0.06, 0.61], [0.055, 0.65], [0.12, 0.7]]) c.lineTo(edge + w * out, h * down + cliff.dy)
  c.lineTo(edge + w * 0.12, h)
  c.lineTo(-60, h)
  c.clip()
  ridge(h * 0.52 + cliff.dy, h * 0.07, 5, 1, cliff.dx, "#8a7a86")
  c.restore()

  c.save()
  c.translate(w / 2, h)
  c.scale(1 + inn * 0.25, 1 + inn * 0.25)
  c.translate(-w / 2, -h)
  const shore = shift(0.9)
  ridge(h * 0.8 + shore.dy, h * 0.09, 2.6, 5.2, shore.dx, "#4c4250")
  const grass = shift(1.6)
  ridge(h * 0.93 + grass.dy, h * 0.06, 4, 2, grass.dx, "#2b2530")
  c.strokeStyle = "#2b2530"
  c.lineWidth = 1.6
  for (let i = 0; i < 40; i++) {
    const at = (i / 40) * (w + 80) - 40 + grass.dx
    const tall = 16 + ((i * 37) % 23) + inn * 14
    c.beginPath()
    c.moveTo(at, h * 0.95 + grass.dy)
    c.quadraticCurveTo(at + 2, h * 0.93 - tall / 2 + grass.dy, at + 7 + Math.sin(now * 1.2 + i * 0.5) * 4, h * 0.91 - tall + grass.dy)
    c.stroke()
  }
  c.restore()
}

export { BayWindow }
