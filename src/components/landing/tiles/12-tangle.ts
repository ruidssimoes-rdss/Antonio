import { inkGround, noise, random, range, type Program } from "./lib"

// Tangled wandering curves, light on ink. Alive: each curve crawls on, its
// head writing new loops while its tail lets go.
export default function tangle(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 7)
  const seg = 0.007
  const length = 300

  type Walker = { xs: number[]; ys: number[]; a: number; id: number; t: number; acc: number }
  const walkers: Walker[] = []

  function advance(w: Walker) {
    const x = w.xs[w.xs.length - 1]
    const y = w.ys[w.ys.length - 1]
    w.t += 0.02
    w.a += (n(w.t, w.id * 3.1) - 0.5) * 0.4
    // Curves may run off the edge; once outside they turn back in.
    const toMid = Math.atan2(0.5 - y, 0.5 - x)
    const out = Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5))
    if (out > 0.5) {
      const diff = Math.atan2(Math.sin(toMid - w.a), Math.cos(toMid - w.a))
      w.a += diff * 0.06
    }
    w.xs.push(x + Math.cos(w.a) * seg)
    w.ys.push(y + Math.sin(w.a) * seg)
    if (w.xs.length > length) {
      w.xs.shift()
      w.ys.shift()
    }
  }

  for (let k = 0; k < 7; k++) {
    const w: Walker = { xs: [range(r, 0.1, 0.9)], ys: [range(r, 0.1, 0.9)], a: r() * 6.3, id: k, t: r() * 50, acc: 0 }
    for (let s = 0; s < length; s++) advance(w)
    walkers.push(w)
  }

  return {
    step(dt) {
      for (const w of walkers) {
        w.acc += dt * 0.16
        while (w.acc > seg) {
          w.acc -= seg
          advance(w)
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.lineWidth = 0.014
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.beginPath()
      for (const w of walkers) {
        ctx.moveTo(w.xs[0], w.ys[0])
        for (let i = 1; i < w.xs.length; i++) ctx.lineTo(w.xs[i], w.ys[i])
      }
      ctx.stroke()
    },
  }
}
