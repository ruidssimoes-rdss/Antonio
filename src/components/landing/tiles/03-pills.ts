import { random, range, type Program } from "./lib"

// Fat rounded pills, some gently bent, ink on ground. Alive: they drift,
// turn and flex, and keep their distance from each other.
export default function pills(seed: number): Program {
  const r = random(seed)
  type Pill = { x: number; y: number; a: number; len: number; bend: number; phase: number; va: number; vx: number; vy: number }
  const list: Pill[] = []
  for (let k = 0; k < 600 && list.length < 15; k++) {
    const x = range(r, -0.02, 1.02)
    const y = range(r, -0.02, 1.02)
    if (list.some((p) => Math.hypot(p.x - x, p.y - y) < 0.24)) continue
    list.push({
      x,
      y,
      a: r() * Math.PI,
      len: range(r, 0.13, 0.26),
      bend: range(r, -0.05, 0.05),
      phase: r() * Math.PI * 2,
      va: range(r, -0.15, 0.15),
      vx: range(r, -0.01, 0.01),
      vy: range(r, -0.01, 0.01),
    })
  }
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const p of list) {
        for (const q of list) {
          if (p === q) continue
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d = Math.hypot(dx, dy) || 1
          if (d < 0.26) {
            p.vx += (dx / d) * 0.01 * dt
            p.vy += (dy / d) * 0.01 * dt
          }
        }
        p.vx *= 1 - dt * 0.2
        p.vy *= 1 - dt * 0.2
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < -0.05 || p.x > 1.05) p.vx = -p.vx
        if (p.y < -0.05 || p.y > 1.05) p.vy = -p.vy
        p.a += p.va * dt
      }
    },
    draw(ctx) {
      ctx.lineWidth = 0.11
      ctx.lineCap = "round"
      ctx.beginPath()
      for (const p of list) {
        const cos = Math.cos(p.a)
        const sin = Math.sin(p.a)
        const h = p.len / 2
        const b = p.bend * Math.sin(t * 0.6 + p.phase) * 2
        ctx.moveTo(p.x - cos * h, p.y - sin * h)
        ctx.quadraticCurveTo(p.x - sin * b, p.y + cos * b, p.x + cos * h, p.y + sin * h)
      }
      ctx.stroke()
    },
  }
}
