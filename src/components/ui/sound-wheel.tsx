"use client"

import * as React from "react"
import { cn } from "cn"

import { sounds, type SoundName } from "@/components/ui/sounds"
import { Spring, clamp, prefersReducedMotion, readToken, useDrag, useFrame, usePaint } from "@/components/ui/use-motion"
import { playSound } from "@/components/ui/use-sounds"

// Sound Wheel: the sounds as a wheel to turn, for picking one in settings.
// Each plays as it comes to the middle, and the rings beside it shake in its
// own way. Drag it, press a name, or use the arrow keys; Enter plays it
// again. value is the one picked.
// Reduced motion: the names step instead of turning and the rings rest.

const apart = 46
const every = Object.keys(sounds) as SoundName[]

function SoundWheel({
  value,
  onValueChange,
  names = every,
  label = "Sound",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value: SoundName
  onValueChange?: (name: SoundName) => void
  names?: SoundName[]
  label?: string
}) {
  const at = Math.max(0, names.indexOf(value))
  const wheel = React.useRef(new Spring(at, 170, 22))
  const held = React.useRef(false)
  const last = React.useRef(at)
  const ripples = React.useRef<number[]>([])
  const list = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const id = React.useId()
  const play = (index: number) => {
    playSound(names[index])
    ripples.current.push(0)
  }

  useFrame(list, (dt) => {
    if (!held.current) {
      if (prefersReducedMotion(list.current)) wheel.current.jump(wheel.current.to)
      wheel.current.step(dt)
    }
    const near = clamp(Math.round(wheel.current.x), 0, names.length - 1)
    if (near !== last.current) {
      last.current = near
      onValueChange?.(names[near])
      play(near)
    }
    list.current?.querySelectorAll<HTMLElement>("[role=option]").forEach((option, i) => {
      const away = i - wheel.current.x
      const angle = away * 0.17
      option.style.transform = `translate(${(1 - Math.cos(angle)) * -260}px, ${Math.sin(angle) * 260}px) rotate(${angle * 20}deg) scale(${1 - Math.min(0.35, Math.abs(away) * 0.1)})`
      option.style.opacity = String(clamp(1 - Math.abs(away) * 0.27, 0, 1))
    })
  })

  usePaint(canvas, (c, w, h, dt, now) => {
    ripples.current = ripples.current.map((ripple) => ripple + dt * 1.4).filter((ripple) => ripple < 1)
    const newest = ripples.current.at(-1)
    const hit = newest === undefined || prefersReducedMotion(c.canvas) ? 0 : 1 - newest
    c.strokeStyle = readToken(c.canvas, "--foreground")
    c.lineWidth = 1.2
    for (let k = 1; k <= 11; k++) {
      const q = k / 11
      const shake = hit * hit * 9 * Math.sin(q * 9 - now * 26) * q
      c.globalAlpha = 0.2 + 0.8 * (1 - q) + hit * 0.2
      c.beginPath()
      for (let a = 0; a <= 64; a++) {
        const turn = (a / 64) * Math.PI * 2
        const r = w * 0.45 * q + shake * Math.sin(turn * (3 + (last.current % 5)) + k * 0.4)
        c.lineTo(w / 2 + Math.cos(turn) * r, h / 2 + Math.sin(turn) * r)
      }
      c.closePath()
      c.stroke()
    }
  })

  const drag = useDrag({
    down: () => {
      held.current = true
    },
    move: ({ dy }) => {
      wheel.current.x = clamp(wheel.current.x - dy / apart, -0.4, names.length - 0.6)
    },
    up: ({ vy }, moved, event) => {
      held.current = false
      if (moved) {
        wheel.current.to = clamp(Math.round(wheel.current.x - vy * 0.0025), 0, names.length - 1)
        return
      }
      const option = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-index]")
      if (!option) return
      const index = Number(option.dataset.index)
      if (index === last.current) play(index)
      wheel.current.to = index
    },
  })

  return (
    <div data-slot="sound-wheel" {...drag} className={cn("relative flex h-96 w-full cursor-grab touch-none items-center overflow-hidden select-none active:cursor-grabbing", className)} {...props}>
      <canvas ref={canvas} aria-hidden="true" className="absolute left-4 size-40 sm:size-56" />
      <div
        ref={list}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`${id}${value}`}
        tabIndex={0}
        onKeyDown={(event) => {
          const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]
          if (by) {
            event.preventDefault()
            wheel.current.to = clamp(last.current + by, 0, names.length - 1)
          }
          if (event.key === "Enter") play(last.current)
        }}
        className="absolute top-1/2 left-1/2 h-10 w-40 -translate-y-1/2 rounded-lg pl-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {names.map((name, i) => (
          <div key={name} id={`${id}${name}`} data-index={i} role="option" aria-selected={name === value} className="absolute top-0 flex h-10 origin-left items-center text-heading whitespace-nowrap capitalize">
            {name}
          </div>
        ))}
      </div>
    </div>
  )
}

export { SoundWheel }
