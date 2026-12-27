"use client"

import * as React from "react"
import { cn } from "cn"

import { Spring, clamp, drawCover, loadPicture, prefersReducedMotion, toward, useDrag, usePaint, type Picture } from "@/components/ui/use-motion"

// Bending Compare: two pictures of one thing on either side of a line that
// gives as you pull it, like a cord, and springs straight when it stops. For
// a page that shows off the change; Image Compare is for judging it.
// The arrow keys move the line five hundredths, Home and End to an edge.
// Reduced motion: the line stays straight.

function BendingCompare({
  before,
  after,
  label = "Before and after",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // On the left, and on the right.
  before: Picture
  after: Picture
  label?: string
}) {
  const [value, setValue] = React.useState(50)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const line = React.useRef({ at: 0.5, to: 0.5, bow: new Spring(0, 260, 11) })
  const move = (to: number) => {
    line.current.to = clamp(to, 0.03, 0.97)
    setValue(Math.round(line.current.to * 100))
  }
  const drag = useDrag({ down: ({ x, w }) => move(x / w), move: ({ x, w }) => move(x / w) })
  usePaint(canvas, (c, w, h, dt) => {
    const it = line.current
    const still = prefersReducedMotion(c.canvas)
    const was = it.at
    it.at = toward(it.at, it.to, dt, 8)
    it.bow.to = clamp(((was - it.at) / Math.max(dt, 0.004)) * w * 0.05, -w * 0.18, w * 0.18)
    const bow = still ? 0 : it.bow.step(dt)
    const x = it.at * w
    const cord = () => {
      c.moveTo(x, 0)
      c.quadraticCurveTo(x + bow * 2, h / 2, x, h)
    }
    drawCover(c, loadPicture(before.src), 0, 0, w, h)
    c.save()
    c.beginPath()
    cord()
    c.lineTo(w, h)
    c.lineTo(w, 0)
    c.clip()
    drawCover(c, loadPicture(after.src), 0, 0, w, h)
    c.restore()
    c.strokeStyle = c.fillStyle = "#ffffff"
    c.lineWidth = 2
    c.beginPath()
    cord()
    c.stroke()
    c.beginPath()
    c.arc(x + bow, h / 2, 17, 0, 7)
    c.fill()
    c.strokeStyle = "#202020"
    c.lineWidth = 1.5
    c.lineCap = c.lineJoin = "round"
    c.beginPath()
    for (const side of [-1, 1]) {
      c.moveTo(x + bow + side * 4, h / 2 - 4)
      c.lineTo(x + bow + side * 8, h / 2)
      c.lineTo(x + bow + side * 4, h / 2 + 4)
    }
    c.stroke()
  })
  return (
    <div
      data-slot="bending-compare"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={`${before.name} ${value}%, ${after.name} ${100 - value}%`}
      onKeyDown={(event) => {
        const to = { ArrowRight: line.current.to + 0.05, ArrowLeft: line.current.to - 0.05, Home: 0, End: 1 }[event.key]
        if (to === undefined) return
        event.preventDefault()
        move(to)
      }}
      {...drag}
      className={cn("aspect-square w-full max-w-96 cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

export { BendingCompare }
