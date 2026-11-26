import { Clock, int, Mask, random, type Program } from "./lib"

// Dense labyrinth of short pixel walls: the Mazectric cellular automaton
// (born on 3, survives on 1 to 4) on a 50 by 50 grid. Alive: it steps
// on, and small patches are stirred so the corridors keep rerouting.
export default function labyrinth(seed: number): Program {
  const r = random(seed)
  const g = 50
  let cells = new Uint8Array(g * g)
  let next = new Uint8Array(g * g)
  const clock = new Clock(0.11)
  let mask: Mask | null = null

  function generation() {
    for (let j = 0; j < g; j++) {
      for (let i = 0; i < g; i++) {
        let sum = 0
        for (let dj = -1; dj <= 1; dj++) {
          const row = ((j + dj + g) % g) * g
          for (let di = -1; di <= 1; di++) if (di || dj) sum += cells[row + ((i + di + g) % g)]
        }
        const k = j * g + i
        next[k] = cells[k] ? (sum >= 1 && sum <= 4 ? 1 : 0) : sum === 3 ? 1 : 0
      }
    }
    ;[cells, next] = [next, cells]
  }

  function stir() {
    const cx = int(r, g)
    const cy = int(r, g)
    for (let j = -2; j <= 2; j++) {
      for (let i = -2; i <= 2; i++) cells[((cy + j + g) % g) * g + ((cx + i + g) % g)] = r() < 0.5 ? 1 : 0
    }
  }

  for (let k = 0; k < g * g; k++) cells[k] = r() < 0.4 ? 1 : 0
  for (let k = 0; k < 60; k++) generation()

  return {
    step(dt) {
      for (let k = clock.ticks(dt); k > 0; k--) {
        stir()
        generation()
      }
    },
    draw(ctx) {
      mask ??= new Mask(g, false)
      mask.cells(cells)
      mask.draw(ctx)
    },
  }
}
