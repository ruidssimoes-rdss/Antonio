import { inkGround, noise, random, range, type Program } from "./lib"

// Regular diagonal hatching, light on ink: steep parallel lines with a few
// breaks, crossed in patches by a second, nearly flat set of lines on a
// regular pitch, with small star crossings here and there. Alive: the
// patches of crossing lines and the stars spread, shrink and move.
export default function hatching(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 9)
  // Main direction: up and to the right, steep.
  const dx = Math.cos(-Math.PI / 3)
  const dy = Math.sin(-Math.PI / 3)
  const pitch = 0.075
  // Crossing direction: nearly flat, rising a little to the right.
  const cy = Math.tan(-0.16)
  const rowPitch = 0.062
  // Star strokes cross the main lines the other way.
  const sx = Math.cos(1.2)
  const sy = Math.sin(1.2)

  type Line = { o: number; gaps: [number, number][] }
  const lines: Line[] = []
  for (let o = -0.95; o < 1.05; o += pitch) {
    const gaps: [number, number][] = []
    if (r() < 0.45) {
      const at = range(r, 0, 1.4)
      gaps.push([at, at + range(r, 0.03, 0.12)])
    }
    lines.push({ o, gaps })
  }

  // Crossing rows are cut into cells one main pitch long; a cell is drawn
  // where the slow field is high, so cells join into patches.
  const cell = pitch
  let z = r() * 50

  return {
    step(dt) {
      z += dt * 0.12
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.lineCap = "butt"
      ctx.lineWidth = 0.017
      ctx.beginPath()
      // Each main line starts below the tile at (o, 1.05) and runs 1.6 long.
      for (const l of lines) {
        let from = 0
        for (const [a, b] of [...l.gaps, [1.6, 1.6] as [number, number]]) {
          if (a > from) {
            ctx.moveTo(l.o + dx * from, 1.05 + dy * from)
            ctx.lineTo(l.o + dx * a, 1.05 + dy * a)
          }
          from = b
        }
      }
      ctx.stroke()

      ctx.lineWidth = 0.012
      ctx.beginPath()
      const stars: [number, number][] = []
      for (let k = -2; k * rowPitch < 1.3; k++) {
        // Row k passes through (0, y0) and rises cy per unit of x.
        const y0 = k * rowPitch
        let run = -1
        for (let m = -2; m * cell < 1.25; m++) {
          const px = m * cell + cell / 2
          const py = y0 + cy * px
          const on = n(px * 5, py * 5, z) > 0.5
          if (on && run < 0) run = m
          if ((!on || (m + 1) * cell >= 1.25) && run >= 0) {
            const end = on ? m + 1 : m
            ctx.moveTo(run * cell, y0 + cy * run * cell)
            ctx.lineTo(end * cell, y0 + cy * end * cell)
            run = -1
          }
          if (on && n(px * 9, py * 9, z * 1.6 + 30) > 0.68) stars.push([px, py])
        }
      }
      ctx.stroke()

      // Stars: a short stroke the other way through a crossing.
      ctx.lineWidth = 0.011
      ctx.beginPath()
      for (const [px, py] of stars) {
        const h = 0.04
        ctx.moveTo(px - sx * h, py - sy * h)
        ctx.lineTo(px + sx * h, py + sy * h)
      }
      ctx.stroke()
    },
  }
}
