"use client"

import * as React from "react"
import { cn } from "cn"

import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Orb: the António Orb. A soft, slowly turning orb drawn on the GPU with
// plain WebGL, for a hero or an empty canvas. Every colour comes from the
// theme: --orb-1, --orb-2 and --orb-3 in globals.css, one set for Day and one
// for Night, and three tones (ink by default, sea, dusk). An app gives it its
// own colours by setting those three variables on the Orb or anywhere above.
// The canvas is see-through, so the page shows behind it.
// Day paints like pigment on paper (--orb-mode 1); Night glows like light
// on the dark page (--orb-mode 0) and never passes the Night ceiling, because
// it only ever shows the token colours themselves. Grain is on in Day only,
// from --orb-grain, so texture stays off dark fills.
// Motion: the named exception, like the landing field, it drifts from load.
// It pauses off screen and in a hidden tab. A theme change eases over the
// theme duration (400). Reduced motion draws one still frame and swaps
// colours at once.
// It never takes the pointer: clicks pass through to what sits under it.
// Without WebGL, or while the browser has taken its graphics context away,
// it shows a still soft gradient of the same colours instead.

type OrbTone = "ink" | "sea" | "dusk"

type OrbProps = React.ComponentProps<"div"> & {
  // The colour family. Each has a Day and a Night side in the theme.
  tone?: OrbTone
  // How much of its box the orb fills, 0.3 to 1.2.
  size?: number
  // Animation speed, 1 is the calm default.
  speed?: number
  // Strength of the orb against the page, 0 to 1.5.
  intensity?: number
  // The orb leans a little toward the pointer.
  interactive?: boolean
}

const vertexSource = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

const fragmentSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uTime;
uniform vec2 uRes;
uniform float uRot;
uniform float uMode;
uniform float uIntensity;
uniform float uSize;
uniform float uGrain;
uniform float uPulse;
uniform vec2 uPointer;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
varying vec2 vUv;

const float INNER = 0.1;
const float NOISE = 0.65;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
  p3 += dot(p3, p3.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}

float snoise3(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;
  vec3 i = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
  vec3 e = step(vec3(0.0), d0 - d0.yzx);
  vec3 i1 = e * (1.0 - e.zxy);
  vec3 i2 = 1.0 - e.zxy * (1.0 - e);
  vec3 d1 = d0 - (i1 - K2);
  vec3 d2 = d0 - (i2 - K1);
  vec3 d3 = d0 - 0.5;
  vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 n = h * h * h * h * vec4(dot(d0, hash33(i)), dot(d1, hash33(i + i1)), dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0)));
  return dot(vec4(31.316), n);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float light1(float i, float att, float d) { return i / (1.0 + d * att); }
float light2(float i, float att, float d) { return i / (1.0 + d * d * att); }

