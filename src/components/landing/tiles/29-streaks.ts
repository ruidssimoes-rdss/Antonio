import { inkGround, random, range, type Program } from "./lib"

// Long near-vertical light streaks on ink, each a needle that tapers to a
// point. Alive: the streaks slide down their own line and wrap round.
export default function streaks(seed: number): Program {
  const r = random(seed)
  type Streak = { x: number; y: number; len: number; width: number; lean: number; v: number; up: boolean }
  const list: Streak[] = Array.from({ length: 26 }, () => ({
    x: range(r, -0.2, 1),
    y: range(r, 0.6, 1.5),
    len: range(r, 0.6, 1.5),
    width: Math.pow(r(), 1.3) * 0.06 + 0.008,
    lean: range(r, 0.15, 0.22),
    v: range(r, 0.02, 0.06),
    up: r() < 0.7,
  }))

  return {
    step(dt) {
      for (const s of list) {
        s.y += s.v * dt
        s.x -= s.v * s.lean * dt
        if (s.y - s.len > 1.05) {
          s.y = -0.05
          s.x += s.lean * (1.1 + s.len)
          if (s.x > 1.1) s.x -= 1.2
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.beginPath()
      for (const s of list) {
        // (x, y) is the bottom point; the needle rises to the right and
        // is widest a third of the way from one end.
        const tx = s.x + s.lean * s.len
        const ty = s.y - s.len
        const at = s.up ? 0.7 : 0.3
        const mx = s.x + (tx - s.x) * at
        const my = s.y + (ty - s.y) * at
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(mx - s.width / 2, my)
        ctx.lineTo(tx, ty)
        ctx.lineTo(mx + s.width / 2, my)
        ctx.closePath()
      }
      ctx.fill()
    },
  }
}
