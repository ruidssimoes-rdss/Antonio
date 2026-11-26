import { clamp, fbm, Mask, noise, sample, type Program } from "./lib"

// Ragged eroded blobs, stretched sideways, about half ink. Alive: the field
// streams sideways and the edges erode and refill.
export default function eroded(seed: number): Program {
  const n = noise(seed)
  const g = 64
  const grid = new Float32Array(g * g)
  let mask: Mask | null = null
  let t = 0

  function compute() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        const x = i / (g - 1)
        const y = j / (g - 1)
        const base = fbm(n, x * 1.1 - t * 0.5, y * 6.5, t * 0.3, 3)
        const ragged = n(x * 5 + 40, y * 28, t) * 0.14
        grid[j * g + i] = base + ragged
      }
    }
  }
  compute()

  return {
    step(dt) {
      t += dt * 0.12
      compute()
    },
    draw(ctx) {
      mask ??= new Mask(128)
      mask.fill((x, y) => clamp((sample(grid, g, x, y) - 0.56) / 0.012 + 0.5))
      mask.draw(ctx)
    },
  }
}
