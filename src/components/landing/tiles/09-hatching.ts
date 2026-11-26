import { inkGround, random, range, type Program } from "./lib"

// Steep diagonal hatching, light on ink, with gaps, and short crossing
// strokes laid over it. Alive: the crossings grow, hold and fade back.
export default function hatching(seed: number): Program {
  const r = random(seed)
  // Main direction: up and to the right, steep.
  const dx = Math.cos(-Math.PI / 3)
  const dy = Math.sin(-Math.PI / 3)
  // Crossing direction: nearly flat, rising a little.
  const cx = Math.cos(-0.22)
  const cy = Math.sin(-0.22)

  type Line = { o: number; gaps: [number, number][] }
  const lines: Line[] = []
  for (let o = -0.9; o < 1.1; o += 0.08) {
    const gaps: [number, number][] = []
    const count = r() < 0.5 ? 1 : 2
    for (let k = 0; k < count; k++) {
      const at = range(r, 0, 1.6)
      gaps.push([at, at + range(r, 0.04, 0.2)])
    }
    lines.push({ o, gaps: gaps.sort((a, b) => a[0] - b[0]) })
  }

  type Cross = { x: number; y: number; len: number; age: number; life: number; steep: boolean }
  const crosses: Cross[] = []
  function spawn(c: Cross) {
    c.x = range(r, -0.05, 1.05)
    c.y = range(r, -0.05, 1.05)
    c.steep = r() < 0.25
    c.len = c.steep ? range(r, 0.06, 0.12) : range(r, 0.14, 0.42)
    c.life = range(r, 5, 9)
  }
  for (let k = 0; k < 52; k++) {
    const c = { x: 0, y: 0, len: 0, age: 0, life: 0, steep: false }
    spawn(c)
    c.age = r() * c.life
    crosses.push(c)
  }

  return {
    step(dt) {
      for (const c of crosses) {
        c.age += dt
        if (c.age > c.life) {
          spawn(c)
          c.age = 0
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.lineWidth = 0.015
      ctx.lineCap = "butt"
      ctx.beginPath()
      // Each main line starts below the tile at (o, 1.05) and runs 1.6 long.
      for (const l of lines) {
        const sx = l.o
        const sy = 1.05
        let from = 0
        for (const [a, b] of [...l.gaps, [1.6, 1.6] as [number, number]]) {
          if (a > from) {
            ctx.moveTo(sx + dx * from, sy + dy * from)
            ctx.lineTo(sx + dx * a, sy + dy * a)
          }
          from = b
        }
      }
      ctx.stroke()

      ctx.lineWidth = 0.011
      ctx.lineCap = "round"
      ctx.beginPath()
      for (const c of crosses) {
        const p = c.age / c.life
        const grow = Math.min(1, p / 0.3, (1 - p) / 0.3)
        const e = grow * grow * (3 - 2 * grow)
        const h = (c.len / 2) * e
        if (h < 0.002) continue
        const ux = c.steep ? Math.cos(-2.1) : cx
        const uy = c.steep ? Math.sin(-2.1) : cy
        ctx.moveTo(c.x - ux * h, c.y - uy * h)
        ctx.lineTo(c.x + ux * h, c.y + uy * h)
      }
      ctx.stroke()
    },
  }
}
