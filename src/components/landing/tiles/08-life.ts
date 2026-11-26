import { Clock, inkGround, int, Mask, random, type Program } from "./lib"

// Sparse Game of Life on a 40 by 40 grid, light cells on ink. Alive: it
// steps about ten generations a second and drops a fresh soup when quiet.
export default function life(seed: number): Program {
  const r = random(seed)
  const g = 40
  let cells = new Uint8Array(g * g)
  let next = new Uint8Array(g * g)
  const clock = new Clock(0.1)
  let mask: Mask | null = null
  let sinceSoup = 0

  function soup() {
    const cx = int(r, g)
    const cy = int(r, g)
    for (let j = -4; j <= 4; j++) {
      for (let i = -4; i <= 4; i++) {
        if (r() < 0.38) cells[((cy + j + g) % g) * g + ((cx + i + g) % g)] = 1
      }
    }
  }

  function generation() {
    let alive = 0
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        let sum = 0
        for (let dj = -1; dj <= 1; dj++) {
          const row = ((j + dj + g) % g) * g
          for (let di = -1; di <= 1; di++) {
            if (di || dj) sum += cells[row + ((i + di + g) % g)]
          }
        }
        const k = j * g + i
        const on = sum === 3 || (sum === 2 && cells[k] === 1) ? 1 : 0
        next[k] = on
        alive += on
      }
    }
    ;[cells, next] = [next, cells]
    return alive
  }

  for (let k = 0; k < 14; k++) soup()
  for (let k = 0; k < 12; k++) generation()

  return {
    step(dt) {
      for (let k = clock.ticks(dt); k > 0; k--) {
        const alive = generation()
        sinceSoup += 0.1
        if (alive < 160 || sinceSoup > 4) {
          soup()
          sinceSoup = 0
        }
      }
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      inkGround(ctx)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
