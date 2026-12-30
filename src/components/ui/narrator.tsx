"use client"

import * as React from "react"
import { cn } from "cn"

import { chalkSource, softSource, vertexSource } from "@/components/ui/narrator-shaders"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Narrator: a voice that reads for a long time, as a plain round bubble. For
// an audiobook, a lesson or an article read aloud. Pulse is the assistant and
// says what it is doing; the Orb is decoration; this one only listens to the
// voice.
// A pale stream crosses it between two pools of colour. The voice enters the
// stream on the left and travels along it, so what was just said is seen
// passing through. A phrase lifts the deep pool like a tide; silence lets it
// sink. While it waits for an answer the stream opens and breathes, 4 seconds
// in and 6 out. Quiet, it draws in a little, pales and all but stops.
// The voice: pass level, a number from 0 to 1, or a function that is asked on
// every frame, so nothing has to render. voiceLevels reads one from a
// recording. Left out, a made up cadence of phrases stands in.
// Colour: --orb-1 and --orb-2 of its tone in globals.css, cobalt by default,
// in shades of each for Day and for Night. They are blended in OKLab, so no
// blend passes through grey. A fine grain lies over it, lighter in Night.
// Motion: from load, as the Orb. It parks itself off screen, in a hidden tab
// and when paused. States and colours ease into each other, never snap.
// Reduced motion draws one still frame for each state.
// It is hidden from a screen reader: the player beside it says what plays.
// finish="chalk" is the same voice in matte chalk: one paint, --orb-1 as it is
// given, with brush marks, paper tooth and dry patches that stay still while
// slow tides of the same paint move under them. No light on it, no rim. An app
// can hand it line art (drawing), printed in a tone of the paint while the
// voice speaks: 40 seconds to draw, 4 whole, 4 to dust off, then the next.
// Quiet holds it where it is.
// Without WebGL, or while the browser has taken its graphics context away, a
// still gradient of the same colours stands in.

type NarratorState = "speaking" | "waiting" | "quiet"
type NarratorTone = "cobalt" | "ink" | "sea" | "dusk"

type NarratorFinish = "soft" | "chalk"
// Draws one picture up to progress, 0 to 1, on a square canvas whose sides
// touch the orb, and hands the canvas back. Only how solid each spot is counts,
// not its colour. index counts the pictures from 0, so the app picks which one,
// and size is the side in px that prints sharp. null while it still loads: the
// orb stays plain and the clock waits.
type NarratorDrawing = (frame: { progress: number; index: number; size: number }) => HTMLCanvasElement | null

type NarratorProps = Omit<React.ComponentProps<"div">, "children"> & {
  // Reading, waiting for the listener to answer, or not playing.
  state?: NarratorState
  // How loud the voice is now, 0 to 1, or a function that says so.
  level?: number | (() => number)
  // cobalt by default. Chalk without a tone takes --orb-1 from what it stands in.
  tone?: NarratorTone
  // soft, or chalk: matte, in one paint.
  finish?: NarratorFinish
  // For chalk only.
  drawing?: NarratorDrawing
  // In px.
  size?: number
  // Holds it still where it is.
  paused?: boolean
}

// The canvas is a little larger than the box, so the bubble can swell.
const zoom = 1.12
// How long a word takes to cross the stream: 32 samples, one each 0.05s.
const samples = 32
const beat = 0.05
// A drawing, in seconds: drawn, whole, and dusting off.
const drawingTime = 40
const wholeTime = 4
const dustTime = 4

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))
// Eases by time, not by frame, so 60Hz and 120Hz screens look the same.
const toward = (from: number, to: number, dt: number, seconds: number) => from + (to - from) * (1 - Math.exp(-dt / seconds))

