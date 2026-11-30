"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// The landing's full screen picture: three rock towers drawn only with
// vertical lines, ported from docs/landing/tre-cime-proto.html, the
// prototype Rui approved. Same maths, numbers and easing. Width is shade,
// snow is where a line stops, the sky draws nothing so the page shows
// through. The cells come from two PNGs in public/landing (see
// docs/landing/README.md).
const W = 1920 // canvas, CSS px
const H = 1020
const P = 3.2 // column pitch
const R = 2 // row step
const Q = [0, 0.14, 0.3, 0.48, 0.66, 0.84] // quantised line widths, as a share of P
const MIX = 0.55 // the photo's darkness against the light's shade
const AMP = 2.2 // normals amplified at load
const TORCH = 170 // the pointer's torch radius, canvas px
const ROCK = 128
const CLEAR = 24 // lines thin to nothing this far round the wordmark, screen px
const SOFT = 32 // then come back over this much

type Field = {
  cols: number
  rows: number
  dark: Float32Array // darkness from the photo, 0..1
  nx: Float32Array
  ny: Float32Array
  nz: Float32Array
  flag: Uint8Array
}

// Decodes a PNG into its RGBA bytes with an offscreen canvas.
function decode(src: string) {
  return new Promise<{ w: number; h: number; data: Uint8ClampedArray }>((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      const off = document.createElement("canvas")
      off.width = image.width
      off.height = image.height
      const c = off.getContext("2d")
      if (!c) return reject(new Error("no 2d context"))
      c.drawImage(image, 0, 0)
      resolve({ w: image.width, h: image.height, data: c.getImageData(0, 0, image.width, image.height).data })
    }
    image.onerror = reject
    image.src = src
  })
}

// Loaded once per visit, shared by every mount.
let fieldPromise: Promise<Field> | null = null
function loadField() {
  fieldPromise ??= Promise.all([decode("/landing/tre-cime-surface.png"), decode("/landing/tre-cime-flags.png")]).then(
    ([surface, flags]) => {
      const { w: cols, h: rows, data: a } = surface
      const b = flags.data
      const n = cols * rows
      const dark = new Float32Array(n)
      const nx = new Float32Array(n)
      const ny = new Float32Array(n)
      const nz = new Float32Array(n)
      const flag = new Uint8Array(n)
      for (let i = 0; i < n; i++) {
        dark[i] = a[i * 4] / 255
        const x = (a[i * 4 + 1] / 255) * 2 - 1
        const y = (a[i * 4 + 2] / 255) * 2 - 1
        const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
        const ax = x * AMP
        const ay = y * AMP
        const m = Math.hypot(ax, ay, z) || 1
        nx[i] = ax / m
        ny[i] = ay / m
        nz[i] = z / m
        flag[i] = b[i * 4]
      }
      return { cols, rows, dark, nx, ny, nz, flag }
    }
  )
  return fieldPromise
}

// The prototype's 1D value noise, for the mist.
function hash(k: number) {
  let a = Math.imul(k, 374761393)
  a = Math.imul(a ^ (a >>> 13), 1274126177)
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296
}
function n1(x: number) {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  const h = hash(i)
  return h + (hash(i + 1) - h) * u
}

// The mist band, per row: a bell near 0.8 of the height.
let fogRows: Float64Array | null = null
function fogOf(rows: number) {
  if (fogRows?.length !== rows) {
    fogRows = new Float64Array(rows)
    for (let r = 0; r < rows; r++) fogRows[r] = Math.exp(-(((r / rows - 0.8) / 0.06) ** 2))
  }
  return fogRows
}

// What changes from frame to frame.
type State = {
  lightT: number
  lightGoal: number | null
  frozen: number | null // ?light=, development only: light held, no mist
  tx: number // the torch, eased toward the pointer
  ty: number
  px: number
  py: number
  glow: number
  glowGoal: number
}

// The wordmark's box in canvas px, and how many canvas px one screen px is.
type Clear = { x0: number; y0: number; x1: number; y1: number; perPx: number } | null

