// Shared pieces for the tile programs. Every program draws in a unit square
// (0 to 1 on both axes) in any opaque colour; the Tile turns that coverage
// into the theme's ink. Programs that are mostly ink fill the square first
// and cut their pattern out with "destination-out".

export type Program = {
  /** Advance the pattern by dt seconds. */
  step(dt: number): void
  /** Draw the current state into a context already scaled to the unit square. */
  draw(ctx: CanvasRenderingContext2D): void
}

export type Create = (seed: number) => Program

export type Random = () => number

// mulberry32: small, fast, seeded.
export function random(seed: number): Random {
  let a = seed >>> 0 || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const range = (r: Random, a: number, b: number) => a + r() * (b - a)
export const int = (r: Random, n: number) => Math.floor(r() * n)
export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)

// Gaussian-ish sample from three uniforms.
export const gauss = (r: Random) => (r() + r() + r() - 1.5) / 1.5

// Coverage from a signed distance (negative inside) and a pixel width.
export const cover = (d: number, px: number) => clamp(0.5 - d / px)

// Seeded 3D value noise, 0 to 1.
export function noise(seed: number) {
  const r = random(seed)
  const perm = new Uint8Array(256)
  const vals = new Float32Array(256)
  for (let i = 0; i < 256; i++) {
    perm[i] = i
    vals[i] = r()
  }
  for (let i = 255; i > 0; i--) {
    const j = int(r, i + 1)
    const t = perm[i]
    perm[i] = perm[j]
    perm[j] = t
  }
  const h = (i: number, j: number, k: number) =>
    vals[perm[(perm[(perm[i & 255] + j) & 255] + k) & 255]]
  const f = (t: number) => t * t * (3 - 2 * t)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  return (x: number, y: number, z = 0) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const zi = Math.floor(z)
    const u = f(x - xi)
    const v = f(y - yi)
    const w = f(z - zi)
    const a = lerp(lerp(h(xi, yi, zi), h(xi + 1, yi, zi), u), lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v)
    const b = lerp(
      lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u),
      lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u),
      v
    )
    return lerp(a, b, w)
  }
}

export type Noise = ReturnType<typeof noise>

export function fbm(n: Noise, x: number, y: number, z: number, octaves = 3) {
  let sum = 0
  let amp = 0.5
  let norm = 0
  for (let o = 0; o < octaves; o++) {
    sum += n(x, y, z + o * 17.3) * amp
    norm += amp
    x *= 2
    y *= 2
    amp *= 0.5
  }
  return sum / norm
}

// A small offscreen alpha image, drawn over the unit square. Smooth masks
// are upscaled with filtering; pixel masks keep hard pixels.
export class Mask {
  readonly size: number
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private image: ImageData
  private smooth: boolean

  constructor(size: number, smooth = true) {
    this.size = size
    this.smooth = smooth
    this.canvas = document.createElement("canvas")
    this.canvas.width = size
    this.canvas.height = size
    const ctx = this.canvas.getContext("2d")
    if (!ctx) throw new Error("No 2D context")
    this.ctx = ctx
    this.image = ctx.createImageData(size, size)
  }

  /** fn gets the pixel centre in unit space and returns coverage 0 to 1. */
  fill(fn: (x: number, y: number) => number) {
    const d = this.image.data
    const s = this.size
    let p = 3
    for (let j = 0; j < s; j++) {
      const y = (j + 0.5) / s
      for (let i = 0; i < s; i++) {
        d[p] = fn((i + 0.5) / s, y) * 255
        p += 4
      }
    }
  }

  /** One byte per pixel, nonzero is covered. */
  cells(grid: ArrayLike<number>) {
    const d = this.image.data
    for (let i = 0, p = 3; i < grid.length; i++, p += 4) d[p] = grid[i] ? 255 : 0
  }

  draw(ctx: CanvasRenderingContext2D) {
    this.ctx.putImageData(this.image, 0, 0)
    ctx.imageSmoothingEnabled = this.smooth
    ctx.drawImage(this.canvas, 0, 0, 1, 1)
    ctx.imageSmoothingEnabled = true
  }
}

