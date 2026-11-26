import { cover, Mask, noise, random, range, Sites, voronoi, type Program } from "./lib"

// Large cells walled by thick ink veins with thorns, on ground. Alive: the
// cells drift and divide, the veins and their thorns follow.
export default function thorns(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 3)
  const sites = new Sites(r, 6, 10, 0.018, 2.2)
  let mask: Mask | null = null
  let t = 0

  // Thorn anchors: each is pulled onto the nearest vein when drawn.
  const anchors = Array.from({ length: 40 }, () => ({ x: r(), y: r(), len: range(r, 0.035, 0.065), lean: range(r, -0.6, 0.6) }))

  return {
    step(dt) {
      t += dt
      sites.step(dt)
    },
    draw(ctx) {
      mask ??= new Mask(128)
      const px = 1 / mask.size
      voronoi(mask, sites, (x, y, _i, d1, d2) => {
        const e = (d2 - d1) / 2
        const w = 0.011 + 0.02 * n(x * 4, y * 4, t * 0.05)
        return cover(e - w, px)
      })
      mask.draw(ctx)

      // Thorns: a thin triangle off the vein, leaning along it.
      ctx.beginPath()
      for (const a of anchors) {
        let i1 = 0
        let i2 = 0
        let b1 = Infinity
        let b2 = Infinity
        for (let i = 0; i < sites.length; i++) {
          const d = Math.hypot(sites.x[i] - a.x, sites.y[i] - a.y)
          if (d < b1) {
            b2 = b1
            i2 = i1
            b1 = d
            i1 = i
          } else if (d < b2) {
            b2 = d
            i2 = i
          }
        }
        const nx0 = sites.x[i2] - sites.x[i1]
        const ny0 = sites.y[i2] - sites.y[i1]
        const len = Math.hypot(nx0, ny0) || 1
        const nx = nx0 / len
        const ny = ny0 / len
        const mx = (sites.x[i1] + sites.x[i2]) / 2
        const my = (sites.y[i1] + sites.y[i2]) / 2
        const s = (a.x - mx) * nx + (a.y - my) * ny
        const fx = a.x - nx * s
        const fy = a.y - ny * s
        const dir = s < 0 ? -1 : 1
        const tx = -ny
        const ty = nx
        const base = 0.011
        ctx.moveTo(fx - tx * base, fy - ty * base)
        ctx.lineTo(fx + tx * base, fy + ty * base)
        ctx.lineTo(fx + (nx * dir + tx * a.lean) * a.len, fy + (ny * dir + ty * a.lean) * a.len)
        ctx.closePath()
      }
      ctx.fill()
    },
  }
}
