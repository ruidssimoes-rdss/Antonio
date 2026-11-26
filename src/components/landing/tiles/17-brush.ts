import { random, range, type Program } from "./lib"

// Wild ink strands: one or two heavy sweeping strokes with torn, spiky
// edges, many thin whipping arcs branching off them and crossing the tile,
// and splashes of ink along the way. Alive: strands are painted on, held,
// then lift off from the tail while new ones start, some from others.
export default function brush(seed: number): Program {
  const r = random(seed)
  const samples = 56

  type Strand = {
    xs: Float32Array
    ys: Float32Array
    width: number
    // Ragged edges: each side pushed out or in per sample.
    left: Float32Array
    right: Float32Array
    // Spikes: sample, side, length.
    spikes: [number, number, number][]
    // Splashes: sample, offset across, radius.
    dots: [number, number, number][]
    age: number
    life: number
  }

  const strands: Strand[] = []

  function rag(heavy: boolean) {
    const out = new Float32Array(samples)
    let v = 0
    for (let s = 0; s < samples; s++) {
      v = v * 0.55 + range(r, -1, 1) * 0.45
      // Heavy strokes tear more: now and then a deep bite.
      out[s] = 1 + v * (heavy ? 0.45 : 0.3) - (heavy && r() < 0.08 ? range(r, 0.3, 0.7) : 0)
    }
    return out
  }

  function make(heavy: boolean, from?: Strand): Strand {
    let x: number
    let y: number
    if (from) {
      const k = Math.floor(range(r, 0.15, 0.85) * samples)
      x = from.xs[k]
      y = from.ys[k]
    } else {
      x = range(r, -0.15, 1.15)
      y = range(r, -0.15, 1.15)
    }
    // Head roughly through the tile, then sweep with curvature that changes.
    let a = Math.atan2(range(r, 0.3, 0.7) - y, range(r, 0.3, 0.7) - x) + range(r, -0.9, 0.9)
    const len = heavy ? range(r, 1.1, 1.6) : range(r, 0.6, 1.4)
    let turn = range(r, -2.6, 2.6)
    const xs = new Float32Array(samples)
    const ys = new Float32Array(samples)
    for (let s = 0; s < samples; s++) {
      xs[s] = x
      ys[s] = y
      if (s === Math.floor(samples / 2) && r() < 0.5) turn = -turn * range(r, 0.3, 1)
      a += (turn / samples) * (heavy ? 0.7 : 1)
      x += (Math.cos(a) * len) / samples
      y += (Math.sin(a) * len) / samples
    }
    const width = heavy ? range(r, 0.15, 0.2) : Math.pow(r(), 1.4) * 0.035 + 0.007
    const spikes: [number, number, number][] = []
    const dots: [number, number, number][] = []
    const spikeCount = heavy ? 70 : Math.round(range(r, 0, 10))
    for (let k = 0; k < spikeCount; k++) {
      spikes.push([int(samples - 1), r() < 0.5 ? -1 : 1, range(r, 0.004, heavy ? 0.022 : 0.01)])
    }
    const dotCount = heavy ? 30 : Math.round(range(r, 0, 6))
    for (let k = 0; k < dotCount; k++) {
      dots.push([int(samples - 1), range(r, -1.6, 1.6), range(r, 0.002, heavy ? 0.012 : 0.006)])
    }
    return { xs, ys, width, left: rag(heavy), right: rag(heavy), spikes, dots, age: 0, life: range(r, 9, 14) }
  }

  function int(k: number) {
    return Math.floor(r() * k)
  }

  for (let k = 0; k < 11; k++) {
    const heavy = k < 1
    const s = make(heavy, k >= 1 && r() < 0.5 ? strands[int(k)] : undefined)
    s.age = range(r, 2.5, s.life - 2.5)
    strands.push(s)
  }

  return {
    step(dt) {
      for (let k = 0; k < strands.length; k++) {
        const s = strands[k]
        s.age += dt
        if (s.age > s.life) {
          const heavy = k < 1
          const parent = strands[(k + 1) % strands.length]
          strands[k] = make(heavy, !heavy && r() < 0.5 ? parent : undefined)
        }
      }
    },
    draw(ctx) {
      for (const s of strands) {
        // Paint on over 2.5s, lift off from the tail over the last 2.5s.
        const head = Math.min(1, s.age / 2.5)
        const tail = Math.max(0, (s.age - (s.life - 2.5)) / 2.5)
        const from = Math.floor(tail * (samples - 1))
        const to = Math.floor(head * (samples - 1))
        if (to - from < 1) continue
        const nx = new Float32Array(samples)
        const ny = new Float32Array(samples)
        const half = new Float32Array(samples)
        for (let i = from; i <= to; i++) {
          const j = Math.min(samples - 1, i + 1)
          const k = Math.max(0, i - 1)
          const dx = s.xs[j] - s.xs[k]
          const dy = s.ys[j] - s.ys[k]
          const l = Math.hypot(dx, dy) || 1
          nx[i] = -dy / l
          ny[i] = dx / l
          // Swells in the middle, whips thin at both ends.
          const p = i / (samples - 1)
          half[i] = (s.width / 2) * Math.pow(Math.sin(Math.PI * p), 0.8)
        }
        // One outline: down the left side, back up the right.
        ctx.beginPath()
        ctx.moveTo(s.xs[from] + nx[from] * half[from] * s.left[from], s.ys[from] + ny[from] * half[from] * s.left[from])
        for (let i = from + 1; i <= to; i++) {
          const o = half[i] * s.left[i]
          ctx.lineTo(s.xs[i] + nx[i] * o, s.ys[i] + ny[i] * o)
        }
        for (let i = to; i >= from; i--) {
          const o = half[i] * s.right[i]
          ctx.lineTo(s.xs[i] - nx[i] * o, s.ys[i] - ny[i] * o)
        }
        ctx.closePath()
        // Each strand fills on its own, so crossing strands never cancel.
        ctx.fill()
        // Spikes: thin torn hairs off the edge, leaning along the stroke.
        // Corners are ordered by side so every spike winds the same way.
        ctx.beginPath()
        for (const [i, side, len] of s.spikes) {
          if (i < from || i >= to) continue
          const o = half[i] * side
          const bx = s.xs[i] + nx[i] * o
          const by = s.ys[i] + ny[i] * o
          const tx = (s.xs[i + 1] - s.xs[i]) / (Math.hypot(s.xs[i + 1] - s.xs[i], s.ys[i + 1] - s.ys[i]) || 1)
          const ty = (s.ys[i + 1] - s.ys[i]) / (Math.hypot(s.xs[i + 1] - s.xs[i], s.ys[i + 1] - s.ys[i]) || 1)
          const w = Math.min(0.016, half[i] * 0.6) * side
          ctx.moveTo(bx - tx * w, by - ty * w)
          ctx.lineTo(bx + nx[i] * side * len + tx * len * 0.8, by + ny[i] * side * len + ty * len * 0.8)
          ctx.lineTo(bx + tx * w, by + ty * w)
          ctx.closePath()
        }
        ctx.fill()
        // Splashes beside the stroke.
        ctx.beginPath()
        for (const [i, across, rad] of s.dots) {
          if (i < from || i > to) continue
          const o = (s.width / 2) * across
          const x = s.xs[i] + nx[i] * o
          const y = s.ys[i] + ny[i] * o
          ctx.moveTo(x + rad, y)
          ctx.arc(x, y, rad, 0, Math.PI * 2)
        }
        ctx.fill()
      }
    },
  }
}
