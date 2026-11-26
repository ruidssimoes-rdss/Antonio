import { Clock, Maze, random, type Program } from "./lib"

// Diagonal zigzag labyrinth: a maze turned 45 degrees with thick ink walls
// as wide as its light paths. Alive: the maze rewires itself wall by wall.
export default function zigzag(seed: number): Program {
  const r = random(seed)
  const n = 13
  const m = new Maze(r, n)
  const clock = new Clock(1 / 14)

  return {
    step(dt) {
      for (let k = clock.ticks(dt); k > 0; k--) m.shift()
    },
    draw(ctx) {
      const span = 1.5
      const s = span / n
      ctx.save()
      ctx.translate(0.5, 0.5)
      ctx.rotate(Math.PI / 4)
      ctx.translate(-span / 2, -span / 2)
      ctx.lineWidth = s * 0.38
      ctx.lineCap = "square"
      ctx.beginPath()
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const k = j * n + i
          const x = i * s
          const y = j * s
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
      ctx.restore()
    },
  }
}
