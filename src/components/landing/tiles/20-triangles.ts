import { int, random, type Program } from "./lib"

// Triangle truchet: a 10 by 10 grid where some cells hold a half square
// triangle in ink. Alive: triangles turn a quarter, appear and fade out.
export default function triangles(seed: number): Program {
  const r = random(seed)
  const n = 10
  const turn = Array.from({ length: n * n }, () => int(r, 4))
  const size = Float32Array.from({ length: n * n }, () => (r() < 0.42 ? 1 : 0))
  const target = Float32Array.from(size)
  const progress = new Float32Array(n * n).fill(1)
  let clock = 0

  return {
    step(dt) {
      for (let i = 0; i < n * n; i++) {
        if (progress[i] < 1) progress[i] = Math.min(1, progress[i] + dt / 0.6)
        size[i] += (target[i] - size[i]) * Math.min(1, dt * 4)
      }
      clock += dt
      while (clock > 0.11) {
        clock -= 0.11
        const i = int(r, n * n)
        if (progress[i] < 1) continue
        if (target[i] && r() < 0.7) {
          turn[i] += 1
          progress[i] = 0
        } else {
          target[i] = target[i] ? 0 : 1
        }
      }
    },
    draw(ctx) {
      const s = 1 / n
      ctx.beginPath()
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const k = j * n + i
          if (size[k] < 0.01) continue
          const p = progress[k]
          const a = (turn[k] - 1 + p * p * (3 - 2 * p)) * (Math.PI / 2)
          const cx = (i + 0.5) * s
          const cy = (j + 0.5) * s
          const h = (s / 2) * size[k] + 0.0006
          const cos = Math.cos(a)
          const sin = Math.sin(a)
          const pts = [
            [-h, -h],
            [h, -h],
            [-h, h],
          ]
          pts.forEach(([x, y], q) => {
            const px = cx + x * cos - y * sin
            const py = cy + x * sin + y * cos
            if (q === 0) ctx.moveTo(px, py)
            else ctx.lineTo(px, py)
          })
          ctx.closePath()
        }
      }
      ctx.fill()
    },
  }
}
