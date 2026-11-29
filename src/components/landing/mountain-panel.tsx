"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Ported from docs/landing/mountains-prototype.html, the range Rui picked.
// Same noise, layers, numbers, shading, snow, mist and light. Seed 21779,
// always, so the range looks the same on every visit.
const SEED = 21779
const P = 3.2 // column pitch, CSS px
const R = 2 // row step, CSS px
const Q = [0, 0.14, 0.3, 0.48, 0.66, 0.84] // quantised line widths, as a share of P

type Layer = {
  base: number
  amp: number
  f: number
  o: number
  tone: number
  relief: number
  zf: number
  zo: number
  env: (u: number) => number
}

type Field = {
  W: number
  H: number
  cols: number
  rows: number
  layer: Int8Array
  nx: Float32Array
  ny: Float32Array
  nz: Float32Array
  base: Float32Array
  snow: Uint8Array
  vpos: Float32Array
}

function rng(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// The noise table and layers depend only on the seed: built once.
const perm = new Float32Array(1024)
const random = rng(SEED)
for (let i = 0; i < 1024; i++) perm[i] = random()
const peak = 0.3 + random() * 0.4
const lean = random() < 0.5 ? -1 : 1

function hash(i: number, j: number) {
  let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return perm[(h ^ (h >>> 16)) & 1023]
}
const fade = (t: number) => t * t * (3 - 2 * t)
function n2(x: number, y: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = fade(x - xi)
  const v = fade(y - yi)
  const a = hash(xi, yi)
  const b = hash(xi + 1, yi)
  const c = hash(xi, yi + 1)
  const d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
function fbm(x: number, y: number, o: number) {
  let s = 0
  let a = 0.5
  let f = 1
  let n = 0
  for (let i = 0; i < o; i++) {
    s += a * n2(x * f, y * f)
    n += a
    a *= 0.5
    f *= 2.03
  }
  return s / n
}
function ridged(x: number, y: number, o: number) {
  let s = 0
  let a = 0.5
  let f = 1
  let n = 0
  for (let i = 0; i < o; i++) {
    const v = 1 - Math.abs(2 * n2(x * f, y * f) - 1)
    s += a * v * v
    n += a
    a *= 0.5
    f *= 2.1
  }
  return s / n
}

// Back to front: far range, the massif, foothills, the near slope.
const L: Layer[] = [
  { base: 0.47, amp: 0.17, f: 2.4, o: 5, tone: 0.3, relief: 28, zf: 5, zo: 4, env: (u) => 0.7 + 0.3 * n2(u * 3, 9) },
  {
    base: 0.66,
    amp: 0.46,
    f: 1.5,
    o: 6,
    tone: 0.62,
    relief: 70,
    zf: 5,
    zo: 4,
    env: (u) => 0.25 + 0.75 * Math.exp(-(((u - peak) / 0.3) ** 2)),
  },
  { base: 0.8, amp: 0.11, f: 2.8, o: 4, tone: 0.74, relief: 34, zf: 5, zo: 4, env: () => 1 },
  {
    base: 0.93,
    amp: 0.1,
    f: 0.9,
    o: 3,
    tone: 0.92,
    relief: 18,
    zf: 5,
    zo: 4,
    env: (u) => 0.6 + 0.4 * (lean > 0 ? u : 1 - u),
  },
]

// Everything that does not change per frame, per cell. Sampled in 0..1
// coordinates, so it fills any panel shape.
function build(W: number, H: number): Field {
  const cols = Math.ceil(W / P)
  const rows = Math.ceil(H / R)
  const n = cols * rows
  const layer = new Int8Array(n)
  const nx = new Float32Array(n)
  const ny = new Float32Array(n)
  const nz = new Float32Array(n)
  const base = new Float32Array(n)
  const snow = new Uint8Array(n)
  const vpos = new Float32Array(rows)
  for (let rr = 0; rr < rows; rr++) vpos[rr] = (rr * R) / H
  const top = L.map(() => new Float32Array(cols))
  for (let c = 0; c < cols; c++) {
    const u = (c * P) / W
    L.forEach((l, i) => {
      top[i][c] = l.base - l.amp * ridged(u * l.f + i * 11.7, i * 3.3, l.o) * l.env(u)
    })
  }
  const e = 0.004
  for (let c = 0; c < cols; c++) {
    const u = (c * P) / W
    const snowLine = 0.05 + 0.13 * fbm(u * 7, 3.3, 3)
    const haze = 0.015 + 0.04 * fbm(u * 9, 1.1, 3)
    for (let rr = 0; rr < rows; rr++) {
      const v = vpos[rr]
      const k = c * rows + rr
      let li = -1
      for (let i = L.length - 1; i >= 0; i--)
        if (v >= top[i][c]) {
          li = i
          break
        }
      layer[k] = li
      if (li < 0) {
        base[k] = 0.1 + 0.05 * v
        continue
      }
      const l = L[li]
      const z = (a: number, b: number) => fbm(a * l.zf + li * 7.3, b * l.zf + li * 3.1, l.zo)
      const dx = (z(u + e, v) - z(u - e, v)) * l.relief
      const dy = (z(u, v + e) - z(u, v - e)) * l.relief
      const m = Math.hypot(dx, dy, 1)
      nx[k] = -dx / m
      ny[k] = -dy / m
      nz[k] = 1 / m
      base[k] = l.tone
      const d = v - top[li][c]
      if ((li === 1 && d < snowLine && nz[k] > 0.55) || (li === 0 && d < haze)) snow[k] = 1
    }
  }
  return { W, H, cols, rows, layer, nx, ny, nz, base, snow, vpos }
}

// One frame. lightT is the eased light angle, returned for the next frame.
function draw(
  ctx: CanvasRenderingContext2D,
  f: Field,
  t: number,
  lightT: number,
  lightGoal: number | null,
  ink: string,
  thin: number,
) {
  const { W, H, cols, rows, layer, nx, ny, nz, base, snow, vpos } = f
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = ink
  const swing = lightGoal === null ? 0.75 * Math.sin(t / 11000) : lightGoal
  lightT += (swing - lightT) * 0.04
  let lx = Math.sin(lightT) * 0.85
  let ly = -0.35
  let lz = 0.55
  const lm = Math.hypot(lx, ly, lz)
  lx /= lm
  ly /= lm
  lz /= lm
  for (let c = 0; c < cols; c++) {
    const u = (c * P) / W
    const x = c * P
    const mist = fbm(u * 2.4 + t * 0.000035, 5.5, 3)
    const mk = Math.max(0, Math.min(1, (mist - 0.42) / 0.3))
    let runW = -1
    let runY = 0
    for (let rr = 0; rr < rows; rr++) {
      const k = c * rows + rr
      const v = vpos[rr]
      const li = layer[k]
      let tone: number
      if (li < 0) tone = base[k]
      else if (snow[k]) tone = 0
      else {
        const lam = Math.max(0, nx[k] * lx + ny[k] * ly + nz[k] * lz)
        tone = Math.min(1, base[k] * (1.3 - 0.95 * lam))
        if (li < 3) {
          const fog = Math.exp(-(((v - 0.76) / 0.055) ** 2)) * mk
          tone = tone * (1 - 0.8 * fog) + 0.06 * fog
        }
      }
      const w = Q[Math.min(5, Math.round(tone * 5.6))] * P * thin
      if (w !== runW) {
        if (runW > 0) ctx.fillRect(x, runY, runW, rr * R - runY)
        runW = w
        runY = rr * R
      }
    }
    if (runW > 0) ctx.fillRect(x, runY, runW, H - runY)
  }
  return lightT
}

// The landing's right panel: one tall panel, a mountain range drawn only
// with vertical lines. The light swings slowly, mist drifts, the pointer
// steers the light. Night uses a softer ink and lines at 0.62 width.
function MountainPanel() {
  const panelRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const panel = panelRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!panel || !canvas || !ctx) return
    const reduce = prefersReducedMotion(panel)

    let field: Field | null = null
    let lightT = 0
    let lightGoal: number | null = null
    let frame = 0
    let last = 0
    let ink = ""
    let thin = 1

    const readTheme = () => {
      ink = getComputedStyle(canvas).color
      thin = document.documentElement.classList.contains("dark") ? 0.62 : 1
    }
    const render = (t: number) => {
      if (field) lightT = draw(ctx, field, t, lightT, lightGoal, ink, thin)
    }

    const size = () => {
      const b = panel.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const W = Math.round(b.width)
      const H = Math.round(b.height)
      if (!W || !H) return
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!field || field.W !== W || field.H !== H) field = build(W, H)
      render(performance.now())
    }

    readTheme()
    const resize = new ResizeObserver(size)
    resize.observe(panel)

    // Day and Night: next-themes switches the class on <html>.
    const theme = new MutationObserver(() => {
      readTheme()
      render(performance.now())
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    if (reduce) {
      return () => {
        resize.disconnect()
        theme.disconnect()
      }
    }

    // About 30 frames a second, paused while the tab is hidden.
    const loop = (t: number) => {
      if (t - last > 33) {
        render(t)
        last = t
      }
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onMove = (e: PointerEvent) => {
      const b = panel.getBoundingClientRect()
      lightGoal = ((e.clientX - b.left) / b.width - 0.5) * 1.8
    }
    const onLeave = () => {
      lightGoal = null
    }

    start()
    document.addEventListener("visibilitychange", onVisibility)
    panel.addEventListener("pointermove", onMove)
    panel.addEventListener("pointerleave", onLeave)
    return () => {
      stop()
      resize.disconnect()
      theme.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      panel.removeEventListener("pointermove", onMove)
      panel.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  // From lg: fixed to the right edge, 12px in, full height, the --field width
  // (set on the landing). Below lg: under the text, full width, in the shape
  // it has on a 1920 by 1080 window (about 7 wide to 10 tall). Day ground
  // --secondary, Night --card; ink --foreground, Night antonio 600.
  return (
    <div
      ref={panelRef}
      className="relative z-20 mx-6 mb-8 aspect-[7/10] overflow-hidden rounded-2xl border border-border bg-secondary sm:mx-10 sm:mb-10 lg:fixed lg:top-3 lg:right-3 lg:m-0 lg:aspect-auto lg:h-[calc(100dvh-24px)] lg:w-[calc(var(--field)-24px)] dark:bg-card"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A mountain range drawn in vertical lines"
        className="absolute inset-0 block size-full text-foreground dark:text-[var(--antonio-600)]"
      />
    </div>
  )
}

export { MountainPanel }
