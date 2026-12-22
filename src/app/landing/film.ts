import { fragment, vertex } from "@/app/landing/shader"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// The landing's film: a seed hatches into a bar, the bar divides into the
// mark's five, six materials run through them, and the flat mark takes over.
// One thing at a time: no material changes while it divides, and no bar moves
// its place while they change.
//   DIVIDING   0.95 s, the seed becomes one bar, one bar becomes five
//   SHUFFLING  2.85 s, starts once the fifth bar stands still
//   RESOLVING  0.45 s, the last material turns into the flat mark
//   IDLE       the drawing is back in place and the canvas sleeps
// Playing it again first folds the five back into the seed, in 0.2 s.
// Every frame is a pure function of its time, so each play is the same.

const material = { ferrofluid: 0, mercury: 1, thermal: 2, amber: 3, velvet: 4, obsidian: 5, flat: 6, satin: 7 }
const states = [material.ferrofluid, material.mercury, material.thermal, material.amber, material.velvet, material.obsidian]

const shaped = [material.mercury, material.amber, material.velvet, material.obsidian] // the ones that change the bar itself

// All in ms.
const HATCH = 150 // the seed swells, is pulled taut and is a bar
const SPLITS = [230, 200, 170, 140] // each of the four, quicker every time
const HOLD = [46, 42, 38, 35] // how long the neck holds in each before it snaps
const STILL = 60 // the pause once the fifth bar is out
const EACH = 475 // each material
const MORPH = 250 // one bar turning from one material into the next
// A change breaks out in one bar and jumps to its neighbours, 25 to 36 ms at a
// time, from another bar every time: when each of the five goes, per change.
const CHAIN = [
  [31, 0, 27, 58, 92],
  [88, 61, 29, 0, 34],
  [29, 0, 33, 62, 90],
  [62, 28, 0, 36, 64],
  [0, 35, 90, 61, 28],
  [58, 27, 0, 33, 64],
  [90, 62, 31, 0, 29],
]
const SETTLE = 450
const GATHER = 200

const starts = SPLITS.map((_, i) => SPLITS.slice(0, i).reduce((sum, ms) => sum + ms, HATCH))
const DIVIDED = SPLITS.reduce((sum, ms) => sum + ms, HATCH) + STILL
const SHUFFLED = DIVIDED + states.length * EACH
const LENGTH = SHUFFLED + SETTLE

type Phase = "DIVIDING" | "SHUFFLING" | "RESOLVING" | "IDLE"
const phaseAt = (t: number): Phase => (t < DIVIDED ? "DIVIDING" : t < SHUFFLED ? "SHUFFLING" : t < LENGTH ? "RESOLVING" : "IDLE")

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const ease = (x: number) => x * x * (3 - 2 * x)
const mix = (a: number, b: number, x: number) => a + (b - a) * x
const spring = (s: number) => (s <= 0 ? 0 : 1 - Math.exp(-s * 27) * (Math.cos(s * 58) + 0.45 * Math.sin(s * 58)))

// How the bars stand at one moment, on the mark's 24 grid.
type Stance = {
  at: number[] // each bar's middle
  tall: number[] // half the straight part of each
  wide: number[] // the radius of each
  bars: number // how many there are
  neck: number // half the height that still holds the newest bar to the one it came from
  crease: number // the groove over that neck, 0 deepest
  apart: number // 0 one body, 1 two bars
  buzz: number // the flutter before a split, strongest at the cut
  seed: number // 1 the graphite seed, 0 satin
  relief: number // 0 flat, 1 lit
}

const none = [0, 0, 0, 0, 0]
const places = [4, 8, 12, 16, 20]
const bar = { tall: 6, wide: 4 }
const grain = { tall: 1.5, wide: 5.9 } // the seed: shorter and rounder than a bar (landing.css draws the same)
const standing: Stance = { at: places, tall: none.map(() => bar.tall), wide: none.map(() => bar.wide), bars: 5, neck: 12, crease: 6, apart: 1, buzz: 0, seed: 0, relief: 1 }

