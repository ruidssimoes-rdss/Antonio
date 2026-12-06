"use client"

import * as React from "react"
import { cn } from "cn"

import { Orb } from "@/components/ui/orb"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Pulse: what an assistant is doing right now. Inline beside streaming
// text, in a Prompt Box, or at avatar size. Unlike the Orb, which is only
// decoration, Pulse always says a state.
// From 48px up it is the Orb wrapped in air: a few thousand dots that the
// Orb's breathing pushes outward, the air close in following at once and
// the air further out a beat later, so each breath rolls out as a ripple.
// When the assistant is busy the air pulls in to a tight bright band; at
// rest it lets go and drifts up into a loose haze. Below 48px there is no
// room for air, so it is a ball of dots: every dot the same size, on or
// faint, the light on the surface setting how many are on.
// Each state moves the dots with its own waves; their slopes tip the
// surface toward or away from the light, so the dots flip and the waves
// read as light running over it. The dots are a plain 2D canvas; only the
// Orb inside the large size uses the GPU, so keep large ones to a few per
// screen. Small ones are cheap.
// Colour: the text colour it sits in (currentColor), and the danger token
// (--destructive) for error. Re-read when the theme changes.
// Motion: one loop, its steps measured in seconds so 60Hz and 120Hz screens
// look the same. States blend into each other, never snap. It parks itself
// off screen, in a hidden tab, when paused or at speed 0. Reduced motion
// draws one still frame for each state. The Orb inside follows speed and
// paused too, and the air reads the Orb's outline on the same clock.
// A screen reader hears the label, and hears it again when the state changes.

type PulseState = "idle" | "listening" | "thinking" | "searching" | "speaking" | "done" | "error"

const pulseStates: PulseState[] = ["idle", "listening", "thinking", "searching", "speaking", "done", "error"]

const pulseLabels: Record<PulseState, string> = {
  idle: "Ready",
  listening: "Listening",
  thinking: "Thinking",
  searching: "Searching",
  speaking: "Speaking",
  done: "Done",
  error: "Something went wrong",
}

const pulseSizes = { sm: 20, md: 28, lg: 64 } as const

type PulseProps = Omit<React.ComponentProps<"span">, "children"> & {
  state?: PulseState
  // sm 20px beside 13px text, md 28px for a row, lg 64px as an avatar, or px.
  size?: keyof typeof pulseSizes | number
  // 1 is the calm default; 0 holds it still.
  speed?: number
  paused?: boolean
  // Voice level, 0 to 1, for listening and speaking. Left out, a gentle made
  // up cadence stands in.
  level?: number
  // What a screen reader hears. Defaults to the state in plain words.
  label?: string
  // Answers a press: a click, Enter or Space wobbles it like jelly from the
  // side that was pressed and throws off a spray of dots, then it settles
  // back into its state.
  pressable?: boolean
}

// The press: how far the outline moves (share of its radius), how fast it
// wobbles (per second), how long the wobble lasts (time constant, seconds),
// how much of it leans toward the pressed side (0 all round, 1 one side),
// and how many dots fly off, how fast (share of the size per second) and
// how widely (radians).
const feel = { amp: 0.17, rate: 2.2, fade: 0.48, lean: 1, dots: 22, throw: 0.55, spread: 1.9 }

type Poke = { at: number; angle: number }
type Spark = { at: number; angle: number; speed: number; from: number }

// From this size up, the Orb in its air; below, the ball of dots.
const airFrom = 48
// How much of the box the Orb fills, leaving room for the air around it.
const orbSize = 0.8

// What each state asks of the surface; the ball eases toward it.
//   crease: depth of the creases that travel across it   second: a second
//   crease half a lap behind   sweep: one tight crease swinging side to side
//   rings: fine rings from the middle with the voice   breath: grows with
//   each phrase   danger: the danger colour and the break   spin: how fast
//   the ball turns   travel: how fast creases cross it
type Mix = { crease: number; second: number; sweep: number; rings: number; breath: number; danger: number; spin: number; travel: number }

