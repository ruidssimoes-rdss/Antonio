import type { Program } from "./lib"

// Hilbert curve at depth 4: one thick line that fills the square without
// crossing itself. Alive: the curve wipes away from its start, then draws
// itself again along its path, holding a moment when whole.
export default function hilbert(seed: number): Program {
  const order = 4
  const side = 1 << order
  const total = side * side
  const xs = new Float32Array(total)
  const ys = new Float32Array(total)
  for (let d = 0; d < total; d++) {
    // Standard index to point walk.
    let x = 0
    let y = 0
    let rest = d
    for (let s = 1; s < side; s *= 2) {
      const rx = 1 & (rest >> 1)
      const ry = 1 & (rest ^ rx)
      if (ry === 0) {
        if (rx === 1) {
          x = s - 1 - x
          y = s - 1 - y
        }
        const k = x
        x = y
        y = k
      }
      x += s * rx
      y += s * ry
      rest >>= 2
    }
    xs[d] = (x + 0.5) / side
    // Flip so the open side faces the top, and vary it per seed.
    ys[d] = seed % 2 ? (y + 0.5) / side : 1 - (y + 0.5) / side
  }

  const last = total - 1
  const speed = last / 8
  // Visible from tail to head, in segments along the path.
  let tail = 0
  let head = last
  let phase: "hold" | "wipe" | "draw" = "hold"
  let clock = 0

  const point = (p: number) => {
    const i = Math.min(last - 1, Math.floor(p))
    const f = p - i
    return [xs[i] + (xs[i + 1] - xs[i]) * f, ys[i] + (ys[i + 1] - ys[i]) * f]
  }

  return {
    step(dt) {
      if (phase === "hold") {
        clock += dt
        if (clock > 1.2) {
          clock = 0
          phase = "wipe"
        }
      } else if (phase === "wipe") {
        tail = Math.min(last, tail + speed * dt)
        if (tail >= last) {
          tail = 0
          head = 0
          phase = "draw"
        }
      } else {
        head = Math.min(last, head + speed * dt)
        if (head >= last) phase = "hold"
      }
    },
    draw(ctx) {
      if (head - tail < 0.01) return
      ctx.lineWidth = 0.46 / side
      ctx.lineCap = "square"
      ctx.lineJoin = "miter"
      ctx.beginPath()
      const [x0, y0] = point(tail)
      ctx.moveTo(x0, y0)
      for (let i = Math.floor(tail) + 1; i < head; i++) ctx.lineTo(xs[i], ys[i])
      const [x1, y1] = point(head)
      ctx.lineTo(x1, y1)
      ctx.stroke()
    },
  }
}
