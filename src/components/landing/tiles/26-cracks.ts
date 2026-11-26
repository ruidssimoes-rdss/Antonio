import { cover, Mask, noise, random, roundedInside, Sites, voronoi, type Program } from "./lib"

// Cracked ground: ink cells with rounded corners split by thick light
// cracks that widen at the joins. Alive: the cells drift, split and close.
export default function cracks(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 5)
  const sites = new Sites(r, 30, 40, 0.014, 1.1)
  let mask: Mask | null = null
  let t = 0

  return {
    step(dt) {
      t += dt
      sites.step(dt)
    },
    draw(ctx) {
      mask ??= new Mask(128)
      const px = 1 / mask.size
      voronoi(mask, sites, (x, y, _i, d1, d2, d3) => {
        const gap = 0.006 + 0.008 * n(x * 6, y * 6, t * 0.05)
        const inside = roundedInside((d2 - d1) / 2 - gap, (d3 - d1) / 2 - gap, 0.016)
        return cover(-inside, px)
      })
      mask.draw(ctx)
    },
  }
}
