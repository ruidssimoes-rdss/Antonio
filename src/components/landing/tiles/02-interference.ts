import { random, range, type Program } from "./lib"

// Interference rings: three sets of concentric circles on the same pitch
// whose centres sit apart, so where they cross they make moire.
// Alive: the centres drift on slow loops and the moire travels.
export default function interference(seed: number): Program {
  const r = random(seed)
  const pitch = 0.036
  // Centres spread apart so the rings cross at a range of angles.
  const homes: number[][] = []
  for (let tries = 0; homes.length < 3 && tries < 200; tries++) {
    const x = range(r, 0.15, 0.85)
    const y = range(r, 0.15, 0.85)
    if (homes.every(([hx, hy]) => Math.hypot(hx - x, hy - y) > 0.42)) homes.push([x, y])
  }
  while (homes.length < 3) homes.push([range(r, 0.2, 0.8), range(r, 0.2, 0.8)])
  const sets = homes.map(([x, y]) => ({
    x,
    y,
    ax: range(r, 0.06, 0.14),
    ay: range(r, 0.06, 0.14),
    fx: range(r, 0.04, 0.08) * (r() < 0.5 ? -1 : 1),
    fy: range(r, 0.04, 0.08) * (r() < 0.5 ? -1 : 1),
    px: r() * Math.PI * 2,
    py: r() * Math.PI * 2,
  }))
  let t = 0

  return {
    step(dt) {
      t += dt
    },
    draw(ctx) {
      ctx.lineWidth = pitch * 0.32
      ctx.beginPath()
      for (const s of sets) {
        const cx = s.x + s.ax * (Math.sin(t * s.fx * Math.PI * 2 + s.px) - Math.sin(s.px))
        const cy = s.y + s.ay * (Math.sin(t * s.fy * Math.PI * 2 + s.py) - Math.sin(s.py))
        const far = Math.hypot(Math.max(cx, 1 - cx), Math.max(cy, 1 - cy))
        for (let rho = pitch; rho < far + pitch; rho += pitch) {
          ctx.moveTo(cx + rho, cy)
          ctx.arc(cx, cy, rho, 0, Math.PI * 2)
        }
      }
      ctx.stroke()
    },
  }
}
