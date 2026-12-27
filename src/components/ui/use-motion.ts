"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// What the pieces that move by hand are made of: a value on a spring, a loop
// that runs only while its element is on screen, one drag for a mouse, a
// finger and a pen, and a canvas that stays sharp.

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const wrap = (value: number, count: number) => ((value % count) + count) % count
// Eases by time and not by frame, so 60Hz and 120Hz screens look the same.
const toward = (from: number, to: number, dt: number, rate: number) => lerp(from, to, 1 - Math.exp(-dt * rate))

// One value on a spring: k pulls it to where it is going, c calms it.
class Spring {
  v = 0
  to: number
  constructor(
    public x: number,
    public k = 220,
    public c = 22
  ) {
    this.to = x
  }
  step(dt: number) {
    for (let i = 0; i < 2; i++) {
      this.v += (((this.to - this.x) * this.k - this.v * this.c) * dt) / 2
      this.x += (this.v * dt) / 2
    }
    return this.x
  }
  jump(to: number) {
    this.x = this.to = to
    this.v = 0
    return to
  }
}

// Runs step on every frame while the element is on screen and the tab is
// open. dt is in seconds and never more than two frames.
function useFrame(ref: React.RefObject<Element | null>, step: (dt: number, now: number) => void) {
  const latest = React.useRef(step)
  React.useEffect(() => {
    latest.current = step
  })
  React.useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - (last || now)) / 1000)
      last = now
      latest.current(dt, now / 1000)
      frame = requestAnimationFrame(tick)
    }
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick)
    })
    watch.observe(element)
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

// Where a drag is: x and y in the element, dx and dy since the last move, tx
// and ty since it began, vx and vy in px a second, w and h the element's size.
type Drag = { x: number; y: number; dx: number; dy: number; tx: number; ty: number; vx: number; vy: number; w: number; h: number }

type DragHandlers = {
  down?: (drag: Drag, event: React.PointerEvent) => void
  move?: (drag: Drag, event: React.PointerEvent) => void
  // moved is false for a press that went nowhere.
  up?: (drag: Drag, moved: boolean, event: React.PointerEvent) => void
}

// Spread on an element. It takes the pointer only once a drag has begun, so a
// press on a button inside still reaches it.
function useDrag(on: DragHandlers) {
  const held = React.useRef<(Drag & { sx: number; sy: number; at: number; id: number; moved: boolean }) | null>(null)
  const place = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top, w: box.width, h: box.height }
  }
  const end = (event: React.PointerEvent) => {
    const drag = held.current
    if (!drag || drag.id !== event.pointerId) return
    held.current = null
    // Held still before letting go: nothing is thrown.
    if (event.timeStamp - drag.at > 80) drag.vx = drag.vy = 0
    on.up?.(drag, drag.moved, event)
  }
  return {
    onPointerDown: (event: React.PointerEvent) => {
      if (event.button) return
      const at = place(event)
      held.current = { ...at, dx: 0, dy: 0, tx: 0, ty: 0, vx: 0, vy: 0, sx: at.x, sy: at.y, at: event.timeStamp, id: event.pointerId, moved: false }
      on.down?.(held.current, event)
    },
    onPointerMove: (event: React.PointerEvent) => {
      const drag = held.current
      if (!drag || drag.id !== event.pointerId) return
      const at = place(event)
      const dt = Math.max(1, event.timeStamp - drag.at) / 1000
      drag.dx = at.x - drag.x
      drag.dy = at.y - drag.y
      drag.vx = drag.vx * 0.5 + (drag.dx / dt) * 0.5
      drag.vy = drag.vy * 0.5 + (drag.dy / dt) * 0.5
      Object.assign(drag, at, { tx: at.x - drag.sx, ty: at.y - drag.sy, at: event.timeStamp })
      if (!drag.moved && Math.hypot(drag.tx, drag.ty) > 5) {
        drag.moved = true
        event.currentTarget.setPointerCapture?.(event.pointerId)
      }
      on.move?.(drag, event)
    },
    onPointerUp: end,
    onPointerCancel: end,
  }
}

type Draw = (context: CanvasRenderingContext2D, width: number, height: number, dt: number, now: number) => void

// Draws a canvas as large as its box, in CSS px, on every frame it is seen.
function usePaint(ref: React.RefObject<HTMLCanvasElement | null>, draw: Draw) {
  useFrame(ref, (dt, now) => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio)
    if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    context.clearRect(0, 0, width, height)
    draw(context, width, height, dt, now)
  })
}

// An element's own size, kept up to date.
function useSize<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const watch = new ResizeObserver(() => setSize({ width: element.clientWidth, height: element.clientHeight }))
    watch.observe(element)
    return () => watch.disconnect()
  }, [])
  return [ref, size] as const
}

// A picture and what it shows.
type Picture = { src: string; name: string }

// Pictures for a canvas, each loaded once.
const loaded = new Map<string, HTMLImageElement>()
function loadPicture(src: string) {
  let picture = loaded.get(src)
  if (!picture) {
    picture = new Image()
    picture.src = src
    loaded.set(src, picture)
  }
  return picture
}
const isReady = (picture: HTMLImageElement) => picture.complete && picture.naturalWidth > 0

// Fills a box with a picture, as object-fit: cover does.
function drawCover(context: CanvasRenderingContext2D, picture: HTMLImageElement, x: number, y: number, width: number, height: number) {
  if (!isReady(picture)) return
  const scale = Math.max(width / picture.naturalWidth, height / picture.naturalHeight)
  const [w, h] = [width / scale, height / scale]
  context.drawImage(picture, (picture.naturalWidth - w) / 2, (picture.naturalHeight - h) / 2, w, h, x, y, width, height)
}

// A token's value where the element stands, for a canvas.
const readToken = (element: Element, name: string) => getComputedStyle(element).getPropertyValue(name).trim()
const isNight = (element: Element) => Boolean(element.closest(".dark"))

export { Spring, clamp, drawCover, isNight, isReady, lerp, loadPicture, prefersReducedMotion, readToken, toward, useDrag, useFrame, usePaint, useSize, wrap }
export type { Drag, Picture }
