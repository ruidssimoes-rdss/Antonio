import { int, random, type Program } from "./lib"

// Circuit board: traces walk a grid in eight directions, mostly straight,
// turning only by 45 degrees, never crossing, with a round pad at each end.
// Alive: the oldest trace pulls back into its first pad and a new one grows
// out across the free space.
export default function circuit(seed: number): Program {
  const r = random(seed)
  const n = 18
  // Nodes run one step past each edge so traces leave the tile.
  const size = n + 3
  const pos = (i: number) => (i - 1) / n
  const used = new Uint8Array(size * size)
  // A diagonal step claims its grid cell so no other diagonal crosses it.
  const cross = new Uint8Array(size * size)
  const dirs = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1],
  ]

  type Trace = { path: number[]; cells: number[]; shown: number; state: "grow" | "done" | "shrink" }
  const traces: Trace[] = []

  const free = (a: number, d: number) => {
    const i = (a % size) + dirs[d][0]
    const j = Math.floor(a / size) + dirs[d][1]
    if (i < 0 || j < 0 || i >= size || j >= size) return -1
    const b = j * size + i
    if (used[b]) return -1
    if (d % 2) {
      const c = Math.min(j, j - dirs[d][1]) * size + Math.min(i, i - dirs[d][0])
      if (cross[c]) return -1
    }
    return b
  }

  const claim = (b: number, d: number, cells: number[]) => {
    used[b] = 1
    if (d % 2) {
      const i = b % size
      const j = Math.floor(b / size)
      const c = Math.min(j, j - dirs[d][1]) * size + Math.min(i, i - dirs[d][0])
      cross[c] = 1
      cells.push(c)
    }
  }

  const spawn = (state: Trace["state"]) => {
    for (let tries = 0; tries < 40; tries++) {
      const a = int(r, size * size)
      if (used[a]) continue
      let d = int(r, 8)
      const path = [a]
      const cells: number[] = []
      used[a] = 1
      const want = 4 + int(r, 14)
      while (path.length < want) {
        const cur = path[path.length - 1]
        const turn = r() < 0.72 ? 0 : r() < 0.5 ? 1 : -1
        const options = turn === 0 ? [0, 1, -1] : [turn, 0, -turn]
        let moved = false
        for (const o of options) {
          const nd = (d + o + 8) % 8
          const b = free(cur, nd)
          if (b < 0) continue
          claim(b, nd, cells)
          path.push(b)
          d = nd
          moved = true
          break
        }
        if (!moved) break
      }
      if (path.length < 3) {
        for (const p of path) used[p] = 0
        for (const c of cells) cross[c] = 0
        continue
      }
      traces.push({ path, cells, shown: state === "done" ? path.length - 1 : 0, state })
      return true
    }
    return false
  }

  for (let k = 0; k < 90; k++) spawn("done")

  const speed = 5
  let clock = 0

  return {
    step(dt) {
      clock += dt
      if (clock > 1.1) {
        clock = 0
        const oldest = traces.find((tr) => tr.state === "done")
        if (oldest) oldest.state = "shrink"
      }
      for (let k = traces.length - 1; k >= 0; k--) {
        const tr = traces[k]
        if (tr.state === "grow") {
          tr.shown = Math.min(tr.path.length - 1, tr.shown + speed * dt)
          if (tr.shown >= tr.path.length - 1) tr.state = "done"
        } else if (tr.state === "shrink") {
          tr.shown -= speed * dt
          if (tr.shown <= 0) {
            for (const p of tr.path) used[p] = 0
            for (const c of tr.cells) cross[c] = 0
            traces.splice(k, 1)
            spawn("grow")
          }
        }
      }
    },
    draw(ctx) {
      ctx.lineWidth = 0.013
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.beginPath()
      const ends: number[] = []
      for (const tr of traces) {
        const p = tr.path
        const shown = Math.max(0, tr.shown)
        const whole = Math.floor(shown)
        const x = (a: number) => pos(a % size)
        const y = (a: number) => pos(Math.floor(a / size))
        ctx.moveTo(x(p[0]), y(p[0]))
        for (let i = 1; i <= whole; i++) ctx.lineTo(x(p[i]), y(p[i]))
        const f = shown - whole
        if (f > 0 && whole + 1 < p.length) {
          const a = p[whole]
          const b = p[whole + 1]
          ctx.lineTo(x(a) + (x(b) - x(a)) * f, y(a) + (y(b) - y(a)) * f)
        }
        ends.push(x(p[0]), y(p[0]))
        if (tr.state === "done") ends.push(x(p[p.length - 1]), y(p[p.length - 1]))
      }
      ctx.stroke()
      // Pads: thick rings with a light hole.
      ctx.lineWidth = 0.014
      ctx.beginPath()
      for (let k = 0; k < ends.length; k += 2) {
        ctx.moveTo(ends[k] + 0.0125, ends[k + 1])
        ctx.arc(ends[k], ends[k + 1], 0.0125, 0, Math.PI * 2)
      }
      ctx.stroke()
    },
  }
}
