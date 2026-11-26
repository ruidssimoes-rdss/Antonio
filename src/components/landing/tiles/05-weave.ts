import { inkGround, int, random, type Program } from "./lib"

// Basket weave: light bars on ink, each bar a domino two cells long, across
// or down. Alive: wherever two bars lie side by side in a square, they
// shrink away and regrow turned a quarter (a domino flip).
export default function weave(seed: number): Program {
  const r = random(seed)
  const n = 8
  // partner[k] is the other cell of the bar that cell k belongs to, or -1.
  const partner = new Int32Array(n * n).fill(-1)
  const order = Array.from({ length: n * n }, (_, k) => k).sort(() => r() - 0.5)
  for (const k of order) {
    if (partner[k] >= 0) continue
    const i = k % n
    const options = [i < n - 1 ? k + 1 : -1, i > 0 ? k - 1 : -1, k + n < n * n ? k + n : -1, k - n >= 0 ? k - n : -1].filter(
      (q) => q >= 0 && partner[q] < 0
    )
    if (!options.length) continue
    const q = options[int(r, options.length)]
    partner[k] = q
    partner[q] = k
  }

  // Bars as [a, b] with a the top left cell. size animates 1 to 0 to 1.
  const size = new Float32Array(n * n).fill(1)
  let flip: { cells: number[]; t: number } | null = null
  let clock = 0

  function tryFlip() {
    const i = int(r, n - 1)
    const j = int(r, n - 1)
    const a = j * n + i
    const b = a + 1
    const c = a + n
    const d = c + 1
    const across = partner[a] === b && partner[c] === d
    const down = partner[a] === c && partner[b] === d
    if (!across && !down) return
    flip = { cells: [a, b, c, d], t: 0 }
  }

  return {
    step(dt) {
      if (flip) {
        const before = flip.t
        flip.t = Math.min(1, flip.t + dt / 0.8)
        const [a, b, c, d] = flip.cells
        if (before < 0.5 && flip.t >= 0.5) {
          const across = partner[a] === b
          if (across) {
            partner[a] = c
            partner[c] = a
            partner[b] = d
            partner[d] = b
          } else {
            partner[a] = b
            partner[b] = a
            partner[c] = d
            partner[d] = c
          }
        }
        const s = Math.abs(flip.t - 0.5) * 2
        for (const k of flip.cells) size[k] = s
        if (flip.t >= 1) flip = null
      }
      clock += dt
      while (clock > 0.25) {
        clock -= 0.25
        if (!flip) for (let tries = 0; tries < 8 && !flip; tries++) tryFlip()
      }
    },
    draw(ctx) {
      inkGround(ctx)
      const s = 1 / n
      const bar = s * 0.46
      const end = s * 0.14
      ctx.beginPath()
      for (let k = 0; k < n * n; k++) {
        const q = partner[k]
        const i = k % n
        const j = Math.floor(k / n)
        const x = i * s
        const y = j * s
        const e = size[k]
        if (q < 0) {
          ctx.rect(x + (s - bar) / 2, y + end, bar, s - end * 2)
          continue
        }
        if (q < k) continue
        if (q === k + 1) {
          const len = (s * 2 - end * 2) * e
          ctx.rect(x + s - len / 2, y + (s - bar) / 2, len, bar)
        } else {
          const len = (s * 2 - end * 2) * e
          ctx.rect(x + (s - bar) / 2, y + s - len / 2, bar, len)
        }
      }
      ctx.fill()
    },
  }
}
