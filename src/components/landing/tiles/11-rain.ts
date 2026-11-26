import { random, range, type Program } from "./lib"

// Thin steep diagonal strokes, ink on ground, close and crossing now and
// then. Alive: they drift sideways at their own pace and slowly lean.
export default function rain(seed: number): Program {
  const r = random(seed)
  type Stroke = { x: number; lean: number; v: number; phase: number }
  const strokes: Stroke[] = Array.from({ length: 46 }, (_, k) => ({
    x: -0.5 + (k / 46) * 1.75 + range(r, -0.012, 0.012),
    lean: range(r, 0.3, 0.42),
    v: range(r, 0.008, 0.02),
    phase: r() * Math.PI * 2,
  }))
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const s of strokes) {
        s.x += s.v * dt
        if (s.x > 1.25) s.x -= 1.75
      }
    },
    draw(ctx) {
      ctx.lineWidth = 0.008
      ctx.beginPath()
      for (const s of strokes) {
        const lean = s.lean + Math.sin(t * 0.3 + s.phase) * 0.03
        // Bottom at (x, 1.02), rising to the right.
        ctx.moveTo(s.x, 1.02)
        ctx.lineTo(s.x + lean * 1.04, -0.02)
      }
      ctx.stroke()
    },
  }
}
