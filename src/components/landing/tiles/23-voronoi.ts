import { cover, inkGround, Mask, random, roundedInside, Sites, voronoi, type Program } from "./lib"

// Voronoi cells, light with soft corners, split by ink gaps; about a
// quarter of the cells are left as ink. Alive: cells drift, divide and
// merge, and now and then one fills in or opens up.
export default function cells(seed: number): Program {
  const r = random(seed)
  const sites = new Sites(r, 56, 68, 0.016, 0.9)
  let mask: Mask | null = null

  return {
    step(dt) {
      sites.step(dt)
      // Slowly re-roll which cells are ink.
      for (let i = 0; i < sites.length; i++) {
        if (r() < dt * 0.04) sites.tag[i] = r()
      }
    },
    draw(ctx) {
      mask ??= new Mask(128)
      const px = 1 / mask.size
      const gap = 0.005
      voronoi(mask, sites, (_x, _y, i1, d1, d2, d3) => {
        if (sites.tag[i1] < 0.26) return 0
        const inside = roundedInside((d2 - d1) / 2 - gap, (d3 - d1) / 2 - gap, 0.008)
        return cover(-inside, px)
      })
      inkGround(ctx)
      mask.draw(ctx)
    },
  }
}
