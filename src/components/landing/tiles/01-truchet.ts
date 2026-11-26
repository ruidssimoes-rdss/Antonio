import { inkGround, int, random, type Program } from "./lib"

// Truchet quarter arcs on an 8 by 8 grid, light lines on ink. Alive: cells
// turn a quarter, one after another, so the paths keep rejoining.
export default function truchet(seed: number): Program {
  const r = random(seed)
  const n = 8
  const turn = Array.from({ length: n * n }, () => int(r, 2))
  const progress = new Float32Array(n * n).fill(1)
  let clock = 0

  return {
    step(dt) {
      for (let i = 0; i < progress.length; i++) {
        if (progress[i] < 1) progress[i] = Math.min(1, progress[i] + dt / 0.7)
      }
      clock += dt
      while (clock > 0.18) {
        clock -= 0.18
        const i = int(r, n * n)
        if (progress[i] < 1) continue
        turn[i] += 1
        progress[i] = 0
      }
    },
    draw(ctx) {
      inkGround(ctx)
      const s = 1 / n
      ctx.lineWidth = 0.021
      ctx.beginPath()
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const k = j * n + i
          const p = progress[k]
          const e = p * p * (3 - 2 * p)
          const a = (turn[k] - 1 + e) * (Math.PI / 2)
          const cx = (i + 0.5) * s
          const cy = (j + 0.5) * s
          const cos = Math.cos(a)
          const sin = Math.sin(a)
          // Two arcs around opposite corners, rotated about the cell centre.
          for (const [ox, oy] of [
            [-0.5, -0.5],
            [0.5, 0.5],
          ]) {
            const x = cx + (ox * cos - oy * sin) * s
            const y = cy + (ox * sin + oy * cos) * s
            const start = Math.atan2(cy - y, cx - x) - Math.PI / 4
            ctx.moveTo(x + Math.cos(start) * s * 0.5, y + Math.sin(start) * s * 0.5)
            ctx.arc(x, y, s * 0.5, start, start + Math.PI / 2)
          }
        }
      }
      ctx.stroke()
    },
  }
}
