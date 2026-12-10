"use client"

import * as React from "react"
import { cn } from "cn"

import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Halftone Field: a texture of tiny squares, for behind a header, a sign
// in page or an empty panel. A slow, cloudy noise drifts across a grid of
// 2.5px cells (3 in its first cut), and an ordered dither sets each cell
// to ink or paper, so the clouds read as patches of fine pattern. Drawn
// on the GPU with plain WebGL, one canvas pixel per cell, scaled up sharp. Colours from the
// theme: --field-ink and --field-paper in globals.css, one set for Day and
// one for Night, both a step from the page, so it stays quiet behind
// content. An app gives it its own colours by setting those two variables
// on the field or anywhere above. seed picks the pattern: the same seed
// draws the same field. Fills its box; decorative, so hidden from screen
// readers. Motion: like the Orb, it drifts from load, pauses off screen
// and in a hidden tab, and swaps colours at once on a theme change.
// Reduced motion draws one still frame. Without WebGL it is the paper.

const vertexSource = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"

const fragmentSource = `precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uSeed;
uniform vec3 uInk; uniform vec3 uPaper; uniform float uAngle;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
float b8(vec2 a){return b4(.5*a)*.25+b2(a);}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 p=(cell+.5)/uRes.y*1.6+uSeed;
  vec2 dir=vec2(cos(uAngle),sin(uAngle));
  float t=uTime*.035;
  vec2 q=vec2(fbm(p+dir*t),fbm(p+vec2(5.2,1.3)-dir*t*.7));
  vec2 r=vec2(fbm(p+3.2*q+vec2(1.7,9.2)+.11*t),fbm(p+3.2*q+vec2(8.3,2.8)-.09*t));
  float v=smoothstep(.28,.78,fbm(p+3.4*r));
  gl_FragColor=vec4(v>b8(cell)?uPaper:uInk,1.);
}`

// The cell, in CSS pixels.
const cellSize = 2.5

// FNV-1a, so a seed word always draws the same field.
function hash(text: string) {
  let value = 2166136261
  for (const character of text) {
    value ^= character.charCodeAt(0)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

// Any CSS colour the theme uses, as 0 to 1 channels, through a 1px canvas.
function colourReader() {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  return (value: string): [number, number, number] => {
    if (!probe || !value) return [1, 1, 1]
    probe.clearRect(0, 0, 1, 1)
    probe.fillStyle = value.trim()
    probe.fillRect(0, 0, 1, 1)
    const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data
    return [r / 255, g / 255, b / 255]
  }
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

function HalftoneField({
  seed = "antonio",
  speed = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // A word: the same word draws the same field.
  seed?: string
  // 1 is the slow drift; 0 holds it still.
  speed?: number
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const speedRef = React.useRef(speed)
  React.useEffect(() => {
    speedRef.current = speed
  })

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    // A fresh canvas each time, handed back on the way out: browsers keep
    // only about 16 drawing contexts alive at once.
    const canvas = document.createElement("canvas")
    canvas.className = "absolute inset-0 block size-full [image-rendering:pixelated]"
    root.append(canvas)
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" })
    const vertex = gl && compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
    const program = gl?.createProgram()
    if (!gl || !vertex || !fragment || !program) {
      canvas.remove()
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.remove()
      return
    }
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const u = (name: string) => gl.getUniformLocation(program, name)
    const uniforms = { res: u("uRes"), time: u("uTime"), seed: u("uSeed"), ink: u("uInk"), paper: u("uPaper"), angle: u("uAngle") }
    const value = hash(seed)
    gl.uniform2f(uniforms.seed, (value % 997) / 31, ((value >>> 10) % 991) / 29)
    gl.uniform1f(uniforms.angle, (((value >>> 20) % 360) * Math.PI) / 180)

    const toRgb = colourReader()
    let time = value % 1000
    let frame = 0
    let last = 0
    let visible = true

    const draw = () => {
      gl.uniform1f(uniforms.time, time)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const recolour = () => {
      const style = getComputedStyle(root)
      gl.uniform3f(uniforms.ink, ...toRgb(style.getPropertyValue("--field-ink")))
      gl.uniform3f(uniforms.paper, ...toRgb(style.getPropertyValue("--field-paper")))
      draw()
    }
    // One canvas pixel per cell; the browser scales the cells up, sharp.
    const resize = () => {
      const across = canvas.clientWidth / cellSize
      const down = canvas.clientHeight / cellSize
      canvas.width = Math.max(1, Math.ceil(across))
      canvas.height = Math.max(1, Math.ceil(down))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniforms.res, across, down)
      draw()
    }
    const tick = (stamp: number) => {
      const dt = Math.min((stamp - (last || stamp)) / 1000, 0.1)
      last = stamp
      time += dt * 0.5 * speedRef.current
      draw()
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (reduced) return draw()
      if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    resize()
    recolour()
    start()
    const sizeWatch = new ResizeObserver(resize)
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
    const themeWatch = new MutationObserver(recolour)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    document.addEventListener("visibilitychange", start)
    const onLost = () => canvas.remove()
    canvas.addEventListener("webglcontextlost", onLost)

    return () => {
      cancelAnimationFrame(frame)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      themeWatch.disconnect()
      document.removeEventListener("visibilitychange", start)
      canvas.removeEventListener("webglcontextlost", onLost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
      canvas.remove()
    }
  }, [seed, reduced])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-slot="halftone-field"
      className={cn("relative overflow-hidden bg-(--field-paper)", className)}
      {...props}
    />
  )
}

export { HalftoneField }
