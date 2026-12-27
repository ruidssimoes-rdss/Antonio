"use client"

import * as React from "react"
import { cn } from "cn"

import { litMesh, type LitMesh } from "@/components/ui/lit-mesh"
import { clamp, drawCover, isNight, isReady, loadPicture, prefersReducedMotion, toward, useDrag, useFrame, type Picture } from "@/components/ui/use-motion"

// Turning Ribbon: pictures set along one band that winds round itself, bent
// for real and lit on its front, darker on its back. It turns slowly, and
// carries on when it is thrown. A picture for a page, not a way through one:
// nothing on it can be opened. The first twelve pictures are used.
// The arrow keys turn it. Reduced motion: it turns by hand only.

const columns = 420
const rows = 5
const tile = 384
const turns = 4.4

// Tiles with round corners cut out of one long band; the band's back is dim.
const paint = `uniform vec3 q;uniform vec2 k;uniform float dim;void main(){float s=uv.x*q.x+q.y,f=fract(s),i=mod(floor(s),12.);
vec2 p=(vec2(f,uv.y)-.5)*k,e=abs(p)-(k*.5-vec2(4.,1.)-12.);float d=length(max(e,0.))+min(max(e.x,e.y),0.)-12.;float al=clamp(.5-d/fwidth(d),0.,1.);if(al<.02)discard;
vec3 n=normalize(nn);bool back=n.z<0.;if(back)n=-n;float r=k.x/k.y;vec2 t=clamp(vec2((f-.5)*min(1.,r)+.5,(uv.y-.5)*min(1.,1./r)+.5),.01,.99);
vec2 g=vec2(4.,3.),m=(vec2(mod(i,4.),floor(i/4.))+t)/g;vec3 c=textureGrad(a,m,dFdx(uv*vec2(q.x,1.))/g,dFdy(uv*vec2(q.x,1.))/g).rgb;
float l=dot(n,normalize(vec3(-.45,-.35,.8))),h=pow(max(0.,dot(n,normalize(vec3(-.32,-.2,.93)))),60.);
c=back?mix(c*.42,vec3(dim),.35)*(.7+.3*n.z):c*(.5+.58*max(0.,l))+h*.13;o=vec4(c*al,al);}`

function TurningRibbon({ pictures, label = "A ribbon of pictures", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const mesh = React.useRef<LitMesh | null>(null)
  const band = React.useRef({ at: 0, v: 0.5, held: false, laid: false })
  React.useEffect(() => {
    mesh.current = canvas.current && litMesh(canvas.current, columns, rows, paint, true)
    band.current.laid = false
    return () => mesh.current?.end()
  }, [pictures])

  useFrame(canvas, (dt, now) => {
    const element = canvas.current
    const sheet = mesh.current
    const it = band.current
    if (!element || !sheet) return
    const { clientWidth: w, clientHeight: h } = element
    if (!w || !h) return
    if (!it.laid) {
      const twelve = Array.from({ length: 12 }, (_, i) => loadPicture(pictures[i % pictures.length].src))
      if (!twelve.every(isReady)) return
      const board = document.createElement("canvas")
      board.width = tile * 4
      board.height = tile * 3
      const c = board.getContext("2d")
      if (!c) return
      twelve.forEach((picture, i) => drawCover(c, picture, (i % 4) * tile, Math.floor(i / 4) * tile, tile, tile))
      sheet.lay("board", board)
      it.laid = true
    }
    const still = prefersReducedMotion(element)
    if (!it.held) {
      it.v = toward(it.v, still ? 0 : 0.32, dt, 1.5)
      it.at += it.v * dt
    }
    const big = w > 480
    const [radius, wide, tall] = big ? [176, 148, 158] : [124, 116, 128]
    const pitch = (big ? 206 : 172) + clamp(Math.abs(it.v) * 3, 0, 18)
    const slope = pitch / (2 * Math.PI * radius)
    const length = Math.hypot(1, slope)
    for (let i = 0; i < columns; i++) {
      const angle = (i / (columns - 1) - 0.5) * turns * 2 * Math.PI
      const r = radius * (still ? 1 : 1 + 0.07 * Math.sin(angle * 0.55 + now * 0.5))
      const [sin, cos] = [Math.sin(angle), Math.cos(angle)]
      const x = w / 2 + (still ? 0 : Math.sin(angle * 0.22 + now * 0.35) * 16)
      const y = h / 2 - (angle / (2 * Math.PI)) * pitch
      for (let j = 0; j < rows; j++) {
        const up = (j / (rows - 1) - 0.5) * tall
        sheet.at.set([x + sin * r + ((cos * slope) / length) * up, y + up / length, cos * r - ((sin * slope) / length) * up], (j * columns + i) * 3)
      }
    }
    sheet.put("q", (turns * 2 * Math.PI * radius) / wide, -it.at, 0)
    sheet.put("k", wide, tall)
    sheet.put("dim", isNight(element) ? 0.1 : 0.72)
    sheet.draw(w, h)
  })
  const drag = useDrag({
    down: () => Object.assign(band.current, { held: true, v: 0 }),
    move: ({ dx, dy }) => {
      band.current.at += dx / 118 - dy / 260
    },
    up: ({ vx, vy }) => Object.assign(band.current, { held: false, v: clamp(vx / 118 - vy / 260, -12, 12) }),
  })
  return (
    <div
      data-slot="turning-ribbon"
      role="img"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
        if (!by) return
        event.preventDefault()
        band.current.v = by * 4
      }}
      {...drag}
      className={cn("h-130 w-full cursor-grab touch-pan-y rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
    </div>
  )
}

export { TurningRibbon }
