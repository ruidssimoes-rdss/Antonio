import { clamp, fbm, inkGround, Mask, noise, sample, type Program } from "./lib"

// Big smooth shapes of ink split by a meandering light river, with light
// shores at the edges. Alive: the river slowly winds and shifts.
export default function river(seed: number): Program {
  const n = noise(seed)
  const g = 40
  const grid = new Float32Array(g * g)
  let mask: Mask | null = null
  let t = 0

  function compute() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        grid[j * g + i] = fbm(n, (i / (g - 1)) * 1.9, (j / (g - 1)) * 1.9, t, 2)
      }
    }
  }
  compute()

  return {
    step(dt) {
      t += dt * 0.07
      compute()
    },
    draw(ctx) {
      mask ??= new Mask(128)
      const fw = 0.004
      mask.fill((x, y) => {
        const v = sample(grid, g, x, y)
        const band = Math.abs(v - 0.5) - 0.026
        const shore = 0.72 - v
        return Math.max(clamp(0.5 - band / fw), clamp(0.5 - shore / fw))
      })
      inkGround(ctx)
      mask.draw(ctx)
    },
  }
}
