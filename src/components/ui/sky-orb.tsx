"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, toward, useFrame } from "@/components/ui/use-motion"

// Sky Orb: a Narrator to talk with, as a round piece of sky. It swells with
// the voice it hears, its clouds hurry while it thinks, and it warms to the
// light of a low sun when it is the one speaking. Quiet, the clouds drift.
// level is asked on every frame, so nothing has to render.
// Reduced motion: the clouds all but stop and it keeps its size.
// It is hidden from a screen reader: the words beside it say what happens.

type SkyOrbState = "quiet" | "listening" | "thinking" | "speaking"

const vertex = `attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}`
const fragment = `precision highp float;varying vec2 v;uniform float time,level,warm;
float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float cloud(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+3.1;a*=.5;}return s;}
void main(){
  float r=.82+level*.13,turn=atan(v.y,v.x);
  r+=level*.02*sin(turn*3.+time*3.);
  float d=length(v)/r;float edge=1.-smoothstep(.985,1.,d);
  if(edge<=0.){gl_FragColor=vec4(0.);return;}
  float z=sqrt(max(0.,1.-d*d));vec3 q=vec3(v/r,z);
  float c=cos(time*.12),s=sin(time*.12);q.xz=mat2(c,-s,s,c)*q.xz;
  float w=cloud(q*1.7+vec3(0,time*.05,0));
  float k=cloud(q*2.3+w*1.6+vec3(time*.07,0,0));
  float up=smoothstep(-.8,.8,v.y/r);
  vec3 sky=mix(vec3(.64,.83,.96),vec3(.30,.55,.86),up);
  sky=mix(sky,mix(vec3(.93,.55,.36),vec3(.98,.80,.62),up),warm);
  vec3 col=mix(sky,vec3(1.,.995,.985)-(1.-smoothstep(.5,.9,k))*vec3(.10,.07,.03),smoothstep(.46,.72,k));
  gl_FragColor=vec4(min(col*(.90+.10*z),vec3(.95)),1.)*edge;}`

function SkyOrb({
  state = "quiet",
  level,
  size = 224,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  state?: SkyOrbState
  // How loud the voice is now, 0 to 1, or a function that says so.
  level?: number | (() => number)
  // In px.
  size?: number
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const draw = React.useRef<((time: number, level: number, warm: number) => void) | null>(null)
  const now = React.useRef({ time: 20, level: 0, warm: 0, pace: 1 })
  const [plain, setPlain] = React.useState(false)

  React.useEffect(() => {
    const element = canvas.current
    const gl = element?.getContext("webgl", { premultipliedAlpha: true })
    const program = gl?.createProgram()
    if (!element || !gl || !program) return setPlain(true)
    for (const [kind, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(kind)
      if (!shader) return setPlain(true)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return setPlain(true)
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const place = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(place)
    gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0)
    const [time, loud, warm] = ["time", "level", "warm"].map((name) => gl.getUniformLocation(program, name))
    draw.current = (t, l, m) => {
      const side = Math.round(element.clientWidth * Math.min(2, window.devicePixelRatio || 1))
      if (element.width !== side) element.width = element.height = side
      gl.viewport(0, 0, side, side)
      gl.uniform1f(time, t)
      gl.uniform1f(loud, l)
      gl.uniform1f(warm, m)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    return () => {
      draw.current = null
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  useFrame(canvas, (dt) => {
    const it = now.current
    const still = prefersReducedMotion(canvas.current)
    const heard = state === "listening" || state === "speaking" ? clamp((typeof level === "function" ? level() : level) ?? 0, 0, 1) : 0
    it.level = still ? 0 : toward(it.level, heard, dt, heard > it.level ? 24 : 7)
    it.pace = toward(it.pace, state === "thinking" ? 5 : 1, dt, 3)
    it.warm = toward(it.warm, state === "speaking" ? 1 : 0, dt, 3)
    it.time += dt * it.pace * (still ? 0.15 : 1)
    draw.current?.(it.time, it.level, it.warm)
  })

  return (
    <div data-slot="sky-orb" data-state={state} aria-hidden="true" style={{ width: size, height: size, ...style }} className={cn("relative shrink-0", className)} {...props}>
      {plain && <span className="absolute inset-[9%] rounded-full bg-info/50" />}
      <canvas ref={canvas} className={cn("size-full", plain && "invisible")} />
    </div>
  )
}

export { SkyOrb }
export type { SkyOrbState }
