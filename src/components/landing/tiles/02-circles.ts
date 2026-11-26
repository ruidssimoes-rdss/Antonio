import { inkGround, random, range, type Program } from "./lib"

// Circle packing in many sizes, light rings on ink. Alive: circles drift,
// grow into free room, give way when crowded, and new small ones appear.
export default function circles(seed: number): Program {
  const r = random(seed)
  const gap = 0.012
  const x: number[] = []
  const y: number[] = []
  const rad: number[] = []
  const vx: number[] = []
  const vy: number[] = []

  function room(px: number, py: number, skip = -1) {
    let free = 0.21
    for (let i = 0; i < x.length; i++) {
      if (i === skip) continue
      free = Math.min(free, Math.hypot(x[i] - px, y[i] - py) - rad[i] - gap)
    }
    return free
  }

  function add(px: number, py: number, radius: number) {
    const a = r() * Math.PI * 2
    x.push(px)
    y.push(py)
    rad.push(radius)
    vx.push(Math.cos(a) * 0.012)
    vy.push(Math.sin(a) * 0.012)
  }

  for (let k = 0; k < 5000 && x.length < 170; k++) {
    const px = range(r, -0.1, 1.1)
    const py = range(r, -0.1, 1.1)
    const free = room(px, py)
    if (free > 0.009) add(px, py, free)
  }

  let clock = 0

  return {
    step(dt) {
      for (let i = 0; i < x.length; i++) {
        x[i] += vx[i] * dt
        y[i] += vy[i] * dt
        if (x[i] < -0.15 || x[i] > 1.15) vx[i] = -vx[i]
        if (y[i] < -0.15 || y[i] > 1.15) vy[i] = -vy[i]
      }
      // Each circle eases towards the room it has, capped at its size class.
      for (let i = x.length - 1; i >= 0; i--) {
        const free = room(x[i], y[i], i)
        const target = Math.min(free, 0.2)
        rad[i] += (target - rad[i]) * Math.min(1, dt * 2)
        if (rad[i] < 0.004) {
          for (const list of [x, y, rad, vx, vy]) list.splice(i, 1)
        }
      }
      clock += dt
      while (clock > 0.08) {
        clock -= 0.08
        const px = range(r, -0.05, 1.05)
        const py = range(r, -0.05, 1.05)
        if (x.length < 190 && room(px, py) > 0.012) add(px, py, 0.002)
      }
    },
    draw(ctx) {
      inkGround(ctx)
      for (let i = 0; i < x.length; i++) {
        const w = Math.max(0.004, rad[i] * 0.06)
        ctx.lineWidth = w
        ctx.beginPath()
        ctx.arc(x[i], y[i], Math.max(0.001, rad[i] - w / 2), 0, Math.PI * 2)
        ctx.stroke()
      }
    },
  }
}
