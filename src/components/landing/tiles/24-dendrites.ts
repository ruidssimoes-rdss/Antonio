import { int, Mask, random, type Program } from "./lib"

// Diffusion limited aggregation on a 64 by 64 grid: ink dendrites growing
// from a few seeds. Alive: walkers keep sticking on, and when the tile is
// full the biggest cluster draws its branches back in and seeds again.
export default function dendrites(seed: number): Program {
  const r = random(seed)
  const g = 64
  const owner = new Int16Array(g * g).fill(-1)
  const cells = new Uint8Array(g * g)
  type Cluster = { cx: number; cy: number; parts: number[]; radius: number; retiring: boolean }
  const clusters: Cluster[] = []
  const max = 820
  let total = 0
  let budget = 0

  function place(k: number, c: number) {
    owner[k] = c
    cells[k] = 1
    clusters[c].parts.push(k)
    const x = k % g
    const y = Math.floor(k / g)
    clusters[c].radius = Math.max(clusters[c].radius, Math.hypot(x - clusters[c].cx, y - clusters[c].cy))
    total++
  }

  function seedAt(c: number) {
    for (let tries = 0; tries < 40; tries++) {
      const x = 3 + int(r, g - 6)
      const y = 3 + int(r, g - 6)
      if (clusters.some((o, i) => i !== c && o.parts.length && Math.hypot(o.cx - x, o.cy - y) < 24)) continue
      clusters[c] = { cx: x, cy: y, parts: [], radius: 0, retiring: false }
      place(y * g + x, c)
      return
    }
    clusters[c] = { cx: int(r, g), cy: int(r, g), parts: [], radius: 0, retiring: false }
    place(clusters[c].cy * g + clusters[c].cx, c)
  }

  // One walker, launched near a growing cluster, walks until it touches ink.
  function walk() {
    const growing = clusters.map((c, i) => (c.retiring ? -1 : i)).filter((i) => i >= 0)
    if (!growing.length) return
    const c = clusters[growing[int(r, growing.length)]]
    const a = r() * Math.PI * 2
    const d = c.radius + 6
    let x = Math.round(c.cx + Math.cos(a) * d)
    let y = Math.round(c.cy + Math.sin(a) * d)
    for (let s = 0; s < 500; s++) {
      if (x < 1 || y < 1 || x > g - 2 || y > g - 2) return
      const k = y * g + x
      // Never walk through ink: a walker that lands on it is dropped.
      if (owner[k] >= 0) return
      const touch = owner[k - 1] >= 0 ? owner[k - 1] : owner[k + 1] >= 0 ? owner[k + 1] : owner[k - g] >= 0 ? owner[k - g] : owner[k + g]
      if (touch >= 0) {
        if (!clusters[touch].retiring) place(k, touch)
        return
      }
      const m = int(r, 4)
      if (m === 0) x++
      else if (m === 1) x--
      else if (m === 2) y++
      else y--
    }
  }

  for (let c = 0; c < 6; c++) seedAt(c)
  for (let k = 0; total < 700 && k < 20000; k++) walk()

  let mask: Mask | null = null

  return {
    step(dt) {
      budget += dt * 70
      for (; budget >= 1; budget--) {
        if (total > max && !clusters.some((c) => c.retiring)) {
          let oldest = 0
          for (let c = 1; c < clusters.length; c++) if (clusters[c].parts.length > clusters[oldest].parts.length) oldest = c
          clusters[oldest].retiring = true
        }
        const retiring = clusters.findIndex((c) => c.retiring)
        if (retiring >= 0) {
          // Retract the newest tips first, two for every one that grows.
          for (let q = 0; q < 2; q++) {
            const k = clusters[retiring].parts.pop()
            if (k === undefined) break
            owner[k] = -1
            cells[k] = 0
            total--
          }
          if (!clusters[retiring].parts.length) seedAt(retiring)
        }
        for (let q = 0; q < 3; q++) walk()
      }
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