function draw(
  ctx: CanvasRenderingContext2D,
  f: Field,
  s: State,
  t: number,
  mist: boolean,
  ink: string,
  thin: number,
  clear: Clear
) {
  const { cols, rows, dark, nx, ny, nz, flag } = f
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = ink
  const swing = s.frozen ?? (s.lightGoal === null ? 0.75 * Math.sin(t / 11000) : s.lightGoal)
  s.lightT = s.frozen ?? s.lightT + (swing - s.lightT) * 0.08
  if (s.tx < -999) {
    s.tx = s.px
    s.ty = s.py
  }
  s.tx += (s.px - s.tx) * 0.12
  s.ty += (s.py - s.ty) * 0.12
  s.glow += (s.glowGoal - s.glow) * 0.08
  let lx = Math.sin(s.lightT) * 0.85
  let ly = -0.35
  let lz = 0.55
  const lm = Math.hypot(lx, ly, lz)
  lx /= lm
  ly /= lm
  lz /= lm
  const fog = fogOf(rows)
  const torch = 0.22 * s.glow
  const torchOn = torch > 1e-4
  const twoSigma2 = 2 * TORCH * TORCH
  const reach = TORCH * 4 // beyond 4 radii the torch is under 0.0001 of a tone
  const soft = clear ? SOFT * clear.perPx : 0
  for (let c = 0; c < cols; c++) {
    const x = c * P
    const u = c / cols
    const mk = mist ? Math.max(0, Math.min(1, (n1(u * 2.4 * 8 + t * 0.00028) * 0.6 + n1(u * 19 - t * 0.0002 + 40) * 0.4 - 0.42) / 0.3)) : 0
    const ddx = x - s.tx
    const lit = torchOn && Math.abs(ddx) < reach
    // How far this column is from the wordmark's box, across.
    const cx = clear ? Math.max(clear.x0 - x, 0, x - clear.x1) : Infinity
    const near = cx < soft
    let runW = -1
    let runY = 0
    for (let r = 0; r < rows; r++) {
      const k = r * cols + c
      let w = 0
      if (flag[k] === ROCK) {
        const lam = Math.max(0, nx[k] * lx + ny[k] * ly + nz[k] * lz)
        let tone = Math.min(1, Math.max(0, MIX * dark[k] * 1.15 + (1 - MIX) * (0.62 * (1.3 - 0.95 * lam))))
        if (lit) {
          const ddy = r * R - s.ty
          tone = Math.max(0, tone - torch * Math.exp(-(ddx * ddx + ddy * ddy) / twoSigma2))
        }
        if (mk > 0) {
          const g = fog[r] * mk
          tone = tone * (1 - 0.8 * g) + 0.06 * g
        }
        w = Q[Math.min(5, Math.round(tone * 5.6))] * P * thin
        if (near && clear) {
          const d = Math.hypot(cx, Math.max(clear.y0 - r * R, 0, r * R - clear.y1))
          if (d < soft) {
            const e = d / soft
            w *= e * e * (3 - 2 * e)
          }
        }
      }
      if (w !== runW) {
        if (runW > 0) ctx.fillRect(x, runY, runW, r * R - runY)
        runW = w
        runY = r * R
      }
    }
    if (runW > 0) ctx.fillRect(x, runY, runW, H - runY)
  }
}

// The landing's field: a fixed canvas that covers the window (scaled to
// cover, anchored at the bottom centre, so the tallest summit stays on the
// window's centre line at every shape). About 30 frames a second, paused
// while the tab is hidden. The light swings slowly by itself; the pointer
// steers it and lights a torch round itself, eased. Day ink --foreground,
// Night ink antonio 600 with lines at 0.62 width. Lines thin to nothing round
// the element marked data-field-clear (the wordmark). Reduced motion: one
// still frame, no torch, no mist drift, no swing.
function MountainField() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduce = prefersReducedMotion(canvas)

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const held =
      process.env.NODE_ENV === "development" ? new URLSearchParams(window.location.search).get("light") : null
    const frozen = held !== null && Number.isFinite(Number(held)) ? Number(held) : null
    const s: State = {
      lightT: 0,
      lightGoal: null,
      frozen,
      tx: -9999,
      ty: -9999,
      px: -9999,
      py: -9999,
      glow: 0,
      glowGoal: 0,
    }
    let field: Field | null = null
    let ink = ""
    let thin = 1
    let clear: Clear = null
    let scale = 1
    let offX = 0
    let offY = 0
    let frame = 0
    let last = 0
    let alive = true

    const readTheme = () => {
      ink = getComputedStyle(canvas).color
      thin = document.documentElement.classList.contains("dark") ? 0.62 : 1
    }
    const render = (t: number) => {
      if (field) draw(ctx, field, s, reduce ? 0 : t, !reduce && frozen === null, ink, thin, clear)
    }

    // The cover scale and offset, and the wordmark's box in canvas px.
    const measure = () => {
      const b = canvas.getBoundingClientRect()
      if (!b.width || !b.height) return
      scale = Math.max(b.width / W, b.height / H)
      offX = b.left + (b.width - W * scale) / 2
      offY = b.top + (b.height - H * scale)
      const mark = document.querySelector("[data-field-clear]")?.getBoundingClientRect()
      clear = mark
        ? {
            x0: (mark.left - CLEAR - offX) / scale,
            y0: (mark.top - CLEAR - offY) / scale,
            x1: (mark.right + CLEAR - offX) / scale,
            y1: (mark.bottom + CLEAR - offY) / scale,
            perPx: 1 / scale,
          }
        : null
      render(performance.now())
    }

    readTheme()
    const resize = new ResizeObserver(measure)
    resize.observe(canvas)
    const mark = document.querySelector("[data-field-clear]")
    if (mark) resize.observe(mark)

    // Day and Night: next-themes switches the class on <html>.
    const theme = new MutationObserver(() => {
      readTheme()
      render(performance.now())
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    const loop = (t: number) => {
      if (t - last > 33) {
        render(t)
        last = t
      }
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!frame && !document.hidden && !reduce) frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onMove = (e: PointerEvent) => {
      s.lightGoal = (e.clientX / window.innerWidth - 0.5) * 1.8
      s.px = (e.clientX - offX) / scale
      s.py = (e.clientY - offY) / scale
      s.glowGoal = 1
    }
    const onLeave = () => {
      s.lightGoal = null
      s.glowGoal = 0
    }
    // Out of the window, or a finger lifted.
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) onLeave()
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") onLeave()
    }

    loadField().then((f) => {
      if (!alive) return
      field = f
      measure()
      start()
    })
    if (!reduce) {
      document.addEventListener("visibilitychange", onVisibility)
      window.addEventListener("pointermove", onMove)
      document.addEventListener("pointerout", onOut)
      window.addEventListener("pointerup", onUp)
      window.addEventListener("pointercancel", onUp)
    }
    return () => {
      alive = false
      stop()
      resize.disconnect()
      theme.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerout", onOut)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="The Tre Cime, three rock towers, drawn in vertical lines"
      className="fixed inset-0 block size-full object-cover object-bottom text-foreground dark:text-(--antonio-600)"
    />
  )
}

export { MountainField }