// Before 0: the five fold into one, and the one draws up into the seed.
function gather(t: number): Stance {
  const k = clamp(1 + t / GATHER)
  const pull = clamp(k / 0.62)
  const along = Math.min(1, pull * pull * (2.2 - 1.2 * pull))
  const drop = ease(clamp((k - 0.42) / 0.58))
  return {
    ...standing,
    at: places.map((x) => mix(x, 12, along)),
    tall: none.map(() => mix(bar.tall, grain.tall, drop)),
    wide: none.map(() => mix(bar.wide, grain.wide, drop)),
    bars: pull < 1 ? 5 : 1,
    seed: drop,
    relief: ease(clamp(k * 2.4 - 0.3)),
  }
}

// `fresh`: the page showed the flat seed until now, so the light comes up on it.
function divide(t: number, fresh: boolean): Stance {
  if (t < 0) return gather(t)
  const tall = [...standing.tall]
  const wide = [...standing.wide]

  // Hatch: it swells, is pulled taut past the length of a bar, and springs back.
  const go = (t - 52) / 1000
  const breath = Math.sin((clamp(t / 62) * Math.PI) / 2) * (1 - ease(clamp((t - 52) / 40)))
  const reach = go <= 0 ? 0 : 1 - Math.exp(-go * 30) * (Math.cos(go * 36) + 0.8 * Math.sin(go * 36))
  tall[0] = mix(grain.tall, bar.tall, reach) - breath * 0.25
  wide[0] = mix(grain.wide, bar.wide, reach) + breath * 0.75

  const born = [1, 0, 0, 0, 0]
  const newest = starts.filter((start) => t > start).length
  let neck = standing.neck
  let crease = standing.crease
  let apart = 1
  let buzz = 0
  let jolt = 0
  for (let i = 0; i < newest; i++) {
    const s = t - starts[i]
    const charge = SPLITS[i] * 0.36
    const load = clamp(s / charge)
    const full = ease(load)
    const held = clamp((s - charge) / HOLD[i])
    const snap = (s - charge - HOLD[i]) / 1000
    const pulled = 0.7 * full + 0.08 * held
    born[i + 1] = pulled + (1 - pulled) * spring(snap)
    // Both halves fill up beside the cut, then recoil from it and ring out.
    const puff = snap > 0 ? Math.exp(-snap * 30) * Math.cos(snap * 62) : full
    for (const half of [i, i + 1]) {
      wide[half] += 0.34 * puff
      tall[half] -= (snap > 0 ? 0.95 : 0.25) * puff
    }
    if (i < newest - 1) continue
    // The waist closes from both ends down to a short neck, holds, and snaps.
    neck = snap > 0 ? mix(1.6, -5, clamp(snap / 0.018)) : mix(11, 1.9, Math.pow(load, 0.8)) - 0.2 * held
    crease = mix(6, 0.35, full)
    apart = ease(clamp((snap - 0.006) / 0.034))
    buzz = snap > 0 ? 0.17 * Math.exp(-snap * 60) : 0.03 * load + 0.14 * load ** 3
    jolt = snap > 0 ? 0.32 * Math.exp(-snap * 34) * Math.sin(snap * 70) : 0
  }

  // The last of the spring is taken out before the fifth bar is called still.
  const calm = ease(clamp((t - (DIVIDED - STILL - 22)) / (STILL + 10)))
  const at = [12]
  let first = 12
  for (let i = 1; i < 5; i++) {
    const out = i > newest ? 0 : mix(born[i], 1, calm)
    at[i] = at[i - 1] + 4 * out
    first -= 2 * out
  }
  return {
    // A snap throws the bars before it back the other way for a moment.
    at: at.map((x, i) => x - 12 + first + (i < newest ? -jolt : jolt * 0.4) * (1 - calm)),
    tall: tall.map((x) => mix(x, bar.tall, calm)),
    wide: wide.map((x) => mix(x, bar.wide, calm)),
    bars: newest + 1,
    neck,
    crease,
    apart,
    buzz: buzz * (1 - calm),
    seed: 1 - ease(clamp((t - 56) / 84)),
    relief: fresh ? ease(clamp(t / 50)) : 1,
  }
}

