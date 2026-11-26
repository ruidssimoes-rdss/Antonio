import { random, range, type Program } from "./lib"

// Radial burst: wedge rays from a point off centre, of many lengths and
// widths, from hairlines to broad beams, with a small clear eye at the
// centre. Alive: each ray pulses in and out at its own pace.
export default function burst(seed: number): Program {
  const r = random(seed)
  const cx = range(r, 0.26, 0.36)
  const cy = range(r, 0.58, 0.7)
  const count = 132
  const rays = Array.from({ length: count }, (_, k) => {
    const long = r() < 0.35
    return {
      a: ((k + range(r, -0.35, 0.35)) / count) * Math.PI * 2,
      // Half the angular width, from hairline to broad.
      w: r() < 0.3 ? range(r, 0.012, 0.024) : range(r, 0.002, 0.008),
      inner: range(r, 0.035, 0.09),
      len: long ? range(r, 0.8, 1.2) : range(r, 0.18, 0.62),
      amp: range(r, 0.1, 0.24),
      speed: range(r, 0.5, 1.1),
      phase: r() * Math.PI * 2,
    }
  })
  let t = 0

  return {
    step(dt) {
      t += dt
    },
    draw(ctx) {
      ctx.beginPath()
      for (const ray of rays) {
        const len = ray.len * (1 + ray.amp * (Math.sin(t * ray.speed + ray.phase) - Math.sin(ray.phase)))
        const a0 = ray.a - ray.w
        const a1 = ray.a + ray.w
        ctx.moveTo(cx + Math.cos(ray.a) * ray.inner, cy + Math.sin(ray.a) * ray.inner)
        ctx.lineTo(cx + Math.cos(a0) * len, cy + Math.sin(a0) * len)
        ctx.lineTo(cx + Math.cos(a1) * len, cy + Math.sin(a1) * len)
        ctx.closePath()
      }
      ctx.fill()
    },
  }
}
