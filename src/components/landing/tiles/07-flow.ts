import { noise, type Program } from "./lib"

// Dense wavy flow lines running down the tile, ink on ground, the waves
// loosening and tightening across it. Alive: the waves stream along.
export default function flow(seed: number): Program {
  const n = noise(seed)
  const lines = 30
  const samples = 70
  let t = 0

  return {
    step(dt) {
      t += dt * 0.9
    },
    draw(ctx) {
      ctx.lineWidth = 0.009
      ctx.lineJoin = "round"
      ctx.beginPath()
      for (let l = 0; l < lines; l++) {
        const x0 = -0.15 + (l / (lines - 1)) * 1.3
        for (let s = 0; s <= samples; s++) {
          const y = -0.02 + (s / samples) * 1.04
          const amp = 0.003 + 0.03 * n(x0 * 3, y * 2.2, 5)
          const lean = (n(x0 * 1.5, y * 1.2, 9) - 0.5) * 0.5
          const x = x0 + lean * y + amp * Math.sin(y * 52 + l * 0.7 - t * 2.4)
          if (s === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
      }
      ctx.stroke()
    },
  }
}
