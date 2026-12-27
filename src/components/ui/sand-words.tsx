"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, readToken, toward, useDrag, usePaint } from "@/components/ui/use-motion"

// Sand Words: a line of large type that the wind takes away, grain by grain,
// and the next one comes together behind it. A finger drawn to the right is
// the wind; a press or Enter lets it blow by itself. For three or four short
// lines on a page that has room for them.
// Each line is read out as it comes. Reduced motion: the lines change at once.

const gap = 170
const most = 3400

type Grains = { lines: string[]; size: number; sand: Float32Array }

function SandWords({ lines, label = "Next line", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { lines: string[]; label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const wind = React.useRef({ front: 0, pull: null as number | null, blow: 0 as -1 | 0 | 1, at: 0 })
  const made = React.useRef<{ key: string; words: Grains[] } | null>(null)
  const [said, setSaid] = React.useState(0)
  const drag = useDrag({
    move: ({ tx }) => {
      if (wind.current.blow > 0) return
      wind.current.blow = 0
      wind.current.pull = Math.max(0, tx * 1.25)
    },
    up: ({ tx, vx, w }, moved) => {
      if (wind.current.blow > 0) return
      wind.current.blow = !moved || tx > w * 0.28 || vx > 500 ? 1 : -1
      wind.current.pull = null
    },
  })
  usePaint(canvas, (c, w, h, dt) => {
    const face = getComputedStyle(c.canvas).fontFamily
    const key = `${Math.round(w)} ${Math.round(h)} ${document.fonts.status} ${lines.join()}`
    if (made.current?.key !== key) made.current = { key, words: lines.map((line) => grind(line, face, w, h)) }
    const { words } = made.current
    const it = wind.current
    const end = w + gap * 2 + 40
    if (it.blow > 0) {
      it.front += dt * (prefersReducedMotion(c.canvas) ? 90000 : end / 1.35)
      if (it.front >= end) {
        it.front = it.blow = 0
        it.at = (it.at + 1) % lines.length
        setSaid(it.at)
      }
    } else if (it.pull !== null) it.front = toward(it.front, it.pull, dt, 22)
    else if (it.blow < 0) {
      it.front = toward(it.front, 0, dt, 9)
      if (it.front < 1) it.front = it.blow = 0
    }
    const [now, next] = [words[it.at], words[(it.at + 1) % words.length]]
    c.fillStyle = readToken(c.canvas, "--foreground")
    const whole = ({ lines: rows, size }: Grains, from: number, to: number) => {
      if (to <= from) return
      c.save()
      c.beginPath()
      c.rect(from, 0, to - from, h)
      c.clip()
      set(c, rows, size, face, w, h)
      c.restore()
    }
    // Ahead of the wind the line is whole; behind it, first loose sand, then
    // the next line coming together.
    whole(now, it.front, w)
    if (!it.front) return
    const front = it.front - 20
    const behind = front - gap
    whole(next, 0, behind - 20)
    const heaps = [0, 1, 2, 3].map(() => new Path2D())
    const grain = (alpha: number, x: number, y: number, side: number) => {
      if (alpha > 0.04) heaps[Math.min(3, Math.floor(alpha * 4))].rect(x, y, side, side)
    }
    const side = w > 480 ? 2.2 : 1.8
    for (let i = 0; i < now.sand.length; i += 4) {
      const [x, y, a, b] = now.sand.subarray(i, i + 4)
      const gone = clamp((front + (a - 0.5) * 40 - x) / 190, 0, 1)
      if (x > front + 20 || gone >= 1) continue
      const e = gone * gone
      grain((1 - gone) ** 1.2, x + e * (150 + b * 190), y - e * (10 + a * 90) + Math.sin(x * 0.025 + gone * 5 + b * 2) * e * 22, side * (1 - gone * 0.45))
    }
    for (let i = 0; i < next.sand.length; i += 4) {
      const [x, y, a, b] = next.sand.subarray(i, i + 4)
      const away = clamp((x - behind - (a - 0.5) * 40) / 150, 0, 1)
      if (x < behind - 20 || away >= 1) continue
      const e = away * away
      grain((1 - away) ** 1.6, x - e * (60 + b * 120), y + e * (a - 0.4) * 70, side * (1 - away * 0.4))
    }
    heaps.forEach((heap, i) => {
      c.globalAlpha = (i + 1) / 4
      c.fill(heap)
    })
    c.globalAlpha = 1
  })
  return (
    <div
      data-slot="sand-words"
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        event.preventDefault()
        wind.current.blow = 1
      }}
      {...drag}
      className={cn("relative h-72 w-full cursor-grab touch-pan-y rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <span aria-live="polite" className="sr-only">
        {lines[said]}
      </span>
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

function set(c: CanvasRenderingContext2D, rows: string[], size: number, face: string, w: number, h: number) {
  c.font = `400 ${size}px ${face}`
  c.textAlign = "center"
  rows.forEach((row, i) => c.fillText(row, w / 2, h / 2 + (i - (rows.length - 1) / 2) * size * 1.2 + size * 0.35))
}

// Breaks a line to fit and turns its ink into grains: x, y and two numbers
// that make each grain go its own way.
function grind(line: string, face: string, w: number, h: number): Grains {
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(w)
  canvas.height = Math.round(h)
  const c = canvas.getContext("2d", { willReadFrequently: true })
  const size = Math.min(56, w / 8)
  const rows = [""]
  if (!c) return { lines: rows, size, sand: new Float32Array() }
  c.font = `400 ${size}px ${face}`
  for (const word of line.split(" ")) {
    const row = rows[rows.length - 1]
    if (row && c.measureText(`${row} ${word}`).width > w * 0.84) rows.push(word)
    else rows[rows.length - 1] = row ? `${row} ${word}` : word
  }
  set(c, rows, size, face, w, h)
  const { data } = c.getImageData(0, 0, canvas.width, canvas.height)
  const all: number[][] = []
  for (let y = 0; y < canvas.height; y += 2) for (let x = 0; x < canvas.width; x += 2) if (data[(y * canvas.width + x) * 4 + 3] > 120) all.push([x, y, Math.random(), Math.random()])
  const keep = all.length > most ? all.filter(() => Math.random() < most / all.length) : all
  return { lines: rows, size, sand: new Float32Array(keep.flat()) }
}

export { SandWords }
