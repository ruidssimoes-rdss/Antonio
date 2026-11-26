"use client"

import * as React from "react"

import { programs } from "./tiles"
import { random, type Program } from "./tiles/lib"

type Mode = "rest" | "active" | "neighbour"

// Film grain shared by every tile: a small noise image cut out of the ink.
let grain: HTMLCanvasElement | null = null
function getGrain() {
  if (grain) return grain
  const size = 128
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (ctx) {
    const r = random(2026)
    const image = ctx.createImageData(size, size)
    for (let p = 3; p < image.data.length; p += 4) image.data[p] = Math.pow(r(), 3) * 255
    ctx.putImageData(image, 0, 0)
  }
  grain = canvas
  return canvas
}

function paint(ctx: CanvasRenderingContext2D, program: Program, ink: string) {
  const { width, height } = ctx.canvas
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalCompositeOperation = "source-over"
  ctx.globalAlpha = 1
  ctx.clearRect(0, 0, width, height)
  ctx.setTransform(width, 0, 0, height, 0, 0)
  ctx.save()
  program.draw(ctx)
  ctx.restore()
  // Grain, then everything drawn becomes the ink colour.
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalCompositeOperation = "destination-out"
  ctx.globalAlpha = 0.3
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(getGrain(), 0, 0, width, height)
  ctx.imageSmoothingEnabled = true
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = "source-in"
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, width, height)
  ctx.globalCompositeOperation = "source-over"
}

// One generated tile. At rest it holds a still frame; active and neighbour
// tiles run their program, neighbours at a third of the speed. The parent
// sets the opacity and border through data-lift.
function Tile({ index, mode }: { index: number; mode: Mode }) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const live = React.useRef<{ program: Program; render: () => void } | null>(null)

  React.useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const program = programs[index](index + 1)
    const readInk = () => getComputedStyle(canvas).getPropertyValue("--foreground").trim() || "#353535"
    let ink = readInk()
    const render = () => {
      if (canvas.width && canvas.height) paint(ctx, program, ink)
    }
    live.current = { program, render }

    const resize = new ResizeObserver(([entry]) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const { width, height } = entry.contentRect
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      render()
    })
    resize.observe(canvas)

    // Day and Night: next-themes switches the class on <html>.
    const theme = new MutationObserver(() => {
      ink = readInk()
      render()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      resize.disconnect()
      theme.disconnect()
      live.current = null
    }
  }, [index])

  React.useEffect(() => {
    if (mode === "rest") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const speed = mode === "active" ? 1 : 1 / 3
    let frame = 0
    let last = 0

    const tick = (now: number) => {
      const current = live.current
      if (!current) return
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      current.program.step(dt * speed)
      current.render()
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      if (frame || document.hidden) return
      last = 0
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    start()
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      stop()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [mode])

  // Night rests quieter (10%, neighbours 22%) so it reads as calm as Day.
  // The dark variant outweighs the lift ones, so Night repeats them.
  return (
    <canvas
      ref={ref}
      className="absolute inset-0 size-full opacity-16 transition-opacity duration-200 ease-out group-data-[lift=near]:opacity-32 group-data-[lift=self]:opacity-100 dark:opacity-10 dark:group-data-[lift=near]:opacity-22 dark:group-data-[lift=self]:opacity-100"
    />
  )
}

export { Tile, type Mode }
