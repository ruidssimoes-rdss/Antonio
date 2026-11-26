import { clamp, random, range, type Program } from "./lib"

// Delaunay mesh: a net of points joined by thin edges into triangles, a few
// of them filled, with a dot at every point. Alive: the points wander and
// the mesh triangulates again around them every frame.
export default function delaunay(seed: number): Program {
  const r = random(seed)
  const count = 46
  const xs: number[] = []
  const ys: number[] = []
  const vx: number[] = []
  const vy: number[] = []
  const speed = 0.018
  for (let tries = 0; xs.length < count && tries < count * 80; tries++) {
    const x = range(r, -0.08, 1.08)
    const y = range(r, -0.08, 1.08)
    if (xs.some((px, i) => Math.hypot(px - x, ys[i] - y) < 0.11)) continue
    const a = r() * Math.PI * 2
    xs.push(x)
    ys.push(y)
    vx.push(Math.cos(a) * speed)
    vy.push(Math.sin(a) * speed)
  }
  const n = xs.length

  // Bowyer Watson with a super triangle at indices n, n + 1, n + 2.
  const px = new Float64Array(n + 3)
  const py = new Float64Array(n + 3)
  const triangulate = () => {
    for (let i = 0; i < n; i++) {
      px[i] = xs[i]
      py[i] = ys[i]
    }
    px[n] = -10
    py[n] = -10
    px[n + 1] = 12
    py[n + 1] = -10
    px[n + 2] = 0.5
    py[n + 2] = 12
    let tris: number[][] = [[n, n + 1, n + 2]]
    for (let i = 0; i < n; i++) {
      const bad: number[][] = []
      const keep: number[][] = []
      for (const tri of tris) (inCircle(tri, px[i], py[i]) ? bad : keep).push(tri)
      // Edges of the hole: those used by only one bad triangle.
      const edges = new Map<string, [number, number]>()
      for (const [a, b, c] of bad) {
        for (const [p, q] of [
          [a, b],
          [b, c],
          [c, a],
        ]) {
          const key = p < q ? `${p},${q}` : `${q},${p}`
          if (edges.has(key)) edges.delete(key)
          else edges.set(key, [p, q])
        }
      }
      for (const [p, q] of edges.values()) keep.push([p, q, i])
      tris = keep
    }
    return tris.filter(([a, b, c]) => a < n && b < n && c < n)
  }

  const inCircle = ([a, b, c]: number[], x: number, y: number) => {
    const ax = px[a] - x
    const ay = py[a] - y
    const bx = px[b] - x
    const by = py[b] - y
    const cx = px[c] - x
    const cy = py[c] - y
    const det =
      (ax * ax + ay * ay) * (bx * cy - cx * by) -
      (bx * bx + by * by) * (ax * cy - cx * ay) +
      (cx * cx + cy * cy) * (ax * by - bx * ay)
    const orient = (px[b] - px[a]) * (py[c] - py[a]) - (py[b] - py[a]) * (px[c] - px[a])
    return orient > 0 ? det > 0 : det < 0
  }

  // A triangle is filled by its three points, so it stays filled while it
  // lasts, and only while it is small, so the fills stay a few.
  const filled = ([a, b, c]: number[]) => {
    const lo = Math.min(a, b, c)
    const hi = Math.max(a, b, c)
    if ((lo * 31 + hi * 17 + (a + b + c) * 7 + seed) % 5 !== 0) return false
    const area = Math.abs((xs[b] - xs[a]) * (ys[c] - ys[a]) - (ys[b] - ys[a]) * (xs[c] - xs[a])) / 2
    return area < 0.012
  }

  let tris = triangulate()

  return {
    step(dt) {
      for (let i = 0; i < n; i++) {
        const a = Math.atan2(vy[i], vx[i]) + (r() - 0.5) * 1.6 * dt
        vx[i] = Math.cos(a) * speed
        vy[i] = Math.sin(a) * speed
        // Close neighbours push apart, so the points never bunch up.
        for (let j = 0; j < n; j++) {
          if (j === i) continue
          const dx = xs[i] - xs[j]
          const dy = ys[i] - ys[j]
          const d = Math.hypot(dx, dy)
          if (d > 0 && d < 0.12) {
            const push = ((0.12 - d) / 0.12) * 0.04 * dt
            xs[i] += (dx / d) * push
            ys[i] += (dy / d) * push
          }
        }
        xs[i] += vx[i] * dt
        ys[i] += vy[i] * dt
        if (xs[i] < -0.1 || xs[i] > 1.1) vx[i] = -vx[i]
        if (ys[i] < -0.1 || ys[i] > 1.1) vy[i] = -vy[i]
        xs[i] = clamp(xs[i], -0.1, 1.1)
        ys[i] = clamp(ys[i], -0.1, 1.1)
      }
      if (dt > 0) tris = triangulate()
    },
    draw(ctx) {
      ctx.beginPath()
      for (const tri of tris) {
        if (!filled(tri)) continue
        const [a, b, c] = tri
        ctx.moveTo(xs[a], ys[a])
        ctx.lineTo(xs[b], ys[b])
        ctx.lineTo(xs[c], ys[c])
        ctx.closePath()
      }
      ctx.fill()
      ctx.lineWidth = 0.0055
      ctx.lineJoin = "round"
      ctx.beginPath()
      for (const [a, b, c] of tris) {
        ctx.moveTo(xs[a], ys[a])
        ctx.lineTo(xs[b], ys[b])
        ctx.lineTo(xs[c], ys[c])
        ctx.closePath()
      }
      ctx.stroke()
      ctx.beginPath()
      for (let i = 0; i < n; i++) {
        ctx.moveTo(xs[i] + 0.014, ys[i])
        ctx.arc(xs[i], ys[i], 0.014, 0, Math.PI * 2)
      }
      ctx.fill()
    },
  }
}
