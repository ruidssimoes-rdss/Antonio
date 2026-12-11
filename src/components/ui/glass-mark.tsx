"use client"

import * as React from "react"

import { cn } from "cn"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Glass Mark: António's mark drawn in dots. Every pill is a few hundred dots
// on an even hex grid, in that pill's own grey. Move over it and the dots are
// pushed away from the pointer and spring home behind it; press and a
// shockwave throws them out, and they gather back into the mark. A moving
// dot is drawn a little long along its path, so a burst reads as a splash,
// not a scatter. With no pointer over it the mark rests; drift sends a slow
// stand-in across it to stir it gently. The geometry is the mark's own (five 8 by 20
// pills on a 24 box, each cut 1.2 clear of the one in front), so at rest it
// is the mark.
// Colours come from the theme's --logo-1 to --logo-5, read again on a theme
// change. Drawn on a 2D canvas. It fills its box and centres the mark in it;
// size sets the mark in px, or it takes about a third of the box.
// Motion: it moves only under the pointer, unless drift is on (then it moves
// from load, a named exception like the Orb). It pauses off screen and in a
// hidden tab. Reduced motion, or speed 0, draws the mark
// still and leaves the pointer alone. Until the canvas draws, the plain mark
// shows.

type GlassMarkProps = Omit<React.ComponentProps<"div">, "children"> & {
  // The mark's side in px. Left out, it takes 36 percent of the box's
  // shorter side.
  size?: number
  // Animation speed, 1 is the calm default; 0 holds it still.
  speed?: number
  // The pointer pushes the dots and a press scatters them.
  interactive?: boolean
  // With no pointer over it, a slow stand-in drifts across and stirs the
  // dots. Off by default: the mark rests until someone moves over it.
  drift?: boolean
  // Read by screen readers. Empty hides it from them.
  label?: string
}

const GAP = 1.2
const PILLS = [0, 4, 8, 12, 16]
// Dot spacing on the hex grid, in mark units (the mark is 24 across): about
// 3,200 dots in all.
const SPACING = 0.36
const RADIUS = SPACING * 0.34