// Bilinear sample of a square grid of values covering the unit square.
export function sample(grid: Float32Array, n: number, x: number, y: number) {
  const gx = clamp(x * (n - 1), 0, n - 1.001)
  const gy = clamp(y * (n - 1), 0, n - 1.001)
  const i = Math.floor(gx)
  const j = Math.floor(gy)
  const u = gx - i
  const v = gy - j
  const k = j * n + i
  const a = grid[k] + (grid[k + 1] - grid[k]) * u
  const b = grid[k + n] + (grid[k + n + 1] - grid[k + n]) * u
  return a + (b - a) * v
}

// Fill everything with ink, then cut with whatever is drawn next.
export function inkGround(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, 1, 1)
  ctx.globalCompositeOperation = "destination-out"
  ctx.fillStyle = "#000"
  ctx.strokeStyle = "#000"
}

// Rounded intersection of two "inside" distances (positive inside).
export function roundedInside(a: number, b: number, rho: number) {
  if (a < rho && b < rho) return rho - Math.hypot(rho - a, rho - b)
  return Math.min(a, b)
}

// Living Voronoi sites: they drift, now and then one divides in two, and
// when there are enough, one slides into its neighbour and is removed.
export class Sites {
  x: number[] = []
  y: number[] = []
  vx: number[] = []
  vy: number[] = []
  tag: number[] = []
  private r: Random
  private min: number
  private max: number
  private speed: number
  private every: number
  private clock = 0
  private growing = true
  private dying = -1
  private into = -1

  constructor(r: Random, count: number, max: number, speed = 0.02, every = 1.6) {
    this.r = r
    this.min = count
    this.max = max
    this.speed = speed
    this.every = every
    // Poisson-ish placement so cells start even.
    for (let tries = 0; this.x.length < count && tries < count * 60; tries++) {
      const x = range(r, -0.04, 1.04)
      const y = range(r, -0.04, 1.04)
      const minD = 0.7 / Math.sqrt(count)
      if (this.x.some((sx, i) => Math.hypot(sx - x, this.y[i] - y) < minD)) continue
      this.add(x, y)
    }
  }

  get length() {
    return this.x.length
  }

  private add(x: number, y: number) {
    const a = this.r() * Math.PI * 2
    this.x.push(x)
    this.y.push(y)
    this.vx.push(Math.cos(a) * this.speed)
    this.vy.push(Math.sin(a) * this.speed)
    this.tag.push(this.r())
  }

  private remove(i: number) {
    for (const list of [this.x, this.y, this.vx, this.vy, this.tag]) list.splice(i, 1)
  }

  step(dt: number) {
    const r = this.r
    const n = this.x.length
    for (let i = 0; i < n; i++) {
      // Wander: turn the velocity a little, keep its speed.
      const a = Math.atan2(this.vy[i], this.vx[i]) + (r() - 0.5) * 2 * dt
      const s = Math.hypot(this.vx[i], this.vy[i]) || this.speed
      this.vx[i] = Math.cos(a) * s
      this.vy[i] = Math.sin(a) * s
      if (i === this.dying && this.into >= 0 && this.into < n) {
        this.x[i] += (this.x[this.into] - this.x[i]) * Math.min(1, dt * 1.2)
        this.y[i] += (this.y[this.into] - this.y[i]) * Math.min(1, dt * 1.2)
      } else {
        this.x[i] += this.vx[i] * dt
        this.y[i] += this.vy[i] * dt
      }
      if (this.x[i] < -0.08 || this.x[i] > 1.08) this.vx[i] = -this.vx[i]
      if (this.y[i] < -0.08 || this.y[i] > 1.08) this.vy[i] = -this.vy[i]
      this.x[i] = clamp(this.x[i], -0.08, 1.08)
      this.y[i] = clamp(this.y[i], -0.08, 1.08)
    }

    if (this.dying >= 0) {
      const i = this.dying
      const j = this.into
      if (Math.hypot(this.x[i] - this.x[j], this.y[i] - this.y[j]) < 0.004) {
        this.remove(i)
        this.dying = -1
      }
      return
    }

    this.clock += dt
    if (this.clock < this.every) return
    this.clock = 0
    if (n >= this.max) this.growing = false
    if (n <= this.min) this.growing = true
    if (this.growing) {
      // Divide: the new site starts on its parent and moves away.
      const i = int(r, n)
      const a = r() * Math.PI * 2
      this.add(this.x[i] + Math.cos(a) * 0.002, this.y[i] + Math.sin(a) * 0.002)
      const k = this.x.length - 1
      this.vx[k] = Math.cos(a) * this.speed * 2
      this.vy[k] = Math.sin(a) * this.speed * 2
      this.vx[i] = -this.vx[k]
      this.vy[i] = -this.vy[k]
    } else {
      // Merge: pick a site and its nearest neighbour.
      const i = int(r, n)
      let best = -1
      let bestD = Infinity
      for (let j = 0; j < n; j++) {
        if (j === i) continue
        const d = Math.hypot(this.x[j] - this.x[i], this.y[j] - this.y[i])
        if (d < bestD) {
          bestD = d
          best = j
        }
      }
      this.dying = i
      this.into = best
    }
  }
}

