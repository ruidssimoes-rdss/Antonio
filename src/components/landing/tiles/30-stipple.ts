import { gauss, int, random, range, type Program } from "./lib"

// Stippled dot clusters: ink dots gathered in a few soft clouds, with
// strays between. Alive: the clouds drift and every dot jitters in place.
export default function stipple(seed: number): Program {
  const r = random(seed)
  type Cloud = { x: number; y: number; sx: number; sy: number; vx: number; vy: number }
  const clouds: Cloud[] = Array.from({ length: 7 }, () => ({
    x: range(r, 0, 1),
    y: range(r, 0, 1),
    sx: range(r, 0.09, 0.17),
    sy: range(r, 0.06, 0.12),
    vx: range(r, -0.012, 0.012),
    vy: range(r, -0.012, 0.012),
  }))
  const count = 1100
  const owner = new Int16Array(count)
  const ox = new Float32Array(count)
  const oy = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    owner[i] = i < 110 ? -1 : int(r, clouds.length)
    if (owner[i] < 0) {
      ox[i] = r()
      oy[i] = r()
    } else {
      const c = clouds[owner[i]]
      ox[i] = gauss(r) * c.sx * 1.6
      oy[i] = gauss(r) * c.sy * 1.6
    }
  }

  return {
    step(dt) {
      for (const c of clouds) {
        c.x += c.vx * dt
        c.y += c.vy * dt
        if (c.x < 0 || c.x > 1) c.vx = -c.vx
        if (c.y < 0 || c.y > 1) c.vy = -c.vy
      }
      const j = 0.02 * Math.sqrt(dt)
      for (let i = 0; i < count; i++) {
        ox[i] += (r() - 0.5) * j - ox[i] * dt * 0.02
        oy[i] += (r() - 0.5) * j - oy[i] * dt * 0.02
      }
    },
    draw(ctx) {
      ctx.beginPath()
      const rad = 0.0105
      for (let i = 0; i < count; i++) {
        const c = owner[i] >= 0 ? clouds[owner[i]] : null
        const x = (c ? c.x : 0) + ox[i]
        const y = (c ? c.y : 0) + oy[i]
        ctx.moveTo(x + rad, y)
        ctx.arc(x, y, rad, 0, Math.PI * 2)
      }
      ctx.fill()
    },
  }
}