const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
function toLab(rgb: number[]) {
  const [r = 0, g = 0, b = 0] = rgb.map(linear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}
// The same hue at another lightness, with its strength scaled.
const shade = ([, a, b]: number[], lightness: number, strength: number) => [lightness, a * strength, b * strength]
const between = (from: number[], to: number[], t: number) => from.map((x, i) => x + (to[i] - x) * t)

const shades = { soft: ["core", "pale", "sky", "deep", "floor_"], chalk: ["paint", "print_"] }

// Soft: five shades from the tone's two colours. Chalk: the paint, and the tone
// the drawing is printed in, pale on a deep paint and deep on a light one.
function readShades(element: Element, finish: NarratorFinish) {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  const style = getComputedStyle(element)
  const read = (name: string) => {
    if (!probe) return [0.5, 0, 0]
    probe.fillStyle = style.getPropertyValue(name).trim()
    probe.fillRect(0, 0, 1, 1)
    return toLab([...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map((c) => c / 255))
  }
  const a = read("--orb-1")
  const b = read("--orb-2")
  const day = Number.parseFloat(style.getPropertyValue("--orb-mode")) > 0.5
  if (finish === "chalk") {
    const dim = day ? 1 : 0.94
    return { day: day ? 1 : 0, colours: [shade(a, a[0] * dim, 1), a[0] < 0.62 ? shade(a, 0.87 * dim, 0.42) : shade(a, 0.37 * dim, 1.15)] }
  }
  const foot = Math.min(a[0], 0.57)
  return {
    day: day ? 1 : 0,
    colours: day
      ? [shade(between(a, b, 0.5), 0.975, 0.07), shade(between(a, b, 0.5), 0.915, 0.27), shade(between(a, b, 0.6), 0.775, 0.72), shade(a, foot, 1), shade(a, foot - 0.075, 1)]
      : [shade(between(a, b, 0.15), 0.895, 0.36), shade(between(a, b, 0.2), 0.785, 0.8), shade(between(a, b, 0.55), 0.595, 1.15), shade(a, 0.435, 1.62), shade(a, 0.345, 1.4)],
  }
}

// Stands in for a voice: syllables inside phrases, with a breath between.
function cadence(time: number) {
  const phrase = time % 4.3
  if (phrase > 3.6) return 0
  const syllable = 0.5 + 0.5 * Math.sin(time * 21 + 2.4 * Math.sin(time * 2.7))
  return Math.min(1, phrase * 4, (3.6 - phrase) * 3) * (0.25 + 0.55 * syllable)
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

function Narrator({ state = "speaking", level, finish = "soft", tone = finish === "soft" ? "cobalt" : undefined, drawing, size = 256, paused = false, className, style, ...props }: NarratorProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const refreshRef = React.useRef<() => void>(() => {})
  const [fallback, setFallback] = React.useState(false)
  // Bumped when a lost context comes back, to build the drawing again.
  const [generation, setGeneration] = React.useState(0)

  // The latest props, read by the draw loop without restarting it.
  const latest = { state, level, drawing, reduced, paused }
  const settings = React.useRef(latest)
  const hasDrawing = Boolean(drawing)
  // How far the hand has come, kept when the drawing is built again.
  const hand = React.useRef({ index: 0, drawn: 0, rest: 0 })
  const paintRef = React.useRef<{ seen: string; reread: () => void }>({ seen: "", reread: () => {} })
  React.useEffect(() => {
    settings.current = latest
    // A paint set higher up in the app is seen when the app renders.
    const seen = rootRef.current ? getComputedStyle(rootRef.current).getPropertyValue("--orb-1") : ""
    if (seen !== paintRef.current.seen) {
      paintRef.current.seen = seen
      paintRef.current.reread()
    }
  })

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" })
    const vertex = gl && compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, finish === "chalk" ? chalkSource : softSource)
    const program = gl?.createProgram()
    const fail = () => {
      if (gl) {
        gl.deleteProgram(program ?? null)
        gl.deleteShader(vertex ?? null)
        gl.deleteShader(fragment ?? null)
      }
      setFallback(true)
    }
    if (!gl || !vertex || !fragment || !program) return fail()
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return fail()
    gl.useProgram(program)
    setFallback(false)

    // One triangle that covers the whole canvas.
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    // The app's drawing. Empty until there is one.
    const texture = finish === "chalk" ? gl.createTexture() : null
    if (texture) {
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    }

    const places = new Map<string, WebGLUniformLocation | null>()
    const place = (name: string) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
      return places.get(name) ?? null
    }
    const put = (name: string, value: number) => gl.uniform1f(place(name), value)

    let target = readShades(root, finish)
    let colours = target.colours
    let day = target.day
    // Where the stream is, how fast it runs, and how the voice has been.
    let flow = 5.2
    let pace = 0.3
    let quick = 0
    let phrase = 0
    let swell = 0
    let waiting = settings.current.state === "waiting" ? 1 : 0
    let quiet = settings.current.state === "quiet" ? 1 : 0
    let time = 0
    let since = 0
    let frame = 0
    let last = 0
    let visible = true
    let lost = false
    let ratio = 1
    let odd = false
    // What the graphics card holds, and whether the app had it ready.
    let sentArt = ""
    let ready = false
    let retry = 0
    const said = new Float32Array(samples + 2)
    const sent = new Float32Array(samples)

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      const side = Math.max(1, Math.round(canvas.clientWidth * ratio))
      if (canvas.width !== side) canvas.width = canvas.height = side
      gl.viewport(0, 0, side, side)
    }

    // Hands the lines to the graphics card, only when they changed.
    const print = (progress: number, index: number) => {
      const { drawing } = settings.current
      const size = Math.min(2048, Math.round(canvas.width / zoom))
      const key = drawing ? `${progress} ${index} ${size}` : "none"
      if (key === sentArt) return
      const art = drawing?.({ progress, index, size }) ?? null
      ready = Boolean(art)
      if (art) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art)
      else if (sentArt) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
      sentArt = art || !drawing ? key : ""
    }

    // Every second frame is enough for a line, and keeps a phone cool.
    const moveHand = (dt: number, speaking: boolean) => {
      const at = hand.current
      if (ready && speaking) {
        if (at.drawn < 1) at.drawn = Math.min(1, at.drawn + (dt / drawingTime) * (0.75 + 0.5 * phrase))
        else at.rest += dt
        if (at.rest >= wholeTime + dustTime) hand.current = { index: at.index + 1, drawn: 0, rest: 0 }
      }
      odd = !odd
      if (odd || at !== hand.current) print(hand.current.drawn, hand.current.index)
    }

    const drawChalk = (breath: number, dusted: number) => {
      put("zoom", zoom)
      put("px", (2 * zoom) / canvas.width)
      put("dpr", ratio)
      put("R", 0.95 * (1 + 0.022 * phrase + (0.006 + 0.022 * waiting) * (breath - 0.5) - 0.018 * quiet))
      put("F", flow)
      put("S", phrase)
      put("open", waiting * (0.75 + 0.25 * breath))
      put("still", quiet)
      put("day", day)
      put("dusted", dusted)
      shades.chalk.forEach((name, i) => gl.uniform3fv(place(name), colours[i]))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const draw = (breath: number) => {
      if (finish === "chalk") return drawChalk(breath, settings.current.reduced ? 0 : clamp((hand.current.rest - wholeTime) / dustTime, 0, 1))
      put("zoom", zoom)
      put("px", (2 * zoom) / canvas.width)
      put("R", 0.95 * (1 + 0.032 * swell + (0.006 + 0.022 * waiting) * (breath - 0.5) - 0.022 * quiet))
      put("F", flow)
      put("S", swell)
      put("open", waiting * (0.75 + 0.25 * breath))
      put("still", quiet)
      put("day", day)
      put("grain", (0.031 + 0.017 * day) * Math.min(1, canvas.clientWidth / 134))
      gl.uniform1fv(place("H[0]"), sent)
      shades.soft.forEach((name, i) => gl.uniform3fv(place(name), colours[i]))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const tick = (stamp: number) => {
      const { state, level } = settings.current
      const dt = Math.min((stamp - (last || stamp)) / 1000, 0.05)
      last = stamp
      time += dt
      const now = typeof level === "function" ? level() : (level ?? cadence(time))
      const voice = state === "speaking" && Number.isFinite(now) ? clamp(now * 1.45, 0, 1) : 0
      quick = toward(quick, voice, dt, voice > quick ? 0.07 : 0.2)
      phrase = toward(phrase, voice, dt, voice > phrase ? 0.35 : 0.9)
      swell = toward(swell, phrase, dt, phrase > swell ? 0.5 : 1.1)
      waiting = toward(waiting, state === "waiting" ? 1 : 0, dt, 0.7)
      quiet = toward(quiet, state === "quiet" ? 1 : 0, dt, 0.6)
      // The pace is eased too, so the stream never lurches between states.
      pace = toward(pace, state === "quiet" ? 0.16 : state === "waiting" ? 0.54 : 0.67 + 1.2 * phrase, dt, 0.8)
      flow += dt * pace
      since += dt
      said[0] = quick
      while (since > beat) {
        since -= beat
        said.copyWithin(1, 0)
      }
      // Between two samples the words keep gliding, so nothing steps.
      const slide = since / beat
      for (let i = 0; i < samples; i++) sent[i] = said[i + 1] * (1 - slide) + said[i] * slide
      colours = colours.map((from, i) => from.map((x, j) => toward(x, target.colours[i][j], dt, 0.13)))
      day = toward(day, target.day, dt, 0.13)
      if (finish === "chalk") moveHand(dt, state !== "quiet")
      const lap = time % 10
      draw(lap < 4 ? 0.5 - 0.5 * Math.cos((Math.PI * lap) / 4) : 0.5 + 0.5 * Math.cos((Math.PI * (lap - 4)) / 6))
      frame = requestAnimationFrame(tick)
    }

    // One frame that stands for the state: with reduced motion, and paused.
    const still = () => {
      const { state, reduced } = settings.current
      if (reduced) {
        waiting = state === "waiting" ? 1 : 0
        quiet = state === "quiet" ? 1 : 0
        swell = phrase = state === "speaking" ? 0.5 : 0
        sent.fill(state === "speaking" ? 0.3 : 0)
      }
      colours = target.colours
      day = target.day
      if (finish === "chalk") {
        // With reduced motion the drawing is whole. One still loading is asked for again.
        print(reduced ? 1 : hand.current.drawn, hand.current.index)
        window.clearTimeout(retry)
        if (settings.current.drawing && !ready) retry = window.setTimeout(start, 250)
      }
      draw(0.5)
    }

    function start() {
      cancelAnimationFrame(frame)
      window.clearTimeout(retry)
      last = 0
      if (lost) return
      if (settings.current.reduced || settings.current.paused) still()
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const refresh = () => {
      target = readShades(root, finish)
      if (settings.current.reduced || settings.current.paused) start()
    }
    paintRef.current.reread = refresh
    refreshRef.current = () => {
      refresh()
      start()
    }

    resize()
    start()

    const sizeWatch = new ResizeObserver(() => {
      resize()
      if ((settings.current.reduced || settings.current.paused) && !lost) still()
    })
    sizeWatch.observe(canvas)
    const viewWatch = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
        start()
      },
      { rootMargin: "100px" }
    )
    viewWatch.observe(root)
    // The theme lives on <html>; an app may set --orb-1 and --orb-2 here.
    const themeWatch = new MutationObserver(refresh)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    themeWatch.observe(root, { attributes: true, attributeFilter: ["class", "style"] })
    const scheme = window.matchMedia("(prefers-color-scheme: dark)")
    scheme.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", start)

    const onLost = (event: Event) => {
      event.preventDefault()
      lost = true
      cancelAnimationFrame(frame)
      setFallback(true)
    }
    const onRestored = () => setGeneration((value) => value + 1)
    canvas.addEventListener("webglcontextlost", onLost)
    canvas.addEventListener("webglcontextrestored", onRestored)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(retry)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      themeWatch.disconnect()
      scheme.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", start)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      // The context itself is kept: a canvas hands back the same one.
      gl.deleteBuffer(buffer)
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    }
  }, [generation, finish])

  // Another tone, or a still frame that has to follow its state.
  React.useEffect(() => {
    refreshRef.current()
  }, [tone, reduced, paused, hasDrawing])
  React.useEffect(() => {
    if (reduced) refreshRef.current()
  }, [state, reduced])

  return (
    <div
      ref={rootRef}
      data-slot="narrator"
      data-state={state}
      data-orb-tone={tone}
      data-finish={finish}
      aria-hidden="true"
      className={cn("pointer-events-none relative shrink-0", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {fallback && (
        <span className={cn("absolute inset-[2.5%] rounded-full", finish === "chalk" ? "bg-(--orb-1)" : "bg-[linear-gradient(160deg,color-mix(in_oklab,var(--orb-2)_60%,var(--background)),color-mix(in_oklab,var(--orb-2)_20%,var(--background))_42%,var(--orb-1)_88%)]")} />
      )}
      <canvas ref={canvasRef} className={cn("absolute -inset-[6%] size-[112%]", fallback && "invisible")} />
    </div>
  )
}

// How loud a recording is at each moment, from the file itself: 20 readings a
// second, scaled to its own loudest speech. Await it once for each recording,
// then ask it for the level at a time in seconds. It asks a touch ahead, to
// make up for the easing, so the light lands on the word. The file has to be
// one the page may fetch.
async function voiceLevels(src: string, signal?: AbortSignal): Promise<(seconds: number) => number> {
  const file = await fetch(src, { signal })
  if (!file.ok) throw new Error(`${src} did not load`)
  // Read at a low rate: loudness needs no more, and an hour stays small.
  const rate = 8000
  const sound = await new OfflineAudioContext(1, 1, rate).decodeAudioData(await file.arrayBuffer())
  const wave = sound.getChannelData(0)
  const step = rate / 20
  const levels = Array.from({ length: Math.floor(wave.length / step) }, (_, i) => {
    let sum = 0
    for (let at = i * step; at < (i + 1) * step; at++) sum += wave[at] * wave[at]
    return Math.sqrt(sum / step)
  })
  const loud = [...levels].sort((a, b) => a - b)[Math.floor(levels.length * 0.92)] || 1
  return (seconds) => {
    const at = Math.max(0, (seconds + 0.07) * 20)
    const from = levels[Math.floor(at)] ?? 0
    const to = levels[Math.floor(at) + 1] ?? 0
    return Math.min(1, (from + (to - from) * (at % 1)) / loud)
  }
}

export { Narrator, voiceLevels, type NarratorDrawing, type NarratorFinish, type NarratorProps, type NarratorState, type NarratorTone }