// Nearest, second and third site distances for every mask pixel, with a
// coarse grid of candidate sites so each pixel only checks a few.
export type VoronoiPixel = (x: number, y: number, i1: number, d1: number, d2: number, d3: number) => number

export function voronoi(mask: Mask, sites: Sites, shade: VoronoiPixel) {
  const n = sites.length
  const sx = sites.x
  const sy = sites.y
  const C = 16
  const half = Math.SQRT1_2 / C
  const candidates: number[][] = []
  const dist = new Float32Array(n)
  for (let cy = 0; cy < C; cy++) {
    for (let cx = 0; cx < C; cx++) {
      const x = (cx + 0.5) / C
      const y = (cy + 0.5) / C
      let a = Infinity
      let b = Infinity
      let c = Infinity
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(sx[i] - x, sy[i] - y)
        dist[i] = d
        if (d < a) {
          c = b
          b = a
          a = d
        } else if (d < b) {
          c = b
          b = d
        } else if (d < c) c = d
      }
      const limit = c + 2 * half
      const list: number[] = []
      for (let i = 0; i < n; i++) if (dist[i] <= limit) list.push(i)
      candidates.push(list)
    }
  }

  mask.fill((x, y) => {
    const list = candidates[Math.min(C - 1, Math.floor(y * C)) * C + Math.min(C - 1, Math.floor(x * C))]
    let a = Infinity
    let b = Infinity
    let c = Infinity
    let i1 = 0
    for (let k = 0; k < list.length; k++) {
      const i = list[k]
      const dx = sx[i] - x
      const dy = sy[i] - y
      const d = dx * dx + dy * dy
      if (d < a) {
        c = b
        b = a
        a = d
        i1 = i
      } else if (d < b) {
        c = b
        b = d
      } else if (d < c) c = d
    }
    return shade(x, y, i1, Math.sqrt(a), Math.sqrt(b), Math.sqrt(c))
  })
}

// A perfect maze on an n by n grid that changes forever with the
// origin shift walk: the root steps to a neighbour and takes it as parent.
export class Maze {
  readonly n: number
  parent: Int32Array
  root: number
  private r: Random

  constructor(r: Random, n: number) {
    this.r = r
    this.n = n
    this.parent = new Int32Array(n * n)
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        this.parent[j * n + i] = i < n - 1 ? j * n + i + 1 : j < n - 1 ? (j + 1) * n + i : -1
      }
    }
    this.root = n * n - 1
    for (let k = 0; k < n * n * 12; k++) this.shift()
  }

  shift() {
    const n = this.n
    const i = this.root % n
    const j = Math.floor(this.root / n)
    const options: number[] = []
    if (i > 0) options.push(this.root - 1)
    if (i < n - 1) options.push(this.root + 1)
    if (j > 0) options.push(this.root - n)
    if (j < n - 1) options.push(this.root + n)
    const next = options[int(this.r, options.length)]
    this.parent[this.root] = next
    this.parent[next] = -1
    this.root = next
  }

  /** True when cells a and b are joined by a passage. */
  open(a: number, b: number) {
    return this.parent[a] === b || this.parent[b] === a
  }
}

// Fixed-rate stepping for programs whose state moves in whole steps.
export class Clock {
  private acc = 0
  private every: number
  constructor(every: number) {
    this.every = every
  }
  ticks(dt: number) {
    this.acc += dt
    let n = 0
    while (this.acc >= this.every && n < 4) {
      this.acc -= this.every
      n++
    }
    if (n === 4) this.acc = 0
    return n
  }
}
