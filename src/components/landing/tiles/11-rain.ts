import { random, range, type Program } from "./lib"

// Dense steep rain, ink on ground: close parallel diagonal strokes that
// lean a little differently, so neighbours meet and part, and some stop
// short inside the tile. Alive: they drift sideways at their own pace and
// slowly lean.
export default function rain(seed: number): Program {
  const r = random(seed)
  const count = 64
  const span = 1.8
  type Stroke = { x: number; lean: number; v: number; phase: number; top: number; bottom: number }
  const strokes: Stroke[] = Array.from({ length: count }, (_, k) => {
    const short = r() < 0.2
    return {
      x: -0.55 + (k / count) * span + range(r, -0.01, 0.01),
      lean: range(r, 0.34, 0.5),
      v: range(r, 0.008, 0.02),
      phase: r() * Math.PI * 2,
      // Where the stroke runs, 0 at the bottom edge to 1 at the top.
      top: short ? range(r, 0.45, 1.02) : 1.02,
      bottom: short ? range(r, -0.02, 0.4) : -0.02,
    }
  })
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const s of strokes) {
        s.x += s.v * dt
        if (s.x > 1.25) s.x -= span
      }
    },
    draw(ctx) {
      ctx.lineWidth = 0.0095
      ctx.lineCap = "round"
      ctx.beginPath()
      for (const s of strokes) {
        const lean = s.lean + Math.sin(t * 0.3 + s.phase) * 0.03
        // The line leaves (x, 1) and rises to the right by lean.
        ctx.moveTo(s.x + lean * s.bottom, 1 - s.bottom)
        ctx.lineTo(s.x + lean * s.top, 1 - s.top)
      }
      ctx.stroke()
    },
  }
}
