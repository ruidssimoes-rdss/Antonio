"use client"

import * as React from "react"

import { cn } from "cn"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Glass Mark: António's mark as five small lit glass bodies. Inside every
// pill two layers of slow grey weather drift and shift against each other as
// the pointer moves, so the glass has depth; specks twinkle in the front
// layer; each pill shadows the one behind it past the cut; a highlight
// follows the pointer like a lamp and the weather stirs faster near it. The
// geometry is the mark's own (five 8 by 20 pills on a 24 box, each cut 1.2
// clear of the one in front), so it still reads as the mark. The pills move
// too: a slow wave runs front to back and they lean toward the light.
// Colours come from the theme: the pills are --logo-1 to --logo-5; light is
// --background in Day and --foreground in Night (the Night ceiling); the deep
// side is the other one. Drawn on the GPU with plain WebGL. It fills its box
// and centres the mark in it; size sets the mark in px, or it takes about a
// third of the box.
// Motion: a named exception like the Orb, it moves from load. It pauses off
// screen and in a hidden tab. Reduced motion, or speed 0, draws one still
// frame. Without WebGL, or while the browser has taken the graphics context
// away, the plain mark shows; it also holds the first paint until the glass
// draws.

type GlassMarkProps = Omit<React.ComponentProps<"div">, "children"> & {
  // The mark's side in px. Left out, it takes 36 percent of the box's
  // shorter side.
  size?: number
  // Animation speed, 1 is the calm default; 0 holds it still.
  speed?: number
  // The light follows the pointer and the weather stirs under it.
  interactive?: boolean
  // Read by screen readers. Empty hides it from them.
  label?: string
}

const GAP = 1.2
const PILLS = [0, 4, 8, 12, 16]

