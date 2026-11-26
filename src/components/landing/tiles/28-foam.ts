import { cover, Mask, random, roundedInside, Sites, voronoi, type Program } from "./lib"

// Foam: big rounded light bubbles pressed together, ink between them,
// thicker where three meet. Alive: the bubbles shift, split and merge.
export default function foam(seed: number): Program {
  const r = random(seed)
  const sites = new Sites(r, 15, 20, 0.014, 1.8)
  let mask: Mask | null = null

  return {
    step(dt) {
      sites.step(dt)
    },
    draw(ctx) {
      mask ??= new Mask(128)
      const px = 1 / mask.size
      const gap = 0.011
      voronoi(mask, sites, (_x, _y, _i, d1, d2, d3) => {
        const inside = roundedInside((d2 - d1) / 2 - gap, (d3 - d1) / 2 - gap, 0.035)
        return 1 - cover(-inside, px)
      })
      mask.draw(ctx)
    },
  }
}
