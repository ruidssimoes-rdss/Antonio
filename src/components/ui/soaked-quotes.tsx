"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, usePaint } from "@/components/ui/use-motion"

// Soaked Quotes: what people said, on cards where colour soaks into the paper
// from where you touch and slowly moves in it. One card is always coloured;
// the others wait on plain paper. For three or four short lines from people
// who agreed to be named. Reduced motion: the colour is simply there.

type SoakedQuote = {
  text: string
  name: string
  // The face, an Avatar.
  media?: React.ReactNode
  // Three light colours of one family, as #rrggbb. The text on them is dark.
  colours: [string, string, string]
}

function SoakedQuotes({ quotes, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { quotes: SoakedQuote[] }) {
  const [open, setOpen] = React.useState(0)
  const row = React.useRef<HTMLDivElement>(null)
  return (
    <div ref={row} data-slot="soaked-quotes" className={cn("no-scrollbar flex w-full snap-x snap-mandatory gap-3 overflow-x-auto p-1", className)} {...props}>
      {quotes.map((quote, i) => (
        <QuoteCard
          key={quote.name}
          {...quote}
          open={open === i}
          onOpen={(card) => {
            setOpen(i)
            const box = row.current
            if (box) box.scrollTo({ left: card.offsetLeft - (box.clientWidth - card.offsetWidth) / 2, behavior: prefersReducedMotion(box) ? "auto" : "smooth" })
          }}
        />
      ))}
    </div>
  )
}

const waves = Array.from({ length: 7 }, (_, i) => [2 + i, Math.sin(i * 7.7) * 3 + i, 0.055 / (1 + i * 0.32)])

function QuoteCard({ text, name, media, colours, open, onOpen }: SoakedQuote & { open: boolean; onOpen: (card: HTMLElement) => void }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const drop = React.useRef({ x: 128, y: 320, wet: 0 })
  const mask = React.useRef<HTMLCanvasElement | null>(null)
  const [dark, setDark] = React.useState(false)
  usePaint(canvas, (c, w, h, dt, now) => {
    const it = drop.current
    const still = prefersReducedMotion(c.canvas)
    it.wet = still ? Number(open) : clamp(it.wet + (open ? dt / 1.9 : -dt / 0.8), 0, 1)
    if (!it.wet) return setDark(false)
    const e = open ? 1 - (1 - it.wet) ** 2.6 : it.wet * it.wet
    const reach = Math.hypot(Math.max(it.x, w - it.x), Math.max(it.y, h - it.y)) * 1.5
    // The words turn dark once the colour has got to them.
    setDark(reach * e > Math.hypot(it.x - w * 0.45, it.y - 46) * 1.02)

    c.fillStyle = colours[1]
    c.fillRect(0, 0, w, h)
    const t = still ? 0 : now
    for (let i = 0; i < 5; i++) {
      const [x, y] = [w * (0.5 + Math.sin(t * (0.22 + i * 0.05) + i * 1.9) * 0.48), h * (0.55 + Math.cos(t * (0.19 + i * 0.04) + i * 2.4) * 0.45)]
      const glow = c.createRadialGradient(x, y, 0, x, y, w * (0.62 + 0.12 * Math.sin(t * 0.3 + i)))
      const colour = colours[[0, 2, 0, 1, 2][i]]
      glow.addColorStop(0, `${colour}cc`)
      glow.addColorStop(0.5, `${colour}55`)
      glow.addColorStop(1, `${colour}00`)
      c.fillStyle = glow
      c.fillRect(0, 0, w, h)
    }
    // Forty uneven rings laid over each other: a soft edge, wetter within. A
    // third of the size is enough for something this soft.
    const small = 0.34
    const stain = (mask.current ??= document.createElement("canvas"))
    if (stain.width !== Math.ceil(w * small)) stain.width = Math.ceil(w * small)
    if (stain.height !== Math.ceil(h * small)) stain.height = Math.ceil(h * small)
    const m = stain.getContext("2d")
    if (!m) return
    m.setTransform(1, 0, 0, 1, 0, 0)
    m.clearRect(0, 0, stain.width, stain.height)
    m.scale(small, small)
    m.globalAlpha = 0.115
    for (let ring = 0; ring < 40; ring++) {
      const radius = reach * e * (1.06 - ring * 0.0105) + 2
      m.beginPath()
      for (let a = 0; a <= 72; a++) {
        const angle = (a / 72) * Math.PI * 2
        const r = waves.reduce((sum, [count, start, size]) => sum + Math.sin(angle * count + start + ring * 0.045 + e * 1.3) * size, 1) * radius
        m.lineTo(it.x + Math.cos(angle) * r, it.y + Math.sin(angle) * r)
      }
      m.fill()
    }
    c.globalCompositeOperation = "destination-in"
    c.drawImage(stain, 0, 0, w, h)
    c.globalCompositeOperation = "source-over"
  })
  const pick = (event: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    if (open) return
    const box = event.currentTarget.getBoundingClientRect()
    const touched = "clientX" in event && event.detail !== 0
    Object.assign(drop.current, touched ? { x: event.clientX - box.left, y: event.clientY - box.top } : { x: box.width / 2, y: box.height * 0.9 })
    onOpen(event.currentTarget)
  }
  return (
    <button
      type="button"
      aria-pressed={open}
      onMouseEnter={(event) => {
        if (open || !window.matchMedia("(hover: hover)").matches) return
        const box = event.currentTarget.getBoundingClientRect()
        Object.assign(drop.current, { x: event.clientX - box.left, y: event.clientY - box.top })
        onOpen(event.currentTarget)
      }}
      onClick={pick}
      className="relative isolate h-80 w-64 shrink-0 snap-center overflow-hidden rounded-xl bg-card text-left ring-1 ring-(--raised-edge) outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
      <span className={cn("absolute inset-5 flex flex-col justify-between transition-colors duration-quick", dark && "light text-foreground")}>
        <span className="text-section">{text}</span>
        <span className="flex items-center gap-2 text-sm">
          {media}
          {name}
        </span>
      </span>
    </button>
  )
}

export { SoakedQuotes }
export type { SoakedQuote }
