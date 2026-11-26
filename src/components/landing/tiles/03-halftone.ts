import { fbm, noise, type Program } from "./lib"

// Halftone field: a grid of dots turned 45 degrees whose size follows a
// smooth noise field, from specks to dots that merge into solid ink.
// Alive: the field flows across the grid.
export default function halftone(seed: number): Program {
  const n = noise(seed)
  const count = 30
  const span = Math.SQRT2
  const cell = span / count
  const cos = Math.SQRT1_2
  let t = 0

  return {
    step(dt) {
      t += dt * 0.12
    },
    draw(ctx) {
      ctx.beginPath()
      for (let j = 0; j <= count; j++) {
        for (let i = 0; i <= count; i++) {
          // Grid in turned space, centred on the tile.
          const u = (i - count / 2) * cell
          const v = (j - count / 2) * cell
          const x = 0.5 + (u - v) * cos
          const y = 0.5 + (u + v) * cos
          if (x < -cell || x > 1 + cell || y < -cell || y > 1 + cell) continue
          const f = fbm(n, x * 2.6 + t, y * 2.6 + t * 0.4, t * 0.6, 2)
          const level = Math.min(1, Math.max(0, (f - 0.2) / 0.5))
          const rad = cell * 0.66 * Math.sqrt(level)
          if (rad < cell * 0.07) continue
          ctx.moveTo(x + rad, y)
          ctx.arc(x, y, rad, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    },
  }
}