const mixes: Record<PulseState, Mix> = {
  idle: { crease: 0.55, second: 0, sweep: 0, rings: 0, breath: 0, danger: 0, spin: 0.14, travel: 0.32 },
  listening: { crease: 0.12, second: 0, sweep: 0, rings: 1, breath: 0, danger: 0, spin: 0.08, travel: 0.3 },
  thinking: { crease: 1, second: 1, sweep: 0, rings: 0, breath: 0, danger: 0, spin: 0.24, travel: 0.8 },
  searching: { crease: 0.95, second: 0, sweep: 1, rings: 0, breath: 0, danger: 0, spin: 0.12, travel: 0.5 },
  speaking: { crease: 0.45, second: 0, sweep: 0, rings: 0, breath: 1, danger: 0, spin: 0.12, travel: 0.55 },
  done: { crease: 0, second: 0, sweep: 0, rings: 0, breath: 0, danger: 0, spin: 0.04, travel: 0.3 },
  error: { crease: 0, second: 0, sweep: 0, rings: 0, breath: 0, danger: 1, spin: 0, travel: 0.3 },
}

const mixKeys = Object.keys(mixes.idle) as (keyof Mix)[]

const finite = (value: number | undefined, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

// The ball's radius, as a share of its box.
const ballRadius = 0.43
// Light from the upper left, mostly in front.
const light = (() => {
  const v = [-0.36, -0.5, 0.79]
  const length = Math.hypot(v[0], v[1], v[2])
  return v.map((part) => part / length)
})()

const gapFor = (size: number) => (size <= 32 ? 1.2 : 2)

// How many points: enough to keep a set gap between dots on the surface.
// Small balls get a tighter gap, so they still read as a surface at 20px.
const pointsFor = (size: number) => {
  const gap = gapFor(size)
  const radius = size * ballRadius
  return Math.round(clamp((4 * Math.PI * radius * radius) / (gap * gap), 200, 7000))
}


// 8 by 8 ordered dither thresholds, 0 to 1, built up from 2 by 2.
const order8 = (() => {
  let matrix = [0]
  for (let n = 1; n < 8; n *= 2) {
    const next = new Array<number>(4 * n * n)
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const value = matrix[y * n + x] * 4
        next[y * 2 * n + x] = value
        next[y * 2 * n + x + n] = value + 2
        next[(y + n) * 2 * n + x] = value + 3
        next[(y + n) * 2 * n + x + n] = value + 1
      }
    }
    matrix = next
  }
  return matrix.map((value) => (value + 0.5) / 64)
})()

// Points spread evenly over the sphere (a golden angle spiral). Each point's
// switch-on threshold comes from an ordered dither laid over the sphere's
// own latitude and longitude, so neighbours never share a threshold and the
// tone stays even as the ball turns.
function spherePoints(count: number) {
  const points = new Float32Array(count * 4)
  const bands = Math.max(8, Math.round(Math.sqrt(count)))
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count
    const ring = Math.sqrt(1 - y * y)
    const angle = i * 2.399963229728653
    const x = ring * Math.cos(angle)
    const z = ring * Math.sin(angle)
    const column = Math.floor(((Math.atan2(z, x) + Math.PI) / (2 * Math.PI)) * bands * 2)
    const row = Math.floor(((Math.asin(y) + Math.PI / 2) / Math.PI) * bands)
    points[i * 4] = x
    points[i * 4 + 1] = y
    points[i * 4 + 2] = z
    points[i * 4 + 3] = 0.04 + 0.92 * order8[(row & 7) * 8 + (column & 7)]
  }
  return points
}

// Any CSS colour, as 0 to 255 channels, through a 1px canvas.
function colourReader() {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  return (value: string): [number, number, number] => {
    if (!probe || !value) return [128, 128, 128]
    probe.clearRect(0, 0, 1, 1)
    // An unreadable value leaves the probe clear, and mid grey stands in.
    probe.fillStyle = "transparent"
    probe.fillStyle = value.trim()
    probe.fillRect(0, 0, 1, 1)
    const [r = 0, g = 0, b = 0, a = 0] = probe.getImageData(0, 0, 1, 1).data
    return a === 0 ? [128, 128, 128] : [r, g, b]
  }
}

