import { fbm, noise, type Program } from "./lib"

// Smooth contour lines of a slow field, ink on ground, bunching where the
// field is steep. Alive: the field breathes and the lines slide and merge.
export default function contours(seed: number): Program {
  const n = noise(seed)
  const g = 40
  const grid = new Float32Array(g * g)
  const levels = [0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68]
  let t = 0

  function compute() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        grid[j * g + i] = fbm(n, (i / (g - 1)) * 2.6, (j / (g - 1)) * 2.6, t, 2)
      }
    }
  }
  compute()

  return {
    step(dt) {
      t += dt * 0.1
      compute()
    },
    draw(ctx) {
      const s = 1 / (g - 1)
      ctx.lineWidth = 0.0095
      ctx.lineCap = "round"
      ctx.beginPath()
      // Marching squares, one segment per crossing pair, linear placement.
      for (const level of levels) {
        for (let j = 0; j < g - 1; j++) {
          for (let i = 0; i < g - 1; i++) {
            const a = grid[j * g + i]
            const b = grid[j * g + i + 1]
            const c = grid[(j + 1) * g + i + 1]
            const d = grid[(j + 1) * g + i]
            const pts: number[] = []
            const x = i * s
            const y = j * s
            if (a < level !== b < level) pts.push(x + ((level - a) / (b - a)) * s, y)
            if (b < level !== c < level) pts.push(x + s, y + ((level - b) / (c - b)) * s)
            if (d < level !== c < level) pts.push(x + ((level - d) / (c - d)) * s, y + s)
            if (a < level !== d < level) pts.push(x, y + ((level - a) / (d - a)) * s)
            for (let k = 0; k + 3 < pts.length; k += 4) {
              ctx.moveTo(pts[k], pts[k + 1])
              ctx.lineTo(pts[k + 2], pts[k + 3])
            }
          }
        }
      }
      ctx.stroke()
    },
  }
}