// The plain mark, for the first paint and without WebGL.
function PlainMark({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={style}>
      <defs>
        {PILLS.slice(1).map((x, i) => (
          <mask key={x} id={`${id}-cut${i + 1}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
            <rect x="-2" y="-2" width="28" height="28" fill="white" />
            <rect x={PILLS[i] - GAP} y={2 - GAP} width={8 + 2 * GAP} height={20 + 2 * GAP} rx={4 + GAP} fill="black" />
          </mask>
        ))}
      </defs>
      {PILLS.map((x, i) => ({ x, i }))
        .reverse()
        .map(({ x, i }) => (
          <rect
            key={x}
            x={x}
            y={2}
            width={8}
            height={20}
            rx={4}
            mask={i ? `url(#${id}-cut${i})` : undefined}
            style={{ fill: `var(--logo-${i + 1})` }}
          />
        ))}
    </svg>
  )
}

const vertexSource = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const fragmentSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform vec2 uOrigin;
uniform float uScale;
uniform vec2 uLamp;
uniform float uNear;
uniform float uPhase;
uniform vec3 uPill[5];
uniform vec3 uLight;
uniform vec3 uDeep;
uniform float uNight;
uniform vec2 uShift[5];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
// Distance to a pill: 8 wide, 20 tall, centred on x cx, on the 24 box.
float pill(float cx, vec2 q) { return length(q - vec2(cx, clamp(q.y, 6.0, 18.0))) - 4.0; }

void main() {
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 q = (fc - uOrigin) / uScale;
  if (q.x < -1.0 || q.x > 25.0 || q.y < 0.0 || q.y > 24.0) { gl_FragColor = vec4(0.0); return; }
  float d[5];
  for (int i = 0; i < 5; i++) d[i] = pill(4.0 + 4.0 * float(i), q - uShift[i]);
  // Each pill is cut 1.2 clear of every pill in front of it.
  float crisp = 1e9; vec3 base = uPill[0]; float cx = 4.0; float id = 0.0; float behind = 1e3; vec2 shift = vec2(0.0);
  for (int i = 0; i < 5; i++) {
    float s = d[i]; float prev = 1e3;
    for (int j = 0; j < 5; j++) { if (j < i) s = max(s, 1.2 - d[j]); if (j == i - 1) prev = d[j]; }
    if (s < crisp) { crisp = s; base = uPill[i]; cx = 4.0 + 4.0 * float(i); id = float(i); behind = prev; shift = uShift[i]; }
  }
  float a = clamp(0.5 - crisp * uScale, 0.0, 1.0);
  if (a <= 0.0) { gl_FragColor = vec4(0.0); return; }

  vec2 qs = q - shift;
  vec2 r = (qs - vec2(cx, clamp(qs.y, 6.0, 18.0))) / 4.0;
  float rl = min(length(r), 0.999);
  float h = sqrt(1.0 - rl * rl);
  float edge = 1.0 - h;
  vec3 n = normalize(vec3(r, h * 1.15));
  vec2 lp = (uLamp - uOrigin) / uScale;
  vec2 dl = q - lp;
  float near = uNear * exp(-dot(dl, dl) / 84.0);
  vec3 L = normalize(vec3((lp - q) / 11.0, 1.25));
  vec2 par = clamp((lp - vec2(12.0)) / 14.0, -1.2, 1.2);
  vec2 seed = vec2(id * 3.7, id * 1.3);
  vec2 bend = r * edge * 1.5;

  // Back layer: slow soft weather, shifts most with the pointer.
  vec2 g1 = q * 0.24 + bend - par * 0.55 + seed;
  float w = fbm(g1 * 1.3 - vec2(uPhase * 0.17, -uPhase * 0.11));
  float back = fbm(g1 + vec2(uPhase * 0.33, -uPhase * 0.22) + w * 1.6);
  // Front layer: fine wisps, shifts less.
  vec2 g2 = q * 0.5 + bend * 0.6 - par * 0.18 + seed * 1.7;
  float wisp = smoothstep(0.52, 0.78, fbm(g2 * 1.4 + vec2(-uPhase * 0.28, uPhase * 0.19) + back * 1.2));

  float lift = mix(0.42, 0.30, uNight);
  float sink = mix(0.30, 0.48, uNight);
  vec3 dark = mix(base, uDeep, sink);
  vec3 light = mix(base, uLight, lift);
  vec3 body = mix(dark, base, smoothstep(0.25, 0.6, back));
  body = mix(body, light, smoothstep(0.55, 0.85, back) * 0.8);
  body = mix(body, light, wisp * 0.55);

  // Specks in the front layer, twinkling slowly.
  vec2 sg = (g2 + vec2(uPhase * 0.05, 0.0)) * 9.0;
  vec2 cell = floor(sg);
  float hs = hash(cell + id * 17.0);
  vec2 so = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.5 + 0.25;
  float speck = step(0.975, hs) * smoothstep(0.14, 0.0, length(fract(sg) - so)) * (0.5 + 0.5 * sin(uPhase * 2.4 + hs * 40.0));
  body = mix(body, uLight, speck * 0.85 * h);

  // The glass is denser toward its sides.
  body = mix(body, dark, smoothstep(0.45, 1.0, edge) * mix(0.28, 0.4, uNight));
  // Light focused through the glass pools on the far side.
  vec2 pool = r + L.xy * 0.75;
  body = mix(body, light, exp(-dot(pool, pool) / 0.09) * (0.22 + 0.25 * uNear));
  vec3 col = body * (0.8 + 0.2 * max(dot(n, L), 0.0));
  // The pill in front casts a soft shadow just past the cut.
  col = mix(col, uDeep, 0.32 * exp(-max(behind - 1.2, 0.0) / 0.8) * step(0.5, id));
  // Highlights: one sharp, one broad.
  float rz = max(reflect(-L, n).z, 0.0);
  col = mix(col, uLight, clamp(pow(rz, 90.0) * (0.55 + 0.45 * uNear), 0.0, 1.0));
  col = mix(col, uLight, pow(rz, 7.0) * 0.12);
  // A thin bright rim just inside the edge, brighter on the lamp's side.
  float rim = smoothstep(0.84, 0.95, rl) * (1.0 - smoothstep(0.95, 0.995, rl));
  col = mix(col, uLight, rim * (0.22 + 0.25 * max(dot(normalize(r + 1e-4), normalize(lp - q + 1e-4)), 0.0)));
  col = mix(col, uLight, near * 0.1 * h);
  gl_FragColor = vec4(col * a, a);
}
`

const uniformNames = [
  "uRes",
  "uOrigin",
  "uScale",
  "uLamp",
  "uNear",
  "uPhase",
  "uPill",
  "uLight",
  "uDeep",
  "uNight",
  "uShift",
] as const

type Look = { pills: number[]; light: number[]; deep: number[]; night: number }

// Turns any CSS colour the theme uses into 0 to 1 channels, through a 1px
// canvas, so hex, rgb and oklch tokens all work.
function colourReader() {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  return (value: string) => {
    if (!probe || !value) return [0.5, 0.5, 0.5]
    probe.clearRect(0, 0, 1, 1)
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
  const read = (name: string) => toRgb(style.getPropertyValue(name))
  const page = read("--background")
  const ink = read("--foreground")
  // Night is the theme whose page is darker than its ink.
  const night = page.reduce((sum, v) => sum + v, 0) < ink.reduce((sum, v) => sum + v, 0) ? 1 : 0
  return {
    pills: [1, 2, 3, 4, 5].flatMap((i) => read(`--logo-${i}`)),
    light: night ? ink : page,
    deep: night ? page : ink,
    night,
  }
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

const finite = (value: number | undefined, fallback: number) =>
  value !== undefined && Number.isFinite(value) ? value : fallback

function GlassMark({ size, speed = 1, interactive = true, label = "António", className, style, ...props }: GlassMarkProps) {
  const id = `gm${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  // The props the draw loop reads without restarting.
  const settings = React.useRef({ size, speed: finite(speed, 1), interactive })
  React.useEffect(() => {
    settings.current = { size, speed: finite(speed, 1), interactive }
  })
  const still = reduced || finite(speed, 1) <= 0
  // The box's shorter side, for the plain mark before the glass draws.
  const [box, setBox] = React.useState(0)
  // Drawn: the glass has painted, so the plain mark under it can go.
  const [drawn, setDrawn] = React.useState(false)
  // Bumped when a lost context comes back, to build the drawing again.
  const [generation, setGeneration] = React.useState(0)

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false })
    const vertex = gl && compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
    const program = gl?.createProgram()
    if (!gl || !vertex || !fragment || !program) return setDrawn(false)
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.bindAttribLocation(program, 0, "aPos")
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return setDrawn(false)
    gl.useProgram(program)

    // One triangle that covers the whole canvas.
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.clearColor(0, 0, 0, 0)

    const u = Object.fromEntries(uniformNames.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
      (typeof uniformNames)[number],
      WebGLUniformLocation | null
    >

    const toRgb = colourReader()
    let look = readLook(root, toRgb)
    let ratio = 1
    let scale = 1
    let originX = 0
    let originY = 0
    const pointer = { x: 0, y: 0, on: false, speed: 0 }
    // The lamp eases after the pointer; at rest it drifts above the mark.
    const lamp = { x: 0, y: 0, near: 0.35 }
    let phase = 0
    let wave = 0
    // Each pill's shift in mark units: a slow wave runs front to back, and
    // they lean toward the light, the front pill most.
    const shift = new Float32Array(10)
    const place = () => {
      const half = 12 * scale
      const lx = Math.max(-1, Math.min(1, (lamp.x - (originX + half)) / half))
      const ly = Math.max(-1, Math.min(1, (lamp.y - (originY + half)) / half))
      for (let i = 0; i < 5; i++) {
        const k = 1 - i * 0.15
        const w = wave - i * 0.55
        shift[i * 2] = lx * 0.35 * k * lamp.near + Math.sin(w * 0.7) * 0.12
        shift[i * 2 + 1] = Math.sin(w) * 0.45 + ly * 0.3 * k * lamp.near
      }
    }
    let frame = 0
    let last = 0
    let visible = true
    let lost = false

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio))
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, width, height)
      const side = Math.min(canvas.clientWidth, canvas.clientHeight)
      setBox(side)
      scale = ((settings.current.size ?? side * 0.36) / 24) * ratio
      originX = width / 2 - 12 * scale
      originY = height / 2 - 12 * scale
      if (!lamp.x && !lamp.y) {
        lamp.x = width / 2
        lamp.y = originY + 6 * scale
      }
    }

    const draw = () => {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.uRes, canvas.width, canvas.height)
      gl.uniform2f(u.uOrigin, originX, originY)
      gl.uniform1f(u.uScale, scale)
      gl.uniform2f(u.uLamp, lamp.x, lamp.y)
      gl.uniform1f(u.uNear, lamp.near)
      gl.uniform1f(u.uPhase, phase)
      gl.uniform3fv(u.uPill, look.pills)
      gl.uniform3fv(u.uLight, look.light)
      gl.uniform3fv(u.uDeep, look.deep)
      gl.uniform1f(u.uNight, look.night)
      gl.uniform2fv(u.uShift, shift)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      setDrawn(true)
    }

    const ease = (from: number, to: number, dt: number, rate: number) => from + (to - from) * (1 - Math.exp(-rate * dt))

    const tick = (stamp: number) => {
      const dt = Math.min((stamp - (last || stamp)) / 1000, 0.05)
      last = stamp
      let tx: number
      let ty: number
      if (pointer.on && settings.current.interactive) {
        tx = pointer.x
        ty = pointer.y
      } else {
        const t = stamp / 1000
        tx = canvas.width / 2 + Math.sin(t * 0.21) * 10 * scale
        ty = originY + 6 * scale + Math.cos(t * 0.16) * 6 * scale
      }
      lamp.x = ease(lamp.x, tx, dt, 6)
      lamp.y = ease(lamp.y, ty, dt, 6)
      lamp.near = ease(lamp.near, pointer.on && settings.current.interactive ? 1 : 0.35, dt, 3)
      pointer.speed = ease(pointer.speed, 0, dt, 6)
      phase += dt * settings.current.speed * (0.6 + lamp.near * 1.1 + Math.min(pointer.speed, 40) * 0.03)
      wave += dt * settings.current.speed * 1.1
      place()
      draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (lost) return
      if (still) return draw()
      if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    resize()
    start()

    const sizeWatch = new ResizeObserver(() => {
      resize()
      if (still && !lost) draw()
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

    const refresh = () => {
      look = readLook(root, toRgb)
      if (still && !lost) draw()
    }
    const themeWatch = new MutationObserver(refresh)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    const scheme = window.matchMedia("(prefers-color-scheme: dark)")
    scheme.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", start)

    // The pointer moves the lamp and stirs the weather; it never blocks a
    // scroll or a click.
    const onMove = (event: PointerEvent) => {
      if (still || !settings.current.interactive) return
      const box = canvas.getBoundingClientRect()
      const x = (event.clientX - box.left) * ratio
      const y = (event.clientY - box.top) * ratio
      if (pointer.on) pointer.speed += Math.hypot(x - pointer.x, y - pointer.y) / ratio / 4
      pointer.x = x
      pointer.y = y
      pointer.on = true
    }
    const onLeave = () => {
      pointer.on = false
    }
    root.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", onLeave)

    const onLost = (event: Event) => {
      event.preventDefault()
      lost = true
      cancelAnimationFrame(frame)
      setDrawn(false)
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
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      if (!lost) {
        gl.deleteBuffer(buffer)
        gl.deleteProgram(program)
        gl.deleteShader(vertex)
        gl.deleteShader(fragment)
      }
    }
  }, [still, generation])

  const side = size ?? box * 0.36
  return (
    <div
      ref={rootRef}
      data-slot="glass-mark"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("relative flex items-center justify-center", className)}
      style={style}
      {...props}
    >
      <PlainMark id={id} className={cn("shrink-0", (drawn || !side) && "invisible")} style={{ width: side, height: side }} />
      <canvas ref={canvasRef} aria-hidden className={cn("absolute inset-0 size-full", !drawn && "invisible")} />
    </div>
  )
}

export { GlassMark }
