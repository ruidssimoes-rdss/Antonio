import { Clock, int, Mask, random, type Program } from "./lib"

// Pixel truchet: a 40 by 40 pixel grid in 5 by 5 cells, each solid,
// empty, a stepped half triangle or a one pixel diagonal. Alive: cells
// change kind one after another.
export default function pixelTruchet(seed: number): Program {
  const r = random(seed)
  const c = 5
  const n = 8
  const g = c * n
  const kinds = Array.from({ length: n * n }, () => pick())
  const cells = new Uint8Array(g * g)
  const clock = new Clock(0.12)
  let mask: Mask | null = null

  function pick() {
    const v = r()
    if (v < 0.22) return 0
    if (v < 0.42) return 1
    if (v < 0.86) return 2 + int(r, 4)
    return 6 + int(r, 4)
  }

  function ink(kind: number, i: number, j: number) {
    switch (kind) {
      case 0:
        return 0
      case 1:
        return 1
      case 2:
        return i + j < c ? 1 : 0
      case 3:
        return i + j >= c - 1 ? 1 : 0
      case 4:
        return i >= j ? 1 : 0
      case 5:
        return i <= j ? 1 : 0
      case 6:
        return i === j ? 1 : 0
      case 7:
        return i + j === c - 1 ? 1 : 0
      case 8:
        return i === j ? 0 : 1
      default:
        return i + j === c - 1 ? 0 : 1
    }
  }

  function paint(k: number) {
    const ci = k % n
    const cj = Math.floor(k / n)
    for (let j = 0; j < c; j++) {
      for (let i = 0; i < c; i++) cells[(cj * c + j) * g + ci * c + i] = ink(kinds[k], i, j)
    }
  }
  for (let k = 0; k < n * n; k++) paint(k)

  return {
    step(dt) {
      for (let t = clock.ticks(dt); t > 0; t--) {
        const k = int(r, n * n)
        kinds[k] = pick()
        paint(k)
      }
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
