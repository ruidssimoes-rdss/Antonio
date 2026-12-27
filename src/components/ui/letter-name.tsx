"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, isNight, prefersReducedMotion, readToken, usePaint } from "@/components/ui/use-motion"

// Letter Name: a name set large in small letters, for the foot of a site. The
// letters come from words of your own and part under a pointer or a finger; a
// wave crosses them when the page changes between Day and Night.
// It fills its box. Reduced motion: the letters stay where they are.

function LetterName({
  name,
  words,
  className,
  ...props
}: Omit<React.ComponentProps<"canvas">, "children"> & {
  name: string
  // The words the letters are taken from, with spaces between them.
  words: string
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: -999, y: -999 })
  const wave = React.useRef({ at: -1, night: null as boolean | null })
  const grid = React.useRef<{ key: string; ink: number[] } | null>(null)
  usePaint(canvas, (c, w, h, dt, now) => {
    const element = c.canvas
    const still = prefersReducedMotion(element)
    const step = w < 500 ? 7 : 10
    const line = step * 1.25
    const columns = Math.floor(w / step)
    const rows = Math.floor(h / line)
    const face = getComputedStyle(element).fontFamily
    const key = `${name} ${columns} ${rows} ${document.fonts.status}`
    if (grid.current?.key !== key) grid.current = { key, ink: inkOf(name, face, columns, rows) }
    const { ink } = grid.current
    const night = isNight(element)
    if (wave.current.night !== null && wave.current.night !== night && !still) wave.current.at = 0
    wave.current.night = night
    if (wave.current.at >= 0) {
      wave.current.at += dt * 900
      if (wave.current.at > w * 1.6) wave.current.at = -1
    }
    c.font = `500 ${step * 1.35}px ${readToken(element, "--font-geist-mono") || "ui-monospace"}, monospace`
    c.textAlign = "center"
    c.fillStyle = readToken(element, "--foreground")
    const text = `${words.trim()} `
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const full = ink[j * columns + i]
        if (full < 0.12) continue
        const [x, y] = [i * step + step / 2, j * line + line * 0.8]
        const [dx, dy] = [x - pointer.current.x, y - pointer.current.y]
        const far = Math.hypot(dx, dy) || 1
        const near = still ? 0 : Math.max(0, 1 - far / 70)
        const lit = wave.current.at >= 0 ? Math.max(0, 1 - Math.abs(Math.hypot(w - x, y + 60) - wave.current.at) / 90) : 0
        const place = near > 0.05 || lit > 0.1 ? Math.floor(now * 12 + i * 3 + j) : i + j * 5
        c.globalAlpha = clamp(0.3 + full * 0.4 + near * 0.5 + lit * 0.6, 0, 1)
        c.fillText(text[place % text.length], x + (dx / far) * near * near * 16, y + (dy / far) * near * near * 16 - lit * 8)
      }
    }
    c.globalAlpha = 1
  })
  return (
    <canvas
      ref={canvas}
      data-slot="letter-name"
      role="img"
      aria-label={name}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        pointer.current = { x: event.clientX - box.left, y: event.clientY - box.top }
      }}
      onPointerLeave={() => {
        pointer.current = { x: -999, y: -999 }
      }}
      className={cn("block size-full touch-pan-y", className)}
      {...props}
    />
  )
}

// How much of each cell the name covers, from 0 to 1, with the name as large
// as the box lets it be and up to half as tall again.
function inkOf(name: string, face: string, columns: number, rows: number) {
  const canvas = document.createElement("canvas")
  canvas.width = columns * 4
  canvas.height = rows * 4
  const c = canvas.getContext("2d", { willReadFrequently: true })
  if (!c || !columns || !rows) return []
  let size = canvas.height * 1.1
  c.font = `500 ${size}px ${face}`
  size *= Math.min(1.1, (canvas.width * 0.96) / c.measureText(name).width)
  const tall = Math.min(1.5, (canvas.height * 0.92) / (size * 0.8)) * 0.8
  c.setTransform(1, 0, 0, tall, 0, 0)
  c.font = `500 ${size}px ${face}`
  c.textAlign = "center"
  c.fillText(name, canvas.width / 2, (canvas.height * 0.95) / tall)
  const { data } = c.getImageData(0, 0, canvas.width, canvas.height)
  return Array.from({ length: columns * rows }, (_, at) => {
    let sum = 0
    for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) sum += data[((Math.floor(at / columns) * 4 + v) * canvas.width + (at % columns) * 4 + u) * 4 + 3]
    return sum / 4080
  })
}

export { LetterName }
