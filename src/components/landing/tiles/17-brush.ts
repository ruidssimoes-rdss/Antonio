import { random, range, type Program } from "./lib"

// Branching brush strokes in ink: thick in the middle, tapering, with dry
// broken edges. Alive: strokes are painted on, held, then lift off from
// the tail while new ones start, some branching from others.
export default function brush(seed: number): Program {
  const r = random(seed)
  const samples = 48
  const bristles = 6

  type Stroke = {
    xs: Float32Array
    ys: Float32Array
    width: number
    dry: Uint8Array
    age: number
    life: number
  }

  const strokes: Stroke[] = []

  function make(from?: Stroke): Stroke {
    let x0: number
    let y0: number
    if (from) {
      const k = Math.floor(range(r, 0.2, 0.8) * samples)
      x0 = from.xs[k]
      y0 = from.ys[k]
    } else {
      x0 = range(r, -0.1, 1.1)
      y0 = range(r, -0.1, 1.1)
    }
    const a = r() * Math.PI * 2
    const len = range(r, 0.6, 1.3)
    const bend = range(r, -1.3, 1.3)
    const xs = new Float32Array(samples)
    const ys = new Float32Array(samples)
    let x = x0
    let y = y0
    for (let s = 0; s < samples; s++) {
      const angle = a + bend * (s / samples) * (s / samples)
      xs[s] = x
      ys[s] = y
      x += (Math.cos(angle) * len) / samples
      y += (Math.sin(angle) * len) / samples
    }
    const dry = new Uint8Array(samples * bristles)
    // Mostly painted; edge bristles skip more often, and gaps are short.
    for (let b = 0; b < bristles; b++) {
      const edge = b === 0 || b === bristles - 1
      let on = 1
      for (let s = 0; s < samples; s++) {
        if (on && r() < (edge ? 0.12 : 0.03)) on = 0
        else if (!on && r() < 0.4) on = 1
        dry[b * samples + s] = on
      }
    }
    return { xs, ys, width: from ? range(r, 0.025, 0.05) : range(r, 0.07, 0.13), dry, age: 0, life: range(r, 9, 14) }
  }

  for (let k = 0; k < 9; k++) {
    const s = make(k > 1 && r() < 0.6 ? strokes[k - 1] : undefined)
    s.age = range(r, 2.5, s.life - 2.5)
    strokes.push(s)
  }

  return {
    step(dt) {
      for (let k = 0; k < strokes.length; k++) {
        const s = strokes[k]
        s.age += dt
        if (s.age > s.life) {
          const parent = strokes[(k + 1) % strokes.length]
          strokes[k] = make(r() < 0.5 ? parent : undefined)
        }
      }
    },
    draw(ctx) {
      ctx.beginPath()
      for (const s of strokes) {
        // Paint on over 2.5s, lift off from the tail over the last 2.5s.
        const head = Math.min(1, s.age / 2.5)
        const tail = Math.max(0, (s.age - (s.life - 2.5)) / 2.5)
        const from = Math.floor(tail * (samples - 1))
        const to = Math.floor(head * (samples - 1))
        for (let b = 0; b < bristles; b++) {
          const off = (b / (bristles - 1) - 0.5) * 0.9
          for (let i = from; i < to; i++) {
            if (!s.dry[b * samples + i]) continue
            const p = i / (samples - 1)
            const w = s.width * Math.sin(Math.PI * Math.min(1, p * 1.1 + 0.03))
            const dx = s.xs[i + 1] - s.xs[i]
            const dy = s.ys[i + 1] - s.ys[i]
            const l = Math.hypot(dx, dy) || 1
            const nx = -dy / l
            const ny = dx / l
            const o = off * w
            const half = (w / bristles) * 0.75
            const x0 = s.xs[i] + nx * o
            const y0 = s.ys[i] + ny * o
            const x1 = s.xs[i + 1] + nx * o
            const y1 = s.ys[i + 1] + ny * o
            ctx.moveTo(x0 - nx * half, y0 - ny * half)
            ctx.lineTo(x1 - nx * half, y1 - ny * half)
            ctx.lineTo(x1 + nx * half, y1 + ny * half)
            ctx.lineTo(x0 + nx * half, y0 + ny * half)
            ctx.closePath()
          }
        }
      }
      ctx.fill()
    },
  }
}
