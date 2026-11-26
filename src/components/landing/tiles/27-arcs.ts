import type { Program } from "./lib"

// Stacked arcs: rows of half circles, each row shifted half an arch, every
// arch a nest of rainbow arcs. Alive: the arcs widen out of each centre,
// each row a step behind the one above, so the shift runs down the tile.
export default function arcs(seed: number): Program {
  const big = 0.1
  const nest = 4
  const width = 0.0115
  const rows = Math.ceil(1 / big) + 2
  const cols = Math.ceil(1 / (2 * big)) + 2
  const lag = 0.17
  let t = (seed % 7) * 0.05

  return {
    step(dt) {
      t += dt * 0.22
    },
    draw(ctx) {
      ctx.beginPath()
      for (let j = 0; j < rows; j++) {
        const y = j * big
        const shift = j % 2 ? big : 0
        const phase = (((t - j * lag) % 1) + 1) % 1
        for (let i = -1; i < cols; i++) {
          const x = shift + i * 2 * big
          for (let k = 0; k < nest; k++) {
            const u = (k + phase) / nest
            const rho = u * big
            // Thin out as an arc reaches the rim, so it leaves without a jump.
            const w = width * Math.min(1, (1 - u) * 5, u * 6)
            const out = rho + w / 2
            const inn = Math.max(0, rho - w / 2)
            if (w < 0.0008) continue
            ctx.moveTo(x - out, y)
            ctx.arc(x, y, out, Math.PI, Math.PI * 2)
            ctx.lineTo(x + inn, y)
            ctx.arc(x, y, inn, 0, Math.PI, true)
            ctx.closePath()
          }
        }
      }
      ctx.fill()
    },
  }
}
