"use client"

import * as React from "react"
import { cn } from "cn"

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
// Without WebGL, or while the browser has taken its graphics context away, a
// still gradient of the same colours stands in.

type NarratorState = "speaking" | "waiting" | "quiet"
type NarratorTone = "cobalt" | "ink" | "sea" | "dusk"

type NarratorProps = Omit<React.ComponentProps<"div">, "children"> & {
  // Reading, waiting for the listener to answer, or not playing.
  state?: NarratorState
  // How loud the voice is now, 0 to 1, or a function that says so.
  level?: number | (() => number)
  tone?: NarratorTone
  // In px.
  size?: number
  // Holds it still where it is.
  paused?: boolean
}

const vertexSource = `attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`
const fragmentSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;
uniform float zoom, px, R, F, S, open, still, grain, day;
uniform float H[32];
const float REACH = 1.6;
const float DEPTH = .55;
uniform vec3 core, pale, sky, deep, floor_;
vec3 hash(vec3 q){ q = fract(q*vec3(.1031,.11369,.13787)); q += dot(q,q.yxz+19.19); return -1.+2.*fract(vec3(q.x+q.y,q.x+q.z,q.y+q.z)*q.zyx); }
float noise(vec3 p){
  vec3 i=floor(p+(p.x+p.y+p.z)/3.); vec3 a=p-(i-(i.x+i.y+i.z)/6.);
  vec3 e=step(vec3(0.),a-a.yzx); vec3 i1=e*(1.-e.zxy), i2=1.-e.zxy*(1.-e);
  vec3 b=a-(i1-1./6.), c=a-(i2-1./3.), d=a-.5;
  vec4 h=max(.6-vec4(dot(a,a),dot(b,b),dot(c,c),dot(d,d)),0.);
  vec4 n=h*h*h*h*vec4(dot(a,hash(i)),dot(b,hash(i+i1)),dot(c,hash(i+i2)),dot(d,hash(i+1.)));
  return dot(vec4(31.316),n);
}
// Fine grain with no pattern in it: two draws together bunch round the middle.
float speck(vec2 q){ vec3 a=fract(vec3(q.xyx)*.1031); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float dust(vec2 q){ return speck(q)+speck(q+137.7)-1.; }
// The voice along the stream, x from 0 (being said now) to 1 (a moment ago).
float heard(float x){
  float s=0., w=0.; float at=clamp(x,0.,1.)*31.;
  for (int i=0;i<32;i++){ float d=(float(i)-at)/3.4; float k=exp(-d*d); s+=H[i]*k; w+=k; }
  return s/w;
}
// Colours are blended the way the eye does it, so no blend passes through grey.
vec3 shown(vec3 c){
  float l=c.x+.3963377774*c.y+.2158037573*c.z, m=c.x-.1055613458*c.y-.0638541728*c.z, s=c.x-.0894841775*c.y-1.291485548*c.z;
  l=l*l*l; m=m*m*m; s=s*s*s;
  vec3 r=clamp(vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s),0.,1.);
  return mix(12.92*r, 1.055*pow(max(r,vec3(1e-5)),vec3(1./2.4))-.055, step(.0031308,r));
}
void main(){
  vec2 uv=v*zoom; float len=length(uv);
  float edge=1.-smoothstep(R-px*.75, R+px*.75, len);
  if (edge<=0.) { gl_FragColor=vec4(0.); return; }
  vec2 q=uv/R; float p=min(len/R,1.);
  float dome=sqrt(max(1.-p*p,0.));
  // Wrapped a little, so the stream bends round toward the rim.
  vec2 g=q*(1.+DEPTH*.30*(1.-dome));

  float t=F;
  vec2 w1=vec2(noise(vec3(g*.40,t*.16)),noise(vec3(g*.40+7.3,t*.16+3.)));
  vec2 w2=vec2(noise(vec3(g*.85+w1*.8+2.1,t*.21+9.)),noise(vec3(g*.85+w1*.8+11.7,t*.21+5.)));
  vec2 z=g+w1*.62+w2*.16;
  float tilt=-1.18+.34*sin(t*.09)+.16*sin(t*.057+1.);
  vec2 down=vec2(cos(tilt),sin(tilt)), along=vec2(-down.y,down.x);
  float a=dot(z,down);

  // What was said, passing along the stream from left to right.
  float way=clamp(dot(g,along)*.5+.5,0.,1.);
  float said=heard(way)*(1.-.35*way);
  float swellAt=said*REACH;
  a+=.10*REACH*S+swellAt*.20-.10*still-.04*open;

  const float k=1.06;
  float wide=.05+.05*open+swellAt*.07;
  float up=smoothstep(-wide*.6, -wide*.6-.62*k, a+.22*w1.x);
  float mid=smoothstep(wide*.4-.05*k, wide*.4+.46*k, a);
  float low=smoothstep(.22, .22+.80*k, a);
  float bed=smoothstep(.62, .62+.85*k, a);

  float heart=exp(-pow(a/(.17*k+wide),2.));
  vec3 c=mix(pale,sky,.88*up);
  c=mix(c,sky,mid);
  c=mix(c,deep,low);
  c=mix(c,floor_,bed);
  c=mix(c,core,heart*(.30+.45*clamp(swellAt*1.3,0.,1.)+.22*open));
  // The two pools are never one flat colour.
  c.x+=.030*w2.x*(up+low);
  c=mix(c,vec3(c.x,mix(sky.yz,deep.yz,.55)),.35*up*clamp(.5+w2.y,0.,1.));

  // Roundness: light from above, a little less of it toward the foot, and a
  // thin lift just inside the upper rim.
  float light=q.y*.75-q.x*.25;
  c.x+=DEPTH*(.045*light*(1.-.5*dome)-.030*(1.-dome)*(1.-light));
  float rim=smoothstep(.90,1.,p)*smoothstep(-.15,.95,light);
  c.x+=DEPTH*.075*rim; c.yz*=1.-DEPTH*.25*rim;
  c.yz*=1.-.16*still;
  // By Day the pale stream would melt into the page where it meets the rim, so
  // the last stretch before the edge keeps enough colour to hold the circle.
  float hold=smoothstep(.66,1.,p)*smoothstep(.80,.93,c.x)*day;
  c=mix(c, vec3(.865, mix(pale.yz,sky.yz,.62)), hold*.8);

  c.x+=dust(floor(gl_FragCoord.xy))*grain*(.65+.35*low);
  vec3 o=shown(c);
  // The Night ceiling.
  o=min(o,vec3(mix(.937,1.,day)));
  // Half a step of dust at the end, so slow blends never band.
  o+=dust(gl_FragCoord.xy+51.)*.5/255.;
  gl_FragColor=vec4(clamp(o,0.,1.)*edge,edge);
}`

// The canvas is a little larger than the box, so the bubble can swell.
const zoom = 1.12
// How long a word takes to cross the stream: 32 samples, one each 0.05s.
const samples = 32
const beat = 0.05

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

const shades = ["core", "pale", "sky", "deep", "floor_"]

// The five shades, from the tone's two colours.
function readShades(element: Element) {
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

function Narrator({ state = "speaking", level, tone = "cobalt", size = 256, paused = false, className, style, ...props }: NarratorProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const refreshRef = React.useRef<() => void>(() => {})
  const [fallback, setFallback] = React.useState(false)
  // Bumped when a lost context comes back, to build the drawing again.
  const [generation, setGeneration] = React.useState(0)

  // The latest props, read by the draw loop without restarting it.
  const latest = { state, level, reduced, paused }
  const settings = React.useRef(latest)
  React.useEffect(() => {
    settings.current = latest
  })

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" })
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
    const position = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const places = new Map<string, WebGLUniformLocation | null>()
    const place = (name: string) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
      return places.get(name) ?? null
    }
    const put = (name: string, value: number) => gl.uniform1f(place(name), value)

    let target = readShades(root)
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
    const said = new Float32Array(samples + 2)
    const sent = new Float32Array(samples)

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const side = Math.max(1, Math.round(canvas.clientWidth * ratio))
      if (canvas.width !== side) canvas.width = canvas.height = side
      gl.viewport(0, 0, side, side)
    }

    const draw = (breath: number) => {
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
      shades.forEach((name, i) => gl.uniform3fv(place(name), colours[i]))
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
        swell = state === "speaking" ? 0.5 : 0
        sent.fill(state === "speaking" ? 0.3 : 0)
      }
      colours = target.colours
      day = target.day
      draw(0.5)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (lost) return
      if (settings.current.reduced || settings.current.paused) still()
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const refresh = () => {
      target = readShades(root)
      if (settings.current.reduced || settings.current.paused) start()
    }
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
      sizeWatch.disconnect()
      viewWatch.disconnect()
      themeWatch.disconnect()
      scheme.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", start)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      // The context itself is kept: a canvas hands back the same one.
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    }
  }, [generation])

  // Another tone, or a still frame that has to follow its state.
  React.useEffect(() => {
    refreshRef.current()
  }, [tone, reduced, paused])
  React.useEffect(() => {
    if (reduced) refreshRef.current()
  }, [state, reduced])

  return (
    <div
      ref={rootRef}
      data-slot="narrator"
      data-state={state}
      data-orb-tone={tone}
      aria-hidden="true"
      className={cn("pointer-events-none relative shrink-0", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {fallback && (
        <span className="absolute inset-[2.5%] rounded-full bg-[linear-gradient(160deg,color-mix(in_oklab,var(--orb-2)_60%,var(--background)),color-mix(in_oklab,var(--orb-2)_20%,var(--background))_42%,var(--orb-1)_88%)]" />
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

export { Narrator, voiceLevels, type NarratorProps, type NarratorState, type NarratorTone }
