import { inkGround, random, range, type Program } from "./lib"

// Long steep streaks and wedges, light on ink: each a sharp sliver, wide at
// one end just past the tile edge and drawn out to a fine point inside it,
// from hairlines to broad wedges, close together. Alive: the streaks drift
// sideways and wrap round, and each slowly reaches further and draws back.
export default function streaks(seed: number): Program {
  const r = random(seed)
  type Streak = { x: number; y: number; len: number; width: number; lean: number; v: number; up: boolean; phase: number }
  const list: Streak[] = Array.from({ length: 32 }, () => {
    const up = r() < 0.7
    return {
      x: range(r, -0.25, 1.1),
      // The wide end sits just past the bottom edge, or the top one.
      y: up ? range(r, 1.02, 1.3) : range(r, -0.3, -0.02),
      len: range(r, 0.5, 1.4),
      width: Math.pow(r(), 1.3) * 0.08 + 0.006,
      lean: range(r, 0.13, 0.2),
      v: range(r, -0.012, 0.012),
      up,
      phase: r() * Math.PI * 2,
    }
  })
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const s of list) {
        s.x += s.v * dt
        if (s.x > 1.1) s.x -= 1.35
        if (s.x < -0.25) s.x += 1.35
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.beginPath()
      for (const s of list) {
        // (x, y) is the wide end, the point is len away along the lean:
        // up the tile for rising streaks, down it for hanging ones.
        const dir = s.up ? -1 : 1
        const len = s.len * (1 + 0.18 * Math.sin(t * 0.25 + s.phase))
        const tx = s.x - s.lean * len * dir
        const ty = s.y + len * dir
        // Corners ordered so every sliver winds the same way and overlaps
        // stay filled.
        const w = (s.width / 2) * dir
        ctx.moveTo(s.x - w, s.y)
        ctx.lineTo(tx, ty)
        ctx.lineTo(s.x + w, s.y)
        ctx.closePath()
      }
      ctx.fill()
    },
  }
}
