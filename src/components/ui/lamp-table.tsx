"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, drawCover, lerp, loadPicture, toward, useDrag, usePaint, wrap, type Picture } from "@/components/ui/use-motion"

// Lamp Table: pictures laid out on a dark table that never ends, under one
// lamp that follows the pointer. Throw the table and it slides on; press a
// picture and it is lifted off to look at. The pictures repeat.
// The arrow keys slide the table, Enter lifts the picture under the lamp and
// Escape puts it back. Reduced motion: nothing slides on by itself.

const size = 132
const gap = 10

function LampTable({ pictures, label = "A table of pictures", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const table = React.useRef({ x: 40, y: 30, vx: 0, vy: 0 })
  const lamp = React.useRef({ x: 170, y: 200, tx: 170, ty: 200 })
  const lifted = React.useRef<{ i: number; j: number; up: number; to: number } | null>(null)
  const [name, setName] = React.useState("")
  const one = (i: number, j: number) => pictures[wrap(i * 5 + j * 7, pictures.length)]

  const press = (x: number, y: number) => {
    if (lifted.current?.to) {
      lifted.current.to = 0
      setName("")
      return
    }
    const i = Math.floor((x - table.current.x) / size)
    const j = Math.floor((y - table.current.y) / size)
    lifted.current = { i, j, up: 0, to: 1 }
    table.current.vx = table.current.vy = 0
    setName(one(i, j).name)
  }
  const drag = useDrag({
    move: ({ dx, dy, x, y }) => {
      if (lifted.current?.to) return
      table.current.x += dx
      table.current.y += dy
      Object.assign(lamp.current, { tx: x, ty: y })
    },
    up: ({ x, y, vx, vy }, moved) => {
      if (!moved) press(x, y)
      else if (!lifted.current?.to) Object.assign(table.current, { vx, vy })
    },
  })
  usePaint(canvas, (c, w, h, dt) => {
    const it = table.current
    const light = lamp.current
    const held = lifted.current
    it.x += it.vx * dt
    it.y += it.vy * dt
    it.vx = toward(it.vx, 0, dt, 2.8)
    it.vy = toward(it.vy, 0, dt, 2.8)
    light.x = toward(light.x, light.tx, dt, 6)
    light.y = toward(light.y, light.ty, dt, 6)
    if (held) {
      held.up = toward(held.up, held.to, dt, 9)
      if (!held.to && held.up < 0.004) lifted.current = null
    }
    const lay = (picture: Picture, x: number, y: number, side: number, round: number) => {
      c.save()
      c.beginPath()
      c.roundRect(x, y, side, side, round)
      c.clip()
      drawCover(c, loadPicture(picture.src), x, y, side, side)
      c.restore()
    }
    for (let j = Math.floor(-it.y / size); j * size + it.y < h; j++)
      for (let i = Math.floor(-it.x / size); i * size + it.x < w; i++) if (held?.i !== i || held.j !== j) lay(one(i, j), it.x + i * size, it.y + j * size, size - gap, 8)
    const dark = c.createRadialGradient(light.x, light.y, 40, light.x, light.y, Math.max(260, w * 0.45))
    dark.addColorStop(0, "rgba(22,22,22,0)")
    dark.addColorStop(1, "rgba(22,22,22,.9)")
    c.fillStyle = dark
    c.fillRect(0, 0, w, h)
    if (!held) return
    c.fillStyle = `rgba(22,22,22,${held.up * 0.75})`
    c.fillRect(0, 0, w, h)
    const large = Math.min(w, h) * 0.7
    lay(one(held.i, held.j), lerp(it.x + held.i * size, (w - large) / 2, held.up), lerp(it.y + held.j * size, (h - large) / 2 - 14, held.up), lerp(size - gap, large, held.up), 8 + held.up * 6)
  })
  return (
    <div
      data-slot="lamp-table"
      role="application"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        const by = { ArrowRight: [-1, 0], ArrowLeft: [1, 0], ArrowDown: [0, -1], ArrowUp: [0, 1] }[event.key]
        const box = event.currentTarget.getBoundingClientRect()
        if (by) {
          event.preventDefault()
          Object.assign(table.current, { vx: by[0] * 360, vy: by[1] * 360 })
          Object.assign(lamp.current, { tx: box.width / 2, ty: box.height / 2 })
        }
        if (event.key === "Enter") press(clamp(lamp.current.tx, 0, box.width), clamp(lamp.current.ty, 0, box.height))
        if (event.key === "Escape" && lifted.current?.to) press(0, 0)
      }}
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        Object.assign(lamp.current, { tx: event.clientX - box.left, ty: event.clientY - box.top })
      }}
      {...drag}
      className={cn("dark relative h-120 w-full cursor-grab touch-none overflow-hidden bg-card text-foreground outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
      <p key={name} aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-body animate-in fade-in-0 duration-move">
        {name}
      </p>
    </div>
  )
}

export { LampTable }
