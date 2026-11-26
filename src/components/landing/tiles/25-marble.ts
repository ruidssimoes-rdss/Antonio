import { clamp, inkGround, Mask, noise, sample, type Program } from "./lib"

// Marbled swirls: a domain-warped field cut into thin light veins on ink.
// Alive: the marble keeps folding over itself.
export default function marble(seed: number): Program {
  const n = noise(seed)
  const g = 90
  const grid = new Float32Array(g * g)
  let mask: Mask | null = null
  let t = 0

  function compute() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        const x = (i / (g - 1)) * 5
        const y = (j / (g - 1)) * 5
        const qx = n(x, y, t)
        const qy = n(x + 5.2, y + 1.3, t)
        grid[j * g + i] = n(x + 4 * qx, y + 4 * qy, t * 0.6) * 24 + qx * 6
      }
    }
  }
  compute()

  return {
    step(dt) {
      t += dt * 0.05
      compute()
    },
    draw(ctx) {
      mask ??= new Mask(128)
      mask.fill((x, y) => clamp((Math.sin(sample(grid, g, x, y)) - 0.72) / 0.14 + 0.5))
      inkGround(ctx)
      mask.draw(ctx)
    },
  }
}
