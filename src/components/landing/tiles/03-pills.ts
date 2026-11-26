import { random, range, type Program } from "./lib"

// Fat rounded pills and capsules of mixed length and direction, ink on
// ground, packed close with even gaps, some gently bent. Alive: they drift,
// turn and flex, and keep their distance from each other.
export default function pills(seed: number): Program {
  const r = random(seed)
  const width = 0.125
  type Pill = { x: number; y: number; a: number; len: number; bend: number; phase: number; va: number; vx: number; vy: number }
  const list: Pill[] = []

  // Shortest distance between two pill centre lines, from a few samples.
  function apart(p: Pill, q: Pill) {
    let best = Infinity
    for (let i = 0; i <= 4; i++) {
      const s = (i / 4 - 0.5) * p.len
      const px = p.x + Math.cos(p.a) * s
      const py = p.y + Math.sin(p.a) * s
      for (let j = 0; j <= 4; j++) {
        const t = (j / 4 - 0.5) * q.len
        best = Math.min(best, Math.hypot(px - q.x - Math.cos(q.a) * t, py - q.y - Math.sin(q.a) * t))
      }
    }
    return best
  }

  for (let k = 0; k < 8000 && list.length < 34; k++) {
    const p: Pill = {
      x: range(r, -0.12, 1.12),
      y: range(r, -0.12, 1.12),
      a: r() * Math.PI,
      // Long ones first; later tries are shorter, to fill the holes.
      len: k < 4000 ? range(r, 0.12, 0.3) : range(r, 0.03, 0.12),
      bend: r() < 0.4 ? range(r, -0.04, 0.04) : 0,
      phase: r() * Math.PI * 2,
      va: range(r, -0.06, 0.06),
      vx: range(r, -0.01, 0.01),
      vy: range(r, -0.01, 0.01),
    }
    if (list.some((q) => apart(p, q) < width + 0.028)) continue
    list.push(p)
  }
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const p of list) {
        for (const q of list) {
          if (p === q) continue
          // Pills closer than a gap push apart, centre from centre.
          if (Math.abs(p.x - q.x) > 0.5 || Math.abs(p.y - q.y) > 0.5) continue
          const over = width + 0.03 - apart(p, q)
          if (over <= 0) continue
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d = Math.hypot(dx, dy) || 1
          p.x += (dx / d) * Math.min(over, dt * 0.05)
          p.y += (dy / d) * Math.min(over, dt * 0.05)
        }
        p.vx *= 1 - dt * 0.2
        p.vy *= 1 - dt * 0.2
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < -0.08 || p.x > 1.08) p.vx = -p.vx
        if (p.y < -0.08 || p.y > 1.08) p.vy = -p.vy
        // Never pushed out of sight.
        p.x = Math.min(1.1, Math.max(-0.1, p.x))
        p.y = Math.min(1.1, Math.max(-0.1, p.y))
        p.a += p.va * dt
      }
    },
    draw(ctx) {
      ctx.lineWidth = width
      ctx.lineCap = "round"
      ctx.beginPath()
      for (const p of list) {
        const cos = Math.cos(p.a)
        const sin = Math.sin(p.a)
        const h = p.len / 2
        const b = p.bend * (1 + 0.5 * Math.sin(t * 0.6 + p.phase))
        ctx.moveTo(p.x - cos * h, p.y - sin * h)
        ctx.quadraticCurveTo(p.x - sin * b, p.y + cos * b, p.x + cos * h, p.y + sin * h)
      }
      ctx.stroke()
    },
  }
}