// Made up voice: listening wanders; speaking comes in phrases with pauses.
function madeUpLevel(state: PulseState, time: number) {
  if (state === "listening") return clamp(0.5 + 0.5 * Math.sin(time * 6.7) * Math.sin(time * 2.3 + 0.7), 0, 1)
  const phrase = time % 3
  const inPhrase = phrase < 2.2 ? Math.sin((Math.PI * phrase) / 2.2) ** 0.5 : 0
  return inPhrase * (0.45 + 0.55 * Math.max(0, Math.sin(time * 5.4)))
}

// The Orb's own outline noise, run on the CPU so the air can follow it.
function orbHash(x: number, y: number, z: number): [number, number, number] {
  let a = (x * 0.1031) % 1
  let b = (y * 0.11369) % 1
  let c = (z * 0.13787) % 1
  a = a < 0 ? a + 1 : a
  b = b < 0 ? b + 1 : b
  c = c < 0 ? c + 1 : c
  const d = a * (b + 19.19) + b * (a + 19.19) + c * (c + 19.19)
  a += d
  b += d
  c += d
  const f = (v: number) => v - Math.floor(v)
  return [-1 + 2 * f((a + b) * c), -1 + 2 * f((a + c) * b), -1 + 2 * f((b + c) * a)]
}
function orbNoise(px: number, py: number, pz: number) {
  const k1 = 1 / 3
  const k2 = 1 / 6
  const s = (px + py + pz) * k1
  const ix = Math.floor(px + s)
  const iy = Math.floor(py + s)
  const iz = Math.floor(pz + s)
  const t = (ix + iy + iz) * k2
  const x0 = px - (ix - t)
  const y0 = py - (iy - t)
  const z0 = pz - (iz - t)
  const ex = x0 - y0 >= 0 ? 1 : 0
  const ey = y0 - z0 >= 0 ? 1 : 0
  const ez = z0 - x0 >= 0 ? 1 : 0
  const i1 = [ex * (1 - ez), ey * (1 - ex), ez * (1 - ey)]
  const i2 = [1 - ez * (1 - ex), 1 - ex * (1 - ey), 1 - ey * (1 - ez)]
  const corners: [number, number, number, number, number, number][] = [
    [x0, y0, z0, ix, iy, iz],
    [x0 - i1[0] + k2, y0 - i1[1] + k2, z0 - i1[2] + k2, ix + i1[0], iy + i1[1], iz + i1[2]],
    [x0 - i2[0] + k1, y0 - i2[1] + k1, z0 - i2[2] + k1, ix + i2[0], iy + i2[1], iz + i2[2]],
    [x0 - 0.5, y0 - 0.5, z0 - 0.5, ix + 1, iy + 1, iz + 1],
  ]
  let sum = 0
  for (const [dx, dy, dz, cx, cy, cz] of corners) {
    const h = Math.max(0.6 - (dx * dx + dy * dy + dz * dz), 0)
    const [gx, gy, gz] = orbHash(cx, cy, cz)
    sum += h * h * h * h * (dx * gx + dy * gy + dz * gz)
  }
  return sum * 31.316
}
// The Orb's outline radius (share of half its box) in a screen direction.
function orbEdge(angle: number, size: number, time: number, rotation: number) {
  const dx = Math.cos(angle)
  const dy = Math.sin(angle)
  let radius = 0.55
  for (let step = 0; step < 2; step++) {
    const ux = (dx * radius) / size
    const uy = (dy * radius) / size
    const rx = Math.cos(rotation) * ux - Math.sin(rotation) * uy
    const ry = Math.sin(rotation) * ux + Math.cos(rotation) * uy
    const n = orbNoise(rx * 0.65, ry * 0.65, time * 0.5) * 0.5 + 0.5
    radius = (0.46 + 0.18 * n) * size
  }
  return radius
}

