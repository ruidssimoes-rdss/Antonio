"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, usePaint } from "@/components/ui/use-motion"

// Flip Dots: a word on a board of discs that turn over, black to yellow, from
// the middle out, as the boards at old bus stops did. Give it another word
// and only the discs that differ turn. For a time, a place or a word of up to
// nine letters, large. Halftone Field is for pictures.
// It is the word itself to a screen reader. Reduced motion: it changes at once.

type Board = { columns: number; rows: number; on: Uint8Array; turn: Float32Array; wait: Float32Array; key: string; time: number }

function FlipDots({ children, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { children: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const board = React.useRef<Board | null>(null)
  usePaint(canvas, (c, w, h, dt) => {
    const step = Math.max(6, Math.round(w / 66))
    const columns = Math.floor(w / step)
    const rows = Math.floor(h / step)
    const count = columns * rows
    let it = board.current
    if (it?.columns !== columns || it.rows !== rows) it = board.current = { columns, rows, on: new Uint8Array(count), turn: new Float32Array(count), wait: new Float32Array(count), key: "", time: 0 }
    const key = `${children} ${document.fonts.status}`
    if (it.key !== key) {
      it.key = key
      it.time = 0
      it.on = spell(children, getComputedStyle(c.canvas).fontFamily, columns, rows)
      it.wait = it.wait.map((_, i) => Math.hypot((i % columns) - columns / 2, (Math.floor(i / columns) - rows / 2) * 1.6) * 0.016)
    }
    it.time += dt
    const still = prefersReducedMotion(c.canvas)
    const [left, top] = [(w - columns * step) / 2, (h - rows * step) / 2]
    for (let i = 0; i < count; i++) {
      if (still) it.turn[i] = it.on[i]
      else if (it.time > it.wait[i]) it.turn[i] = clamp(it.turn[i] + (it.on[i] ? 1 : -1) * dt * 5.5, 0, 1)
      const turn = it.turn[i]
      c.fillStyle = turn > 0.5 ? "#e9d94c" : "#2b2b29"
      c.save()
      c.translate(left + (i % columns) * step + step / 2, top + Math.floor(i / columns) * step + step / 2)
      c.rotate(-0.78)
      c.scale(1, Math.max(0.08, Math.abs(Math.cos(turn * Math.PI))))
      c.beginPath()
      c.arc(0, 0, step * 0.42, 0, 7)
      c.fill()
      c.restore()
    }
  })
  return (
    <div data-slot="flip-dots" role="img" aria-label={children} className={cn("h-64 w-full rounded-xl bg-[#171716] p-3", className)} {...props}>
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

// Which discs the word covers.
function spell(word: string, face: string, columns: number, rows: number) {
  const canvas = document.createElement("canvas")
  canvas.width = columns
  canvas.height = rows
  const c = canvas.getContext("2d", { willReadFrequently: true })
  if (!c || !columns || !rows) return new Uint8Array(columns * rows)
  let size = rows * 0.8
  c.font = `600 ${size}px ${face}`
  size = Math.min(size, (size * (columns - 4)) / Math.max(1, c.measureText(word).width))
  c.font = `600 ${size}px ${face}`
  c.textAlign = "center"
  c.fillText(word, columns / 2, rows / 2 + size * 0.34)
  const { data } = c.getImageData(0, 0, columns, rows)
  return Uint8Array.from({ length: columns * rows }, (_, i) => Number(data[i * 4 + 3] > 110))
}

export { FlipDots }
