import { inkGround, random, range, type Program } from "./lib"

// Circle packing, light rings on ink: big circles with heavy rings packed
// close, smaller ones filling the gaps between them. Alive: circles drift
// and push each other apart; a small circle squeezed too hard shrinks
// away and grows again somewhere with room.
export default function circles(seed: number): Program {
  const r = random(seed)
  const x: number[] = []
  const y: number[] = []
  const rad: number[] = []
  const goal: number[] = []
  const vx: number[] = []
  const vy: number[] = []
  const gone: boolean[] = []

  // Free room around a point, keeping a gap.
  function room(px: number, py: number, gap: number, skip = -1) {
    let free = Infinity
    for (let i = 0; i < x.length; i++) {
      if (i === skip) continue
      free = Math.min(free, Math.hypot(x[i] - px, y[i] - py) - rad[i] - gap)
    }
    return free
  }

  // Big circles first, then a few middle ones, then small ones in the gaps.
  const tiers: [number, number, number, number][] = [
    // [min radius, max radius, gap, tries]
    [0.11, 0.2, 0.028, 400],
    [0.04, 0.07, 0.02, 300],
    [0.008, 0.024, 0.011, 4000],
  ]
  for (const [lo, hi, gap, tries] of tiers) {
    for (let k = 0; k < tries; k++) {
      const px = range(r, -0.15, 1.15)
      const py = range(r, -0.15, 1.15)
      const free = room(px, py, gap)
      if (free < lo) continue
      const size = Math.min(range(r, lo, hi), free)
      const a = r() * Math.PI * 2
      x.push(px)
      y.push(py)
      rad.push(size)
      goal.push(size)
      // Small circles wander faster than big ones.
      vx.push(Math.cos(a) * (0.004 + 0.0002 / size))
      vy.push(Math.sin(a) * (0.004 + 0.0002 / size))
      gone.push(false)
    }
  }
  const n = x.length

  return {
    step(dt) {
      for (let i = 0; i < n; i++) {
        x[i] += vx[i] * dt
        y[i] += vy[i] * dt
        if (x[i] < -0.2 || x[i] > 1.2) vx[i] = -vx[i]
        if (y[i] < -0.2 || y[i] > 1.2) vy[i] = -vy[i]
      }
      // Overlaps push apart; the smaller circle moves more.
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = x[j] - x[i]
          const dy = y[j] - y[i]
          const want = rad[i] + rad[j] + 0.01
          if (Math.abs(dx) > want || Math.abs(dy) > want) continue
          const d = Math.hypot(dx, dy) || 1e-6
          const over = want - d
          if (over <= 0) continue
          const wi = rad[j] / (rad[i] + rad[j])
          const push = Math.min(over, dt * 0.2)
          x[i] -= (dx / d) * push * wi
          y[i] -= (dy / d) * push * wi
          x[j] += (dx / d) * push * (1 - wi)
          y[j] += (dy / d) * push * (1 - wi)
          // Squeezed hard: the small one gives up and moves on.
          const small = rad[i] < rad[j] ? i : j
          if (over > rad[small] * 0.6 && rad[small] < 0.03) gone[small] = true
        }
      }
      for (let i = 0; i < n; i++) {
        if (gone[i]) {
          rad[i] -= dt * 0.02
          if (rad[i] <= 0.002) {
            // Grow again in a free gap, or wait for one.
            const px = range(r, -0.05, 1.05)
            const py = range(r, -0.05, 1.05)
            rad[i] = 0.002
            if (room(px, py, 0.011, i) > goal[i]) {
              x[i] = px
              y[i] = py
              gone[i] = false
            }
          }
        } else rad[i] += (goal[i] - rad[i]) * Math.min(1, dt * 0.8)
      }
    },
    draw(ctx) {
      inkGround(ctx)
      for (let i = 0; i < n; i++) {
        // Heavy rings: about an eighth of the radius, never hairline.
        const w = Math.max(0.0048, rad[i] * 0.125)
        if (rad[i] <= w) continue
        ctx.lineWidth = w
        ctx.beginPath()
        ctx.arc(x[i], y[i], rad[i] - w / 2, 0, Math.PI * 2)
        ctx.stroke()
      }
    },
  }
}
