import { random, range, type Program } from "./lib"

// Harmonograph: one long thin line traced by two damped pendulums per axis.
// The first pair swings at nearly the same rate on both axes, so the line
// circles; the second pair near a simple ratio folds the circles into loops.
// Everything decays slowly toward the centre. Alive: frequencies and phases
// drift slowly, so the figure turns and refolds.
export default function harmonograph(seed: number): Program {
  const r = random(seed)
  const ratio = [3, 1.5, 2, 4][seed % 4]
  // Pendulums: x main, x second, y main, y second.
  const start = r() * Math.PI * 2
  const pendulums = [1, ratio, 1, ratio].map((f, k) => ({
    a: k % 2 ? range(r, 0.1, 0.13) : range(r, 0.33, 0.35),
    f: f + range(r, -0.012, 0.012),
    // The y main swing runs a quarter turn behind x, so the line circles.
    p: k === 0 ? start : k === 2 ? start + Math.PI / 2 + range(r, -0.25, 0.25) : r() * Math.PI * 2,
    d: range(r, 0.004, 0.0055),
    drift: range(r, 0.05, 0.09),
    wobble: r() * Math.PI * 2,
  }))
  const samples = 5000
  const length = 360
  let t = 0

  return {
    step(dt) {
      t += dt
    },
    draw(ctx) {
      const live = pendulums.map((p, k) => ({
        a: p.a,
        d: p.d,
        f: p.f + 0.0025 * (Math.sin(t * p.drift + p.wobble) - Math.sin(p.wobble)),
        // The main pair turns together so it keeps circling; the second
        // pair drifts on its own and refolds the loops.
        p: p.p + t * (k % 2 ? p.drift * 0.6 : 0.03),
      }))
      const at = (k: number, u: number) => {
        const p = live[k]
        return p.a * Math.sin(p.f * u + p.p) * Math.exp(-p.d * u)
      }
      ctx.lineWidth = 0.003
      ctx.lineJoin = "round"
      ctx.beginPath()
      for (let s = 0; s <= samples; s++) {
        const u = (s / samples) * length
        const x = 0.5 + at(0, u) + at(1, u)
        const y = 0.5 + at(2, u) + at(3, u)
        if (s === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    },
  }
}