void main() {
  vec2 frag = vUv * uRes;
  float s = min(uRes.x, uRes.y);
  vec2 uv = (frag - uRes * 0.5) / s * 2.0;
  uv -= uPointer * 0.06;
  uv /= max(uSize, 0.05);
  float sr = sin(uRot);
  float cr = cos(uRot);
  uv = vec2(cr * uv.x - sr * uv.y, sr * uv.x + cr * uv.y);

  float len = length(uv);
  float invLen = len > 0.0 ? 1.0 / len : 0.0;
  float pulse = sin(uTime * 1.5) * 0.02 * uPulse;
  float n0 = snoise3(vec3(uv * NOISE, uTime * 0.5)) * 0.5 + 0.5;
  float ir = INNER + pulse;
  float r0 = mix(mix(ir, 1.0, 0.4), mix(ir, 1.0, 0.6), n0);

  float d0 = distance(uv, (r0 * invLen) * uv);
  float v0 = light1(1.0, 10.0, d0) * smoothstep(r0 * 1.05, r0, len);
  float cl = cos(atan(uv.y, uv.x) + uTime * 2.0) * 0.5 + 0.5;
  vec2 pos = vec2(cos(-uTime), sin(-uTime)) * r0;
  float d = distance(uv, pos);
  float v1 = light2(1.5, 5.0, d) * light1(1.0, 50.0, d0);
  float v2 = smoothstep(1.0, mix(INNER, 1.0, n0 * 0.5), len);
  float v3 = smoothstep(INNER, mix(INNER, 1.0, 0.5), len);
  float mask = clamp(v2 * v3, 0.0, 1.0);

  vec3 tint = mix(mix(uB, uC, cl), uA, n0);

  // Night: light on the dark page. The colour is the token itself, the
  // glow is how much of it shows.
  float aN = clamp((v0 + v1 * 0.8) * mask, 0.0, 1.0);
  // Day: pigment on paper. The passing highlight deepens the colour.
  float aD = smoothstep(0.0, 1.0, clamp((v0 * 0.95 + v1 * 0.25) * mask, 0.0, 1.0));
  vec3 rgbD = mix(tint, tint * 0.72, clamp(v1 * 0.6, 0.0, 1.0));

  vec3 col = mix(tint, rgbD, uMode);
  float alpha = clamp(mix(aN, aD, uMode) * uIntensity, 0.0, 1.0);
  float g = hash12(frag + fract(uTime * 0.37) * 517.0) - 0.5;
  col = clamp(col + g * uGrain * 0.14, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

const uniformNames = [
  "uTime",
  "uRes",
  "uRot",
  "uMode",
  "uIntensity",
  "uSize",
  "uGrain",
  "uPulse",
  "uPointer",
  "uA",
  "uB",
  "uC",
] as const

type Look = { a: number[]; b: number[]; c: number[]; mode: number; grain: number }

// Turns any CSS colour the theme uses into 0 to 1 channels, through a 1px
// canvas, so hex, rgb and oklch tokens all work.
function colourReader() {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  return (value: string) => {
    if (!probe || !value) return [0.5, 0.5, 0.5]
    probe.clearRect(0, 0, 1, 1)
    // A colour the canvas cannot read leaves the last one in place, so set a
    // blank first: still blank after means unreadable, and that gets grey.
    probe.fillStyle = "transparent"
    const blank = probe.fillStyle
    probe.fillStyle = value.trim()
    if (probe.fillStyle === blank) return [0.5, 0.5, 0.5]
    probe.fillRect(0, 0, 1, 1)
    const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data
    return [r / 255, g / 255, b / 255]
  }
}

function readLook(element: Element, toRgb: (value: string) => number[]): Look {
  const style = getComputedStyle(element)
  const read = (name: string) => style.getPropertyValue(name)
  const number = (name: string, fallback: number) => {
    const value = Number.parseFloat(read(name))
    return Number.isFinite(value) ? value : fallback
  }
  return {
    a: toRgb(read("--orb-1")),
    b: toRgb(read("--orb-2")),
    c: toRgb(read("--orb-3")),
    mode: number("--orb-mode", 1),
    grain: number("--orb-grain", 0),
  }
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
// A prop that is not a real number (NaN, Infinity) falls back to its default.
const finite = (value: number, fallback: number) => (Number.isFinite(value) ? value : fallback)
const turn = Math.PI * 2

function Orb({
  tone = "ink",
  size = 1,
  speed = 1,
  intensity = 1,
  interactive = false,
  className,
  style,
  ...props
}: OrbProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const refreshRef = React.useRef<() => void>(() => {})
  // No WebGL, or the context is lost for now: the still gradient shows.
  const [fallback, setFallback] = React.useState(false)
  // Bumped when a lost context comes back, to build the drawing again.
  const [generation, setGeneration] = React.useState(0)

  // The latest props, read by the draw loop without restarting it. Written in
  // an effect declared before the draw loop's, so it lands first each commit.
  const latest = {
    size: clamp(finite(size, 1), 0.3, 1.2),
    speed: finite(speed, 1),
    intensity: clamp(finite(intensity, 1), 0, 1.5),
    interactive: interactive && !reduced,
    reduced,
  }
  const settings = React.useRef(latest)
  React.useEffect(() => {
    settings.current = latest
  })

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: "low-power",
    })
    const vertex = gl && compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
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
    const position = gl.getAttribLocation(program, "aPos")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    gl.clearColor(0, 0, 0, 0)

    const u = Object.fromEntries(uniformNames.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
      (typeof uniformNames)[number],
      WebGLUniformLocation | null
    >

    const toRgb = colourReader()
    let target = readLook(root, toRgb)
    const now = { ...target, a: [...target.a], b: [...target.b], c: [...target.c] }
    const live = {
      size: settings.current.size,
      intensity: settings.current.intensity,
      pulse: settings.current.reduced ? 0 : 1,
      px: 0,
      py: 0,
    }
    const pointer = { x: 0, y: 0 }
    let time = 2
    let rotation = 0
    let frame = 0
    let last = 0
    let visible = true
    let lost = false

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio))
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, width, height)
    }

    const draw = () => {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(u.uTime, time)
      gl.uniform2f(u.uRes, canvas.width, canvas.height)
      gl.uniform1f(u.uRot, rotation)
      gl.uniform1f(u.uMode, now.mode)
      gl.uniform1f(u.uIntensity, live.intensity)
      gl.uniform1f(u.uSize, live.size)
      gl.uniform1f(u.uGrain, now.grain)
      gl.uniform1f(u.uPulse, live.pulse)
      gl.uniform2f(u.uPointer, live.px, live.py)
      gl.uniform3fv(u.uA, now.a)
      gl.uniform3fv(u.uB, now.b)
      gl.uniform3fv(u.uC, now.c)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    // Eases toward the target over about the theme duration.
    const ease = (from: number, to: number, dt: number, rate = 8) => from + (to - from) * (1 - Math.exp(-rate * dt))

    const tick = (stamp: number) => {
      const dt = Math.min((stamp - (last || stamp)) / 1000, 0.1)
      last = stamp
      const s = settings.current
      time += dt * s.speed
      rotation = (rotation + dt * 0.3 * s.speed) % turn
      now.mode = ease(now.mode, target.mode, dt)
      now.grain = ease(now.grain, target.grain, dt)
      for (let i = 0; i < 3; i++) {
        now.a[i] = ease(now.a[i] ?? 0, target.a[i] ?? 0, dt)
        now.b[i] = ease(now.b[i] ?? 0, target.b[i] ?? 0, dt)
        now.c[i] = ease(now.c[i] ?? 0, target.c[i] ?? 0, dt)
      }
      live.size = ease(live.size, s.size, dt)
      live.intensity = ease(live.intensity, s.intensity, dt)
      live.pulse = ease(live.pulse, 1, dt)
      live.px = ease(live.px, s.interactive ? pointer.x : 0, dt, 3)
      live.py = ease(live.py, s.interactive ? pointer.y : 0, dt, 3)
      draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (lost) return
      if (settings.current.reduced) {
        // One still frame, colours swapped at once.
        Object.assign(now, { ...target, a: [...target.a], b: [...target.b], c: [...target.c] })
        live.size = settings.current.size
        live.intensity = settings.current.intensity
        live.pulse = 0
        live.px = 0
        live.py = 0
        draw()
        return
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const refresh = () => {
      target = readLook(root, toRgb)
      if (settings.current.reduced) start()
    }
    refreshRef.current = () => {
      refresh()
      start()
    }

    resize()
    start()

    const sizeWatch = new ResizeObserver(() => {
      resize()
      if (settings.current.reduced && !lost) draw()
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

    // The theme lives on <html>: a class, a data-theme or inline variables.
    const themeWatch = new MutationObserver(refresh)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    // An app may set --orb-1 to --orb-3 on the Orb itself, by style or class.
    themeWatch.observe(root, { attributes: true, attributeFilter: ["class", "style"] })
    const scheme = window.matchMedia("(prefers-color-scheme: dark)")
    scheme.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", start)

    // Only measures when the orb leans and is on screen, and never from a
    // box with no size (a hidden tab panel), which would give NaN.
    const onPointer = (event: PointerEvent) => {
      if (!settings.current.interactive || !visible || event.pointerType === "touch") return
      const box = root.getBoundingClientRect()
      if (!box.width || !box.height) return
      pointer.x = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1)
      pointer.y = clamp(-(((event.clientY - box.top) / box.height) * 2 - 1), -1, 1)
    }
    // The pointer leaves the window or the window loses focus: lean back to
    // the middle.
    const centre = () => {
      pointer.x = 0
      pointer.y = 0
    }
    const onOut = (event: PointerEvent) => {
      if (!event.relatedTarget) centre()
    }
    window.addEventListener("pointermove", onPointer, { passive: true })
    document.addEventListener("pointerout", onOut)
    window.addEventListener("blur", centre)

    // The browser can take the graphics context away (a sleeping tab, a GPU
    // short of memory, too many on the page). Hold the drawing, show the
    // still gradient, and build it again when the context comes back.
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
      sizeWatch.disconnect()
      viewWatch.disconnect()
      themeWatch.disconnect()
      scheme.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", start)
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("pointerout", onOut)
      window.removeEventListener("blur", centre)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      // Free what this run made, but keep the context: a canvas hands back
      // the same context on the next mount, and a lost one never draws again.
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    }
  }, [generation])

  // A new tone, size, strength or reduced motion setting: read the theme
  // again and restart, so a still frame redraws too.
  React.useEffect(() => {
    refreshRef.current()
  }, [tone, reduced, latest.size, latest.intensity])

  // The still gradient: a ring in the theme's three orb colours, the orb's
  // own shape, at its size and strength.
  const still: React.CSSProperties | undefined = fallback
    ? {
        backgroundImage:
          "radial-gradient(closest-side, transparent 15%, color-mix(in oklab, var(--orb-3) 15%, transparent) 32%, color-mix(in oklab, var(--orb-2) 70%, transparent) 46%, var(--orb-1) 53%, transparent 58%)",
        backgroundSize: `${latest.size * 100}% ${latest.size * 100}%`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: Math.min(latest.intensity, 1),
      }
    : undefined

  return (
    <div
      ref={rootRef}
      data-slot="orb"
      data-orb-tone={tone}
      aria-hidden="true"
      className={cn("pointer-events-none relative size-full", className)}
      style={still ? { ...still, ...style } : style}
      {...props}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  )
}

export { Orb }
export type { OrbProps, OrbTone }