function Pulse({ state = "idle", size = "md", speed = 1, paused = false, level, label, pressable = false, className, style, onClick, onKeyDown, ...props }: PulseProps) {
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const orbRef = React.useRef<HTMLDivElement>(null)
  const pokeRef = React.useRef<(angle: number) => void>(() => {})
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const safeState: PulseState = pulseStates.includes(state) ? state : "idle"
  const px = clamp(typeof size === "number" ? finite(size, 28) : (pulseSizes[size] ?? 28), 8, 512)
  const air = px >= airFrom
  const latest = React.useRef({ state: safeState, speed, paused, level, reduced })
  const wakeRef = React.useRef<() => void>(() => {})

  // Announce changes, not the first state: role="img" alone is not re-read.
  const text = label ?? pulseLabels[safeState]
  const [spoken, setSpoken] = React.useState("")
  const firstText = React.useRef(text)
  React.useEffect(() => {
    if (text === firstText.current) return
    firstText.current = ""
    const id = setTimeout(() => setSpoken(text), 0)
    return () => clearTimeout(id)
  }, [text])

  React.useEffect(() => {
    latest.current = { state: safeState, speed, paused, level, reduced }
    wakeRef.current()
  })

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!root || !canvas || !context) return

    const toRgb = colourReader()
    let ink: [number, number, number] = [128, 128, 128]
    let danger: [number, number, number] = [200, 60, 60]
    const mix: Mix = { ...mixes[latest.current.state] }
    let time = 0
    // The Orb's own clock: it runs on speed alone, whatever the state.
    let orbClock = 0
    // Presses, on the Orb's clock, and the dots they threw.
    const pokes: Poke[] = []
    const sparks: Spark[] = []
    // How far the outline is pushed in a direction at a moment, as a share
    // of its radius: in first, then a wobble that dies away.
    const jelly = (angle: number, clock: number) => {
      let sum = 0
      for (const poke of pokes) {
        const since = clock - poke.at
        if (since <= 0 || since > feel.fade * 7) continue
        const wobble = -Math.sin(Math.PI * 2 * feel.rate * since) * Math.exp(-since / feel.fade)
        const facing = Math.cos(angle - poke.angle)
        const round = 0.55 + 0.45 * Math.cos(2 * (angle - poke.angle))
        const side = Math.max(0, facing) ** 2 * 1.5 - 0.15
        sum += feel.amp * wobble * (round * (1 - feel.lean) + side * feel.lean)
      }
      return sum
    }
    let turn = 0.4
    let travel = 0.6
    let frame = 0
    let last = 0
    let visible = true

    const ratio = Math.max(1, Math.min(3, finite(window.devicePixelRatio, 1)))
    canvas.width = Math.round(px * ratio)
    canvas.height = canvas.width
    const points = spherePoints(pointsFor(px))
    const count = points.length / 4
    // Dots are stamped straight into the pixels, edges softened by coverage:
    // thousands of tiny circles cost too much as canvas paths.
    const side = canvas.width
    const dot = Math.max(0.5, gapFor(px) * 0.27 * ratio)
    const lit = new Float32Array(side * side)
    const dim = new Float32Array(side * side)
    const image = context.createImageData(side, side)
    // Air: each dot turns at its own rate, low air a little faster than
    // high air, so the layers slide past each other. A second scrambled
    // number per dot splits the air into the band and the haze above it.
    const drift = new Float32Array(count)
    const share = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      drift[i] = 1.6 - 0.4 * ((Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453)) % 1)
      share[i] = Math.abs(Math.sin(i * 39.3467 + 11.135) * 24634.6345) % 1
    }
    const levels = 6
    const outline = Array.from({ length: levels }, () => new Float32Array(65))
    const behind = new Float32Array(side * side)
    const backImage = context.createImageData(side, side)
    const backLayer = document.createElement("canvas")
    backLayer.width = side
    backLayer.height = side
    const backContext = backLayer.getContext("2d")
    // The dots are stamped on their own layer, then laid over the glass.
    const layer = document.createElement("canvas")
    layer.width = side
    layer.height = side
    const layerContext = layer.getContext("2d")
    const stamp = (layer: Float32Array, cx: number, cy: number, strength = 1, grow = 1) => {
      const reach = dot * grow + 0.5
      const x0 = Math.max(0, Math.floor(cx - reach))
      const x1 = Math.min(side - 1, Math.ceil(cx + reach))
      const y0 = Math.max(0, Math.floor(cy - reach))
      const y1 = Math.min(side - 1, Math.ceil(cy + reach))
      for (let yy = y0; yy <= y1; yy++) {
        const dy = yy + 0.5 - cy
        for (let xx = x0; xx <= x1; xx++) {
          const dx = xx + 0.5 - cx
          const cover = reach - Math.sqrt(dx * dx + dy * dy)
          if (cover <= 0) continue
          const index = yy * side + xx
          const value = (cover > 1 ? 1 : cover) * strength
          if (value > layer[index]) layer[index] = value
        }
      }
    }

    const recolour = () => {
      const computed = getComputedStyle(root)
      ink = toRgb(computed.color)
      danger = toRgb(computed.getPropertyValue("--destructive") || computed.color)
    }

    const levelNow = () => {
      const given = latest.current.level
      if (typeof given === "number" && Number.isFinite(given)) return clamp(given, 0, 1)
      return madeUpLevel(latest.current.state, time)
    }

    // The surface is the sphere pushed out by a height h at each point. Each
    // wave adds its height and its slope (a 3D vector); the slope tips the
    // surface toward or away from the light, which flips dots on or off.
    const draw = () => {
      const voice = levelNow()
      const t = time
      const half = px / 2
      const scale = px * ballRadius * (1 + 0.05 * mix.breath * voice)
      // The air is pushed by the Orb's outline. Air higher up feels the push
      // later and overshoots a little, so a bulge rolls outward as a ripple:
      // six heights, each reading the outline a beat further back, the
      // movement made a little larger so it shows.
      const busy = clamp(mix.second + mix.sweep + mix.rings + mix.breath, 0, 1)
      const band = 0.3 + 0.62 * busy
      if (air) {
        const mean = 0.55 * orbSize
        for (let l = 0; l < levels; l++) {
          const delay = (l / (levels - 1)) * 1.1
          const now = 2 + orbClock - delay
          const then = now - 0.2
          for (let k = 0; k <= 64; k++) {
            const angle = (k / 64) * Math.PI * 2
            const here = orbEdge(angle, orbSize, now, ((now - 2) * 0.3) % (Math.PI * 2))
            const before = orbEdge(angle, orbSize, then, ((then - 2) * 0.3) % (Math.PI * 2))
            const pushed = here + 0.7 * (here - before)
            outline[l][k] = mean + (pushed - mean) * 1.8 + mean * jelly(angle, now)
          }
        }
      }
      // Each dot's height in the air: the band hugs the Orb and pulls in
      // tighter when busy; the haze thins out above it with no edge.
      const heightOf = (i: number) => {
        const u = share[i]
        if (u < band) return (0.08 - 0.035 * busy) * (u / band)
        return 0.08 + Math.min(0.5, -0.16 * Math.log(1 - ((u - band) / (1 - band)) * 0.98))
      }
      // How far out a dot sits, in pixels, in its screen direction.
      const airReach = (x: number, y: number, h: number) => {
        const angle = Math.atan2(-y, x)
        const at = ((angle < 0 ? angle + Math.PI * 2 : angle) / (Math.PI * 2)) * 64
        const k = Math.floor(at)
        const f = at - k
        const level = Math.min(levels - 1.001, (h / 0.6) * (levels - 1))
        const l = Math.floor(level)
        const g = level - l
        const lower = outline[l][k] * (1 - f) + outline[l][k + 1] * f
        const upper = outline[l + 1][k] * (1 - f) + outline[l + 1][k + 1] * f
        return (lower * (1 - g) + upper * g) * (px / 2) * (1.2 + h)
      }
      const spinCos = Math.cos(turn)
      const spinSin = Math.sin(turn)
      const tilt = 0.35
      const tiltCos = Math.cos(tilt)
      const tiltSin = Math.sin(tilt)
      // Creases run across the face on a slant, like cloth. Each is a soft
      // ridge: its height lifts the dots, its slope tips the surface into or
      // out of the light, and dots either side gather into it.
      const acrossX = Math.cos(0.6)
      const acrossY = Math.sin(0.6)
      const lap = (value: number) => (((value % 3.2) + 3.2) % 3.2) - 1.6
      const creases: [number, number, number][] = []
      const roaming = 1 - mix.sweep
      if (mix.crease > 0.01) {
        creases.push([lap(travel) * roaming + 0.8 * Math.sin(t * 1.3) * mix.sweep, mix.crease, 0.21 - 0.08 * mix.sweep])
      }
      if (mix.second > 0.01) creases.push([lap(travel + 1.6), mix.crease * mix.second * 0.8, 0.17])
      const breakAt = 0.14
      const breakHalf = 0.06 * mix.danger

      lit.fill(0)
      dim.fill(0)
      if (air) behind.fill(0)
      for (let i = 0; i < count; i++) {
        const ox = points[i * 4]
        const oy = points[i * 4 + 1]
        const oz = points[i * 4 + 2]
        const threshold = points[i * 4 + 3]
        // Turn about the vertical, then tip toward the viewer.
        let turnCos = spinCos
        let turnSin = spinSin
        if (air) {
          const own = turn * drift[i]
          turnCos = Math.cos(own)
          turnSin = Math.sin(own)
        }
        const rx = ox * turnCos + oz * turnSin
        const rz = -ox * turnSin + oz * turnCos
        const up = air ? heightOf(i) : 0
        const strength = air ? Math.exp(-up / 0.35) : 1
        let x = rx
        let y = oy * tiltCos - rz * tiltSin
        const z = oy * tiltSin + rz * tiltCos
        if (z < 0.03) {
          // The far side of the air, seen faintly around the Orb.
          if (air && z < -0.03) {
            const far = airReach(x, y, up)
            stamp(behind, (half + x * far) * ratio, (half + y * far) * ratio, strength)
          }
          continue
        }
        if (breakHalf > 0.004 && Math.abs(y - breakAt) < breakHalf) continue

        let h = 0
        let gx = 0
        let gy = 0
        let gz = 0
        const across = x * acrossX + y * acrossY
        const along = -x * acrossY + y * acrossX
        let gather = 0
        for (const [centre, depth, width] of creases) {
          // The crease bows with the ball instead of running dead straight.
          const offset = (across - centre - 0.22 * along * along) / width
          const bump = Math.exp(-offset * offset)
          h += 0.07 * depth * bump
          const tip = -1.7 * depth * offset * bump
          gx += tip * acrossX
          gy += tip * acrossY
          gather -= 0.33 * depth * offset * bump * width
        }
        x += acrossX * gather
        y += acrossY * gather
        if (mix.rings > 0.01) {
          // Rings around the middle of the face, running outward.
          const sinAngle = Math.sqrt(Math.max(0, 1 - z * z))
          const angle = Math.asin(Math.min(1, sinAngle))
          const fade = Math.min(1, angle * 4)
          const amp = (0.006 + 0.022 * voice) * mix.rings * fade
          const phase = angle * 18 - t * 6
          h += amp * Math.sin(phase)
          if (sinAngle > 0.001) {
            const slope = (amp * 18 * Math.cos(phase)) / sinAngle
            gz -= slope
          }
        }
        if (mix.breath > 0.01) {
          const amp = 0.02 * mix.breath * voice
          const phase = Math.acos(Math.min(1, z)) * 4 - t * 3
          h += amp * Math.sin(phase)
        }

        // Keep only the part of the slope along the surface.
        const normalPart = gx * x + gy * y + gz * z
        gx -= normalPart * x
        gy -= normalPart * y
        gz -= normalPart * z
        let nx = x - gx
        let ny = y - gy
        let nz = z - gz
        const length = Math.hypot(nx, ny, nz) || 1
        nx /= length
        ny /= length
        nz /= length
        let tone = Math.max(0, nx * light[0] + ny * light[1] + nz * light[2])
        tone = tone * (0.48 + 0.52 * Math.pow(z, 0.7)) + h * 2.5
        // Up in the haze, light comes from scattering, brightest at the rim.
        if (air) {
          const high = clamp((up - 0.08) / 0.25, 0, 1)
          tone = tone * (1 - high) + (0.18 + 0.75 * Math.pow(1 - z, 2)) * high
        }
        tone = clamp(tone, 0, 0.97)

        const shift = mix.danger > 0.01 && y > breakAt ? 0.045 * mix.danger : 0
        const radius = air ? airReach(x, y, up) : scale * (1 + (pokes.length ? jelly(Math.atan2(-y, x), 2 + orbClock) : 0))
        const cx = (half + (x + shift) * (1 + h) * radius) * ratio
        const cy = (half + y * (1 + h) * radius) * ratio
        // Air seen face on is thinner than at the rim, where you look
        // through more of it; the band brightens when busy.
        const seen = air ? strength * (0.6 + 0.4 * Math.pow(1 - z, 1.2)) * (up < 0.08 ? 1 + 0.4 * busy : 1) : strength
        stamp(tone > threshold ? lit : dim, cx, cy, seen)
      }

      // The dots a press threw: out fast, slowing as the air catches them,
      // fading as they go.
      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i]
        const since = 2 + orbClock - spark.at
        if (since > 0.9) {
          sparks.splice(i, 1)
          continue
        }
        if (since < 0) continue
        const out = spark.from + spark.speed * 0.32 * (1 - Math.exp(-since / 0.32))
        const fade = Math.pow(1 - since / 0.9, 1.5)
        stamp(lit, (half + Math.cos(spark.angle) * out) * ratio, (half - Math.sin(spark.angle) * out) * ratio, fade, air ? 2.2 : 1.6)
      }
      // The Orb gives under the press too: squashed toward the pressed side,
      // then springing back with the air.
      const orb = orbRef.current
      if (orb) {
        const poke = pokes[pokes.length - 1]
        const since = poke ? 2 + orbClock - poke.at : 99
          if (since > 0 && since < feel.fade * 7) {
          const give = feel.amp * -Math.sin(Math.PI * 2 * feel.rate * since) * Math.exp(-since / feel.fade)
          orb.style.transform = `rotate(${-poke.angle}rad) scale(${1 + give}, ${1 - give * 0.6}) rotate(${poke.angle}rad)`
        } else if (orb.style.transform) orb.style.transform = ""
      }
      const r = Math.round(ink[0] + (danger[0] - ink[0]) * mix.danger)
      const g = Math.round(ink[1] + (danger[1] - ink[1]) * mix.danger)
      const b = Math.round(ink[2] + (danger[2] - ink[2]) * mix.danger)
      const faintAlpha = (air ? 0.07 : px <= 32 ? 0.09 : 0.13) * 255
      const data = image.data
      for (let index = 0, p = 0; index < lit.length; index++, p += 4) {
        const alpha = Math.max(lit[index] * 0.84 * 255, dim[index] * faintAlpha)
        data[p] = r
        data[p + 1] = g
        data[p + 2] = b
        data[p + 3] = alpha
      }
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, side, side)
      if (air && backContext) {
        const backData = backImage.data
        const backAlpha = (px <= 32 ? 0.08 : 0.12) * 255
        for (let index = 0, p = 0; index < behind.length; index++, p += 4) {
          backData[p] = r
          backData[p + 1] = g
          backData[p + 2] = b
          backData[p + 3] = behind[index] * backAlpha
        }
        backContext.putImageData(backImage, 0, 0)
        context.drawImage(backLayer, 0, 0)
      }
      if (layerContext) {
        layerContext.putImageData(image, 0, 0)
        context.drawImage(layer, 0, 0)
      }
    }

    const snap = () => Object.assign(mix, mixes[latest.current.state])

    const tick = (stamp: number) => {
      frame = 0
      const dt = clamp((stamp - (last || stamp)) / 1000, 0, 0.05) * clamp(finite(latest.current.speed, 1), 0, 4)
      last = stamp
      time += dt
      orbClock += dt
      const goal = mixes[latest.current.state]
      const ease = 1 - Math.exp(-dt / 0.35)
      for (const key of mixKeys) mix[key] += (goal[key] - mix[key]) * ease
      turn += dt * mix.spin
      travel += dt * mix.travel
      draw()
      frame = requestAnimationFrame(tick)
    }

    const wake = () => {
      const { paused: hold, speed: pace, reduced: calm } = latest.current
      const canRun = visible && !document.hidden && !hold && finite(pace, 1) > 0 && !calm
      if (!canRun) {
        cancelAnimationFrame(frame)
        frame = 0
        snap()
        draw()
        return
      }
      if (!frame) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    }
    wakeRef.current = wake

    pokeRef.current = (angle: number) => {
      const { paused: hold, speed: pace, reduced: calm } = latest.current
      // Held still, or reduced motion: a press changes nothing on screen.
      if (hold || calm || !(finite(pace, 1) > 0)) return
      const at = 2 + orbClock
      pokes.push({ at, angle })
      while (pokes.length > 3) pokes.shift()
      const edge = air ? 0.55 * orbSize * (px / 2) * 1.25 : px * ballRadius
      for (let i = 0; i < feel.dots; i++) {
        const spread = angle + (Math.random() - 0.5) * feel.spread
        sparks.push({ at, angle: spread, speed: px * feel.throw * (0.5 + 0.9 * Math.random()), from: edge })
      }
      wake()
    }

    recolour()
    draw()
    wake()

    const viewWatch = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
        wake()
      },
      { rootMargin: "50px" }
    )
    viewWatch.observe(root)
    const themeWatch = new MutationObserver(() => {
      recolour()
      if (!frame) draw()
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    document.addEventListener("visibilitychange", wake)

    return () => {
      cancelAnimationFrame(frame)
      wakeRef.current = () => {}
      pokeRef.current = () => {}
      viewWatch.disconnect()
      themeWatch.disconnect()
      document.removeEventListener("visibilitychange", wake)
    }
  }, [px, air])

  // A press from the pointer starts from where it landed; from the keyboard,
  // from the top left, where the light comes from.
  const press = (event: React.MouseEvent<HTMLSpanElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const fromKeys = event.detail === 0
    const dx = fromKeys ? -1 : event.clientX - (box.left + box.width / 2)
    const dy = fromKeys ? -1 : event.clientY - (box.top + box.height / 2)
    pokeRef.current(Math.atan2(-dy, dx))
  }

  return (
    <span
      ref={rootRef}
      data-slot="pulse"
      data-state={safeState}
      role={pressable ? "button" : undefined}
      tabIndex={pressable ? 0 : undefined}
      aria-label={pressable ? text : undefined}
      className={cn(
        "relative inline-flex shrink-0 align-middle text-muted-foreground",
        pressable && "cursor-pointer rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
      style={{ width: px, height: px, ...style }}
      onClick={(event) => {
        if (pressable) press(event)
        onClick?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (!pressable || event.defaultPrevented) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          event.currentTarget.click()
        }
      }}
      {...props}
    >
      <span role={pressable ? undefined : "img"} aria-label={pressable ? undefined : text} className="relative block size-full">
        {air ? (
          <div ref={orbRef} aria-hidden="true" className="absolute inset-0">
            <Orb className="absolute inset-0" size={orbSize} speed={paused ? 0 : speed} />
          </div>
        ) : null}
        <canvas ref={canvasRef} aria-hidden="true" className="relative block size-full" />
      </span>
      <span aria-live="polite" className="sr-only">
        {spoken}
      </span>
    </span>
  )
}

export { Pulse, pulseStates, pulseLabels, type PulseState, type PulseProps }
