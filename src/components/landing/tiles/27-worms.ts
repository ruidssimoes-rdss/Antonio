import { inkGround, noise, random, range, type Program } from "./lib"

// Reaction diffusion style worms, light on ink: long curving bodies that
// swell in the middle and taper at both ends, some with a round head, laid
// evenly over the tile with a few lone spots. Alive: a slow wave runs down
// each body so they slither in place, and the spots turn.
export default function worms(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 2)
  const spacing = 0.012
  // A slow flow field lays the worms out.
  const flow = (x: number, y: number) => n(x * 2.2, y * 2.2) * Math.PI * 4

  // bx, by: the body at rest; xs, ys: where it is drawn now.
  type Worm = { xs: number[]; ys: number[]; bx: number[]; by: number[]; width: number; head: number; t: number; seed: number }
  const list: Worm[] = []

  // Walk the flow from (x, y) for len samples, either way along it.
  function trace(x: number, y: number, len: number, sign: number) {
    const xs = [x]
    const ys = [y]
    for (let s = 1; s < len; s++) {
      const a = flow(x, y)
      x += Math.cos(a) * spacing * sign
      y += Math.sin(a) * spacing * sign
      xs.push(x)
      ys.push(y)
    }
    return { xs, ys }
  }

  function near(xs: number[], ys: number[], width: number) {
    for (const w of list) {
      const room = (w.width + width) / 2 + 0.035
      for (let i = 0; i < xs.length; i += 2) {
        for (let j = 0; j < w.xs.length; j += 2) {
          if (Math.abs(xs[i] - w.xs[j]) < room && Math.hypot(xs[i] - w.xs[j], ys[i] - w.ys[j]) < room) return true
        }
      }
    }
    return false
  }

  for (let k = 0; k < 1200 && list.length < 36; k++) {
    const spot = r() < 0.15
    const len = spot ? 2 : Math.round(range(r, 18, 50))
    const width = spot ? range(r, 0.04, 0.06) : range(r, 0.032, 0.048)
    const sign = r() < 0.5 ? 1 : -1
    const { xs, ys } = trace(range(r, -0.05, 1.05), range(r, -0.05, 1.05), len, sign)
    if (near(xs, ys, width)) continue
    // The wave starts flat (t 0), so the still frame is the laid-out body.
    list.push({ xs, ys, bx: [...xs], by: [...ys], width, head: r() < 0.35 ? range(r, 1.1, 1.4) : 0, t: 0, seed: r() * Math.PI * 2 })
  }

  return {
    step(dt) {
      for (const w of list) {
        w.t += dt
        const len = w.bx.length
        if (len < 3) {
          // Spots turn slowly on the spot.
          const a = Math.atan2(w.by[1] - w.by[0], w.bx[1] - w.bx[0]) + Math.sin(w.t * 0.4) * 0.8
          const cx = (w.bx[0] + w.bx[1]) / 2
          const cy = (w.by[0] + w.by[1]) / 2
          w.xs[0] = cx - (Math.cos(a) * spacing) / 2
          w.ys[0] = cy - (Math.sin(a) * spacing) / 2
          w.xs[1] = cx + (Math.cos(a) * spacing) / 2
          w.ys[1] = cy + (Math.sin(a) * spacing) / 2
          continue
        }
        // A slow wave runs down the body; the ends hold still. It eases in
        // over the first two seconds so the first hover does not jump.
        const ease = Math.min(1, w.t / 2)
        for (let i = 0; i < len; i++) {
          const a = Math.max(0, i - 1)
          const b = Math.min(len - 1, i + 1)
          const dx = w.bx[b] - w.bx[a]
          const dy = w.by[b] - w.by[a]
          const l = Math.hypot(dx, dy) || 1
          const off = 0.016 * ease * Math.sin(Math.PI * (i / (len - 1))) * Math.sin(i * 0.3 - w.t * 1.2 + w.seed)
          w.xs[i] = w.bx[i] - (dy / l) * off
          w.ys[i] = w.by[i] + (dx / l) * off
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      for (const w of list) {
        const len = w.xs.length
        ctx.beginPath()
        if (len < 3) {
          // Lone spot: a small oval.
          const a = Math.atan2(w.ys[1] - w.ys[0], w.xs[1] - w.xs[0])
          ctx.ellipse((w.xs[0] + w.xs[1]) / 2, (w.ys[0] + w.ys[1]) / 2, w.width * 0.7, w.width / 2, a, 0, Math.PI * 2)
          ctx.fill()
          continue
        }
        // Body: swells in the middle, tapers at both ends; a head, when
        // there is one, keeps the front end round and full.
        const half = (i: number) => {
          const p = i / (len - 1)
          const body = Math.pow(Math.sin(Math.PI * (0.06 + p * 0.88)), 0.6)
          const head = w.head ? Math.max(body, w.head * Math.pow(p, 6)) : body
          return (w.width / 2) * head
        }
        const nx = (i: number) => {
          const a = Math.max(0, i - 1)
          const b = Math.min(len - 1, i + 1)
          const dx = w.xs[b] - w.xs[a]
          const dy = w.ys[b] - w.ys[a]
          const l = Math.hypot(dx, dy) || 1
          return [-dy / l, dx / l]
        }
        for (let i = 0; i < len; i++) {
          const [ax, ay] = nx(i)
          const h = half(i)
          if (i === 0) ctx.moveTo(w.xs[i] + ax * h, w.ys[i] + ay * h)
          else ctx.lineTo(w.xs[i] + ax * h, w.ys[i] + ay * h)
        }
        // Round front end.
        const [ex, ey] = nx(len - 1)
        const end = half(len - 1)
        const a = Math.atan2(ey, ex)
        ctx.arc(w.xs[len - 1], w.ys[len - 1], end, a, a - Math.PI, true)
        for (let i = len - 1; i >= 0; i--) {
          const [ax, ay] = nx(i)
          const h = half(i)
          ctx.lineTo(w.xs[i] - ax * h, w.ys[i] - ay * h)
        }
        ctx.closePath()
        ctx.fill()
      }
    },
  }
}
