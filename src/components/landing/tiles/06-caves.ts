import { fbm, Mask, noise, random, type Program } from "./lib"

// Pixel cave islands on a 40 by 40 grid, a bit more ink than ground.
// Alive: the cave field drifts, so islands erode, merge and split.
export default function caves(seed: number): Program {
  const n = noise(seed)
  const r = random(seed + 99)
  const g = 40
  const jitter = Float32Array.from({ length: g * g }, () => (r() - 0.5) * 0.05)
  const cells = new Uint8Array(g * g)
  let mask: Mask | null = null
  let t = 0

  function compute() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        const v = fbm(n, i / 18, j / 18, t, 2) + jitter[j * g + i]
        cells[j * g + i] = v < 0.53 ? 1 : 0
      }
    }
  }
  compute()

  return {
    step(dt) {
      t += dt * 0.15
      compute()
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
