import { inkGround, noise, random, range, type Program } from "./lib"

// Reaction diffusion style worms: light strokes on ink, thin at one end
// and swelling to a round head, with a few lone spots. Alive: they crawl.
export default function worms(seed: number): Program {
  const r = random(seed)
  const n = noise(seed + 2)
  const spacing = 0.006

  type Worm = { xs: number[]; ys: number[]; a: number; id: number; t: number; acc: number; head: number; curl: number }
  const list: Worm[] = []

  function advance(w: Worm, wrap: boolean) {
    const x = w.xs[w.xs.length - 1]
    const y = w.ys[w.ys.length - 1]
    w.t += 0.04
    w.a += w.curl + (n(w.t, w.id * 2.7) - 0.5) * 0.3
    let nx = x + Math.cos(w.a) * spacing
    let ny = y + Math.sin(w.a) * spacing
    if (wrap && (nx < -0.08 || nx > 1.08 || ny < -0.08 || ny > 1.08)) {
      // Leave one side, come back in on the other.
      nx = nx < -0.08 ? 1.07 : nx > 1.08 ? -0.07 : nx
      ny = ny < -0.08 ? 1.07 : ny > 1.08 ? -0.07 : ny
      const len = w.xs.length
      w.xs = Array(len).fill(nx)
      w.ys = Array(len).fill(ny)
      return
    }
    w.xs.push(nx)
    w.ys.push(ny)
    w.xs.shift()
    w.ys.shift()
  }

  for (let k = 0; k < 20; k++) {
    const len = k < 4 ? 2 : Math.round(range(r, 15, 50))
    const x = range(r, 0, 1)
    const y = range(r, 0, 1)
    const w: Worm = { xs: Array(len).fill(x), ys: Array(len).fill(y), a: r() * 6.3, id: k, t: r() * 40, acc: 0, head: range(r, 0.019, 0.025), curl: range(r, -0.05, 0.05) }
    for (let s = 0; s < len; s++) advance(w, false)
    list.push(w)
  }

  return {
    step(dt) {
      for (const w of list) {
        w.acc += dt * 0.022
        while (w.acc > spacing) {
          w.acc -= spacing
          advance(w, true)
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.beginPath()
      for (const w of list) {
        const len = w.xs.length
        for (let i = 0; i < len; i++) {
          // Thin tail, fuller body, round head.
          const p = len === 1 ? 1 : i / (len - 1)
          const rad = w.head * (0.5 + 0.5 * Math.pow(p, 0.6))
          ctx.moveTo(w.xs[i] + rad, w.ys[i])
          ctx.arc(w.xs[i], w.ys[i], rad, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    },
  }
}
