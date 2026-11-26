import { inkGround, noise, random, range, type Program } from "./lib"

// A tangle of long wandering lines, light on ink: wide meanders with now
// and then a tight loop or a sharp kink, crossing each other and running
// off the edges. Alive: each line crawls on, its head writing new turns
// while its tail lets go.
export default function tangle(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 7)
  const seg = 0.008
  const length = 260

  type Walker = { xs: number[]; ys: number[]; a: number; id: number; t: number; acc: number }
  const walkers: Walker[] = []

  function advance(w: Walker) {
    const x = w.xs[w.xs.length - 1]
    const y = w.ys[w.ys.length - 1]
    w.t += 0.09
    // Gentle turning that changes side often, so lines meander.
    w.a += (n(w.t, w.id * 3.1) - 0.5) * 0.26
    // Now and then a sharp kink.
    if (r() < 0.006) w.a += range(r, -2.2, 2.2)
    // Lines may run off the edge; once well outside they turn back in.
    const out = Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5))
    if (out > 0.55) {
      const toMid = Math.atan2(0.5 - y, 0.5 - x)
      const diff = Math.atan2(Math.sin(toMid - w.a), Math.cos(toMid - w.a))
      w.a += diff * 0.12
    }
    w.xs.push(x + Math.cos(w.a) * seg)
    w.ys.push(y + Math.sin(w.a) * seg)
    if (w.xs.length > length) {
      w.xs.shift()
      w.ys.shift()
    }
  }

  for (let k = 0; k < 9; k++) {
    const w: Walker = { xs: [range(r, 0, 1)], ys: [range(r, 0, 1)], a: r() * 6.3, id: k, t: r() * 50, acc: 0 }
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
      ctx.lineWidth = 0.016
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