// Each change kicks the bars as it reaches them: a quick stretch that rings
// out. Nothing is left of it at the end, so the mark lands exactly.
const kicks = [0.25, 0.3, 0.55, 0.45, 0.5, 0.7, 1.1]
function stretch(t: number) {
  const out = clamp((LENGTH - 40 - t) / 160)
  return none.map((_, bar) =>
    kicks.reduce((sum, kick, n) => {
      const s = (t - DIVIDED - n * EACH - CHAIN[n][bar]) / 1000
      return s > 0 && s < 0.45 ? sum + kick * Math.sin(s * 22) * Math.exp(-s * 9) * Math.min(1, (0.45 - s) * 6) * out : sum
    }, 0)
  )
}

const uniforms = ["size", "px", "bg", "tone", "night", "uFromState", "uToState", "uMix", "uMorphSeed", "uBody", "T", "pop", "at", "tall", "wide", "bars", "neck", "crease", "apart", "buzz", "seed", "relief"] as const

// Sets the film up on the mark's button and plays it once it is ready. The
// button carries the phase (data-phase) and, while the canvas shows,
// data-live. One WebGL context for as long as the page is open. If anything
// is missing the drawing simply stays.
function createFilm(mark: HTMLElement) {
  const canvas = document.createElement("canvas")
  canvas.setAttribute("aria-hidden", "true")
  mark.append(canvas)

  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" })
  const at: Partial<Record<(typeof uniforms)[number], WebGLUniformLocation | null>> = {}
  let ready = false
  let playing = false
  let frame = 0
  let timer = 0
  let began = 0
  let opensAt = 0
  let last = 0
  let slow = 0
  let stalls = 0
  // Pixels to a CSS pixel while it moves. It drops by itself on a slow machine.
  let sharpness = 2

  function rest() {
    playing = false
    cancelAnimationFrame(frame)
    mark.dataset.phase = "IDLE"
    delete mark.dataset.live
    delete mark.dataset.opening
  }

  function colours() {
    if (!gl || !ready) return
    const style = getComputedStyle(document.documentElement)
    const read = (name: string) => {
      const hex = style.getPropertyValue(name).trim()
      return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    }
    gl.uniform3fv(at.bg!, read("--background"))
    gl.uniform3fv(at.tone!, [1, 2, 3, 4, 5].flatMap((i) => read(`--logo-${i}`)))
    gl.uniform1f(at.night!, document.documentElement.classList.contains("dark") ? 1 : 0)
  }

  function paint(from: number, to: number, mixes: number[], time: number, pop: number[], stance: Stance, seed = 0) {
    if (!gl) return
    const side = Math.round(canvas.clientWidth * sharpness)
    if (canvas.width !== side) {
      canvas.width = canvas.height = side
      gl.viewport(0, 0, side, side)
    }
    gl.uniform2f(at.size!, side, side)
    gl.uniform1f(at.px!, sharpness)
    gl.uniform1i(at.uFromState!, from)
    gl.uniform1i(at.uToState!, to)
    gl.uniform1fv(at.uMix!, mixes)
    gl.uniform1f(at.uMorphSeed!, seed)
    // Each bar's shape goes over from one material's to the next one's.
    const share = (kind: number, x: number) => (from === kind ? 1 - ease(x) : 0) + (to === kind ? ease(x) : 0)
    gl.uniform4fv(at.uBody!, mixes.flatMap((x) => shaped.map((kind) => share(kind, x))))
    gl.uniform1f(at.T!, time)
    gl.uniform1fv(at.pop!, pop)
    gl.uniform1fv(at.at!, stance.at)
    gl.uniform1fv(at.tall!, stance.tall)
    gl.uniform1fv(at.wide!, stance.wide)
    gl.uniform1i(at.bars!, stance.bars)
    for (const name of ["neck", "crease", "apart", "buzz", "seed", "relief"] as const) gl.uniform1f(at[name]!, stance[name])
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function show(t: number) {
    mark.dataset.phase = phaseAt(t)
    const time = Math.max(0, t + GATHER) / 1000
    if (t < DIVIDED) return paint(material.satin, material.satin, none, time, none, divide(t, opensAt === 0))
    const n = Math.min(states.length, Math.floor((t - DIVIDED) / EACH))
    const s = t - DIVIDED - n * EACH
    const to = n < states.length ? states[n] : material.flat
    const from = n ? states[n - 1] : material.satin
    const mixes = none.map((_, bar) => clamp((s - CHAIN[n][bar]) / MORPH))
    paint(Math.min(...mixes) >= 1 ? to : from, to, mixes, time, stretch(t), standing, n + 1)
  }

  // More than five late frames in a row or so: draw fewer pixels. Three frames
  // in a row over 200 ms: no graphics card, so the mark stays still for good.
  // One long gap is only the tab coming back.
  function watch(now: number) {
    const gap = now - last
    last = now
    stalls = gap >= 200 ? stalls + 1 : 0
    if (stalls >= 3) ready = false
    if (gap <= 24 || gap >= 200) slow = Math.max(0, slow - 0.5)
    else if (++slow > 5 && sharpness > 1) {
      sharpness = Math.max(1, sharpness - 0.5)
      slow = 0
    }
  }

  function tick(now: number) {
    watch(now)
    if (!ready) return rest()
    began ||= now
    const t = opensAt + now - began
    if (t >= LENGTH) return rest()
    show(t)
    frame = requestAnimationFrame(tick)
  }

  function play() {
    if (!ready || prefersReducedMotion(mark)) return rest()
    cancelAnimationFrame(frame)
    // On arrival the page already shows the seed the film hatches from. Later
    // plays, and a film that came late, fold the five into it first.
    const alone = "opening" in mark.dataset && getComputedStyle(mark.querySelector("svg")!).opacity === "0"
    opensAt = alone ? 0 : -GATHER
    began = 0
    playing = true
    show(opensAt)
    mark.dataset.live = ""
    delete mark.dataset.opening
    frame = requestAnimationFrame(tick)
  }

  // Compiled off the main thread where the browser can, so the page stays free.
  function build() {
    if (!gl) return rest()
    const program = gl.createProgram()
    for (const [type, text] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)
      if (!shader) return rest()
      gl.shaderSource(shader, text)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    const parallel = gl.getExtension("KHR_parallel_shader_compile")
    const wait = () => {
      if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        timer = window.setTimeout(wait, 30)
        return
      }
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return rest()
      gl.useProgram(program)
      for (const name of uniforms) at[name] = gl.getUniformLocation(program, name)
      ready = true
      colours()
      // One frame out of sight first, so the first one in sight is not late.
      paint(material.satin, material.ferrofluid, none, 0, none, standing)
      frame = requestAnimationFrame(play)
    }
    wait()
  }

  const lost = (event: Event) => {
    event.preventDefault()
    ready = false
    window.clearTimeout(timer)
    rest()
  }
  canvas.addEventListener("webglcontextlost", lost)
  canvas.addEventListener("webglcontextrestored", build)
  const theme = new MutationObserver(colours)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  build()

  return {
    play,
    isPlaying: () => playing,
    remove() {
      ready = false
      window.clearTimeout(timer)
      rest()
      theme.disconnect()
      canvas.removeEventListener("webglcontextlost", lost)
      canvas.removeEventListener("webglcontextrestored", build)
      gl?.getExtension("WEBGL_lose_context")?.loseContext()
      canvas.remove()
    },
  }
}

export { createFilm }