// The plain mark, for the first paint.
function PlainMark({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={style}>
      <defs>
        {PILLS.slice(1).map((x, i) => (
          <mask key={x} id={`${id}-cut${i + 1}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
            <rect x="-2" y="-2" width="28" height="28" fill="white" />
            <rect x={PILLS[i] - GAP} y={2 - GAP} width={8 + 2 * GAP} height={20 + 2 * GAP} rx={4 + GAP} fill="black" />
          </mask>
        ))}
      </defs>
      {PILLS.map((x, i) => ({ x, i }))
        .reverse()
        .map(({ x, i }) => (
          <rect
            key={x}
            x={x}
            y={2}
            width={8}
            height={20}
            rx={4}
            mask={i ? `url(#${id}-cut${i})` : undefined}
            style={{ fill: `var(--logo-${i + 1})` }}
          />
        ))}
    </svg>
  )
}

// Distance to a pill, in mark units, negative inside.
const pillDistance = (i: number, x: number, y: number) =>
  Math.hypot(x - PILLS[i] - 4, y - Math.min(18, Math.max(6, y))) - 4

// Which pill a point belongs to, with each pill cut clear of the ones in
// front of it, or -1.
function owner(x: number, y: number) {
  for (let i = 0; i < 5; i++) {
    if (pillDistance(i, x, y) < 0) {
      for (let j = 0; j < i; j++) if (pillDistance(j, x, y) < GAP) return -1
      return i
    }
  }
  return -1
}

// One dot: its home and where it is, in mark units, and its pill.
type Dot = { pill: number; hx: number; hy: number; x: number; y: number; vx: number; vy: number }

// The dots on an even hex grid.
function homes(): Dot[] {
  const dots: Dot[] = []
  const row = (SPACING * Math.sqrt(3)) / 2
  for (let y = 2 + row / 2, r = 0; y < 22; y += row, r++) {
    for (let x = SPACING / 2 + (r % 2) * (SPACING / 2); x < 24; x += SPACING) {
      const pill = owner(x, y)
      if (pill >= 0) dots.push({ pill, hx: x, hy: y, x, y, vx: 0, vy: 0 })
    }
  }
  return dots
}

const finite = (value: number | undefined, fallback: number) =>
  value !== undefined && Number.isFinite(value) ? value : fallback

function GlassMark({ size, speed = 1, interactive = true, drift = false, label = "António", className, style, ...props }: GlassMarkProps) {
  const id = `gm${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  // The props the draw loop reads without restarting.
  const settings = React.useRef({ size, speed: finite(speed, 1), interactive, drift })
  React.useEffect(() => {
    settings.current = { size, speed: finite(speed, 1), interactive, drift }
  })
  const still = reduced || finite(speed, 1) <= 0
  // The box's shorter side, for the plain mark before the canvas draws.
  const [box, setBox] = React.useState(0)
  // Drawn: the canvas has painted, so the plain mark under it can go.
  const [drawn, setDrawn] = React.useState(false)

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const g = canvas?.getContext("2d")
    if (!root || !canvas || !g) return

    const dots = homes()
    let colours: string[] = []
    const readColours = () => {
      const css = getComputedStyle(root)
      colours = [1, 2, 3, 4, 5].map((i) => css.getPropertyValue(`--logo-${i}`).trim() || "currentColor")
    }
    readColours()

    let ratio = 1
    let width = 1
    let height = 1
    // px per mark unit, and where the mark's top left corner sits.
    let scale = 1
    let originX = 0
    let originY = 0
    // The real pointer, in mark units, or null.
    let hand: { x: number; y: number } | null = null
    let time = 0
    let frame = 0
    let last = 0
    let visible = true

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      const w = Math.max(1, Math.round(width * ratio))
      const h = Math.max(1, Math.round(height * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const side = Math.min(width, height)
      setBox(side)
      scale = (settings.current.size ?? side * 0.36) / 24
      originX = width / 2 - 12 * scale
      originY = height / 2 - 12 * scale
    }

    const draw = () => {
      g.setTransform(ratio, 0, 0, ratio, 0, 0)
      g.clearRect(0, 0, width, height)
      const r = RADIUS * scale
      // Back pill first, so the front one sits on top while dots fly.
      for (let pill = 4; pill >= 0; pill--) {
        g.fillStyle = colours[pill]
        g.beginPath()
        for (const d of dots) {
          if (d.pill !== pill) continue
          const x = originX + d.x * scale
          const y = originY + d.y * scale
          const sp = Math.hypot(d.vx, d.vy)
          if (sp < 0.03) {
            g.moveTo(x + r, y)
            g.arc(x, y, r, 0, Math.PI * 2)
          } else {
            // Long along its path, a little thin across it.
            const stretch = Math.min(2.6, 1 + sp)
            const turn = Math.atan2(d.vy, d.vx)
            g.moveTo(x + Math.cos(turn) * r * stretch, y + Math.sin(turn) * r * stretch)
            g.ellipse(x, y, r * stretch, r / Math.sqrt(stretch), turn, 0, Math.PI * 2)
          }
        }
        g.fill()
      }
      setDrawn(true)
    }

    // Each step: the push, then a spring home, damped per sixtieth of a
    // second so a dropped frame loses the same energy as the two it replaced.
    const step = (dt: number) => {
      const f = dt * 60
      const live = settings.current.interactive ? hand : null
      // Without a pointer, a slow stand-in drifts over the mark, if drift is on.
      const t = time * 0.45
      const push = live ?? (settings.current.drift ? { x: 12 + Math.sin(t * 1.3) * 8, y: 12 + Math.sin(t * 2.1) * 7 } : null)
      const reach = 7
      const strength = live ? 0.26 : 0.13
      const damp = Math.pow(0.84, f)
      for (const d of dots) {
        const dx = push ? d.x - push.x : 0
        const dy = push ? d.y - push.y : 0
        const dd = Math.hypot(dx, dy)
        if (push && dd < reach && dd > 0.001) {
          const k = (1 - dd / reach) ** 2 * strength * f
          d.vx += (dx / dd) * k
          d.vy += (dy / dd) * k
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.05 * f) * damp
        d.vy = (d.vy + (d.hy - d.y) * 0.05 * f) * damp
        d.x += d.vx * f
        d.y += d.vy * f
      }
    }

    const tick = (stamp: number) => {
      const dt = Math.min((stamp - (last || stamp)) / 1000, 0.05)
      last = stamp
      time += dt * settings.current.speed
      step(dt)
      draw()
      frame = requestAnimationFrame(tick)
    }

    const home = () => {
      for (const d of dots) {
        d.x = d.hx
        d.y = d.hy
        d.vx = 0
        d.vy = 0
      }
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (still) {
        home()
        return draw()
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    resize()
    draw()
    start()

    const sizeWatch = new ResizeObserver(() => {
      resize()
      draw()
    })
    sizeWatch.observe(canvas)

    const viewWatch = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
        start()
      },
      { rootMargin: "100px" }
    )
    viewWatch.observe(root)

    const refresh = () => {
      readColours()
      draw()
    }
    const themeWatch = new MutationObserver(refresh)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    const scheme = window.matchMedia("(prefers-color-scheme: dark)")
    scheme.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", start)

    // The pointer pushes the dots and a press throws them out; neither
    // blocks a scroll or a click.
    const toMark = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      return { x: (event.clientX - rect.left - originX) / scale, y: (event.clientY - rect.top - originY) / scale }
    }
    const onMove = (event: PointerEvent) => {
      if (still || !settings.current.interactive) return
      hand = toMark(event)
    }
    const onLeave = () => {
      hand = null
    }
    const onDown = (event: PointerEvent) => {
      if (still || !settings.current.interactive) return
      const at = toMark(event)
      for (const d of dots) {
        const dx = d.x - at.x
        const dy = d.y - at.y
        const dd = Math.hypot(dx, dy)
        if (dd > 16 || dd < 0.001) continue
        const k = (1 - dd / 16) * 3.1
        d.vx += (dx / dd) * k
        d.vy += (dy / dd) * k
      }
    }
    root.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      themeWatch.disconnect()
      scheme.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", start)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [still])

  const side = size ?? box * 0.36
  return (
    <div
      ref={rootRef}
      data-slot="glass-mark"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("relative flex items-center justify-center", className)}
      style={style}
      {...props}
    >
      <PlainMark id={id} className={cn("shrink-0", (drawn || !side) && "invisible")} style={{ width: side, height: side }} />
      <canvas ref={canvasRef} aria-hidden className={cn("absolute inset-0 size-full", !drawn && "invisible")} />
    </div>
  )
}

export { GlassMark }
