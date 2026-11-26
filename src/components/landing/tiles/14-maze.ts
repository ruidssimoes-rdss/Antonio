import { Clock, Maze, random, type Program } from "./lib"

// A square maze with thin ink walls. Alive: the maze rewires itself one
// wall at a time and is always a whole maze.
export default function maze(seed: number): Program {
  const r = random(seed)
  const n = 14
  const m = new Maze(r, n)
  const clock = new Clock(1 / 24)

  return {
    step(dt) {
      for (let k = clock.ticks(dt); k > 0; k--) m.shift()
    },
    draw(ctx) {
      const pad = 0.03
      const s = (1 - pad * 2) / n
      ctx.lineWidth = 0.0125
      ctx.lineCap = "square"
      ctx.beginPath()
      // Border with an opening top left and bottom right.
      ctx.moveTo(pad + s, pad)
      ctx.lineTo(1 - pad, pad)
      ctx.lineTo(1 - pad, 1 - pad - s)
      ctx.moveTo(1 - pad - s, 1 - pad)
      ctx.lineTo(pad, 1 - pad)
      ctx.lineTo(pad, pad)
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const k = j * n + i
          const x = pad + i * s
          const y = pad + j * s
          if (i < n - 1 && !m.open(k, k + 1)) {
            ctx.moveTo(x + s, y)
            ctx.lineTo(x + s, y + s)
          }
          if (j < n - 1 && !m.open(k, k + n)) {
            ctx.moveTo(x, y + s)
            ctx.lineTo(x + s, y + s)
          }
        }
      }
      ctx.stroke()
    },
  }
}
