import { clamp, inkGround, int, Mask, noise, random, type Program } from "./lib"

// A noisy cloud of light pixels on ink, dense in the middle, fraying out.
// Alive: pixels keep flipping while the cloud itself drifts.
export default function percolation(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 11)
  const g = 50
  const cells = new Uint8Array(g * g)
  let mask: Mask | null = null
  let t = 0
  let budget = 0

  // The cloud gathers towards the middle of the tile.
  const chance = (i: number, j: number) => {
    const centre = 1 - Math.hypot(i / g - 0.5, j / g - 0.55) * 1.6
    return clamp((n(i / 12, j / 12, t) * 0.6 + centre * 0.6 - 0.5) * 4) * 0.55
  }

  for (let j = 0; j < g; j++) {
    for (let i = 0; i < g; i++) cells[j * g + i] = r() < chance(i, j) ? 1 : 0
  }

  return {
    step(dt) {
      t += dt * 0.08
      budget += dt * 900
      for (; budget >= 1; budget--) {
        const i = int(r, g)
        const j = int(r, g)
        cells[j * g + i] = r() < chance(i, j) ? 1 : 0
      }
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      inkGround(ctx)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
