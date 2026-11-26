import { noise, random, type Program } from "./lib"

// Ripple dunes: wavy parallel bands like wind ripples in sand, some thick,
// some thin, swelling and pinching along their length. Neighbours share
// one slow wave so they stay parallel. Alive: the bands creep across.
export default function dunes(seed: number): Program {
  const r = random(seed)
  const n = noise(seed)
  const pitch = 0.05
  const count = 32
  const span = pitch * count
  const samples = 56
  const bands = Array.from({ length: count }, (_, k) => ({
    y: -span / 2 + k * pitch,
    w: r() < 0.4 ? 0.036 : 0.016,
    id: r() * 50,
  }))
  const xs = new Float32Array(samples + 1)
  const top = new Float32Array(samples + 1)
  const bottom = new Float32Array(samples + 1)
  let t = 0

  return {
    step(dt) {
      t += dt
      for (const b of bands) {
        b.y += dt * 0.012
        if (b.y > span / 2) b.y -= span
      }
    },
    draw(ctx) {
      ctx.save()
      ctx.translate(0.5, 0.5)
      ctx.rotate(-0.32)
      ctx.beginPath()
      for (const b of bands) {
        if (Math.abs(b.y) > 0.78) continue
        for (let s = 0; s <= samples; s++) {
          const x = -0.78 + (s / samples) * 1.56
          // One broad swell shared by neighbours, plus the ripple's own sway.
          const wave =
            (n(x * 1.3 + 3, b.y * 0.9, 1 + t * 0.02) - 0.5) * 0.24 +
            0.018 * Math.sin(x * 7 + b.y * 9 + n(x * 2, b.y * 2, 7) * 4)
          const swell = n(x * 3.2, b.id, 11 + t * 0.03)
          const w = b.w * Math.max(0, Math.min(1.2, (swell - 0.12) * 1.9))
          xs[s] = x
          top[s] = b.y + wave - w / 2
          bottom[s] = b.y + wave + w / 2
        }
        ctx.moveTo(xs[0], top[0])
        for (let s = 1; s <= samples; s++) ctx.lineTo(xs[s], top[s])
        for (let s = samples; s >= 0; s--) ctx.lineTo(xs[s], bottom[s])
        ctx.closePath()
      }
      ctx.fill()
      ctx.restore()
    },
  }
}
