"use client"

import * as React from "react"
import { cn } from "cn"

import { litMesh, type LitMesh } from "@/components/ui/lit-mesh"
import { clamp, lerp, loadPicture, prefersReducedMotion, toward, useDrag, useFrame, type Picture } from "@/components/ui/use-motion"

// Hanging Cloth: a picture printed on cloth that hangs from two pins. It
// sways, a pointer going past stirs it, and it can be pulled by any thread.
// Press it, or Enter, and it falls and the next one is hung.
// Reduced motion: no wind, and the next picture is simply there.

const columns = 22
const rows = 26
const points = columns * rows
const pins = [3, columns - 4]
const top = 34

// Wool weave, light from the upper left, and a soft edge where it turns away.
const paint = `void main(){vec3 n=normalize(nn);if(n.z<0.)n=-n;vec2 q=uv*vec2(210.,240.);
float w=.5+.5*sin(q.x*3.1416)*sin(q.y*3.1416);float l=.62+.46*max(0.,dot(n,normalize(vec3(-.5,-.45,.75))));
vec3 c=texture(a,uv).rgb;c=c*l*(.955+.06*w)+vec3(1.,.97,.93)*.07*pow(1.-n.z,2.);o=vec4(c,1.);}`

function HangingCloth({ pictures, label = "Next picture", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; label?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const mesh = React.useRef<LitMesh | null>(null)
  const [shown, setShown] = React.useState(0)
  const [plain, setPlain] = React.useState(false)
  const cloth = React.useRef({ now: new Float32Array(points * 3), was: new Float32Array(points * 3), w: 0, h: 0, box: "", grab: -1, x: 0, y: 0, stir: 0, fall: 0, pin: top, at: 0 })

  React.useEffect(() => {
    mesh.current = canvas.current && litMesh(canvas.current, columns, rows, paint)
    setPlain(!mesh.current)
    return () => mesh.current?.end()
  }, [])

  const hang = (w: number, h: number, above: number) => {
    const it = cloth.current
    it.w = Math.min(w * 0.62, 260)
    it.h = Math.min(h * 0.72, it.w * 1.15)
    for (let k = 0; k < points; k++) {
      const [i, j] = [k % columns, Math.floor(k / columns)]
      it.now.set([w / 2 + (i / (columns - 1) - 0.5) * it.w * 0.93, top - above + (j / (rows - 1)) * it.h, Math.sin((i / (columns - 1)) * Math.PI * 5) * 6], k * 3)
    }
    it.was.set(it.now)
  }
  const next = () => {
    const it = cloth.current
    it.at = (it.at + 1) % pictures.length
    setShown(it.at)
  }
  const drop = () => {
    const it = cloth.current
    if (it.fall) return
    if (prefersReducedMotion(canvas.current) || !mesh.current) next()
    else it.fall = 0.001
  }

  useFrame(canvas, (dt, now) => {
    const element = canvas.current
    const sheet = mesh.current
    const it = cloth.current
    if (!element || !sheet) return
    const { clientWidth: w, clientHeight: h } = element
    if (!w || !h) return
    if (it.box !== `${w} ${h}`) {
      it.box = `${w} ${h}`
      hang(w, h, 0)
    }
    if (it.fall) {
      it.fall += dt
      if (it.fall > 1) {
        next()
        hang(w, h, h)
        it.fall = 0
        it.pin = top - h
      }
    } else it.pin = toward(it.pin, top, dt, 5.6)

    const { now: p, was } = it
    const [across, down] = [it.w / (columns - 1), it.h / (rows - 1)]
    const still = prefersReducedMotion(element)
    const step = 0.016 * 0.016
    for (let a = 0; a < points * 3; a += 3) {
      const wind = still ? 0 : (Math.sin(now * 1.1 + p[a] * 0.012) + Math.sin(now * 0.63 + p[a + 1] * 0.01)) * 160
      const near = Math.max(0, 1 - Math.hypot(p[a] - it.x, p[a + 1] - it.y) / 90) * it.stir
      const go = [(p[a] - was[a]) * 0.985 + near * 0.02, (p[a + 1] - was[a + 1]) * 0.985 + 1500 * step, (p[a + 2] - was[a + 2]) * 0.965 + (wind + Math.abs(near) * 40) * step]
      for (let d = 0; d < 3; d++) {
        was[a + d] = p[a + d]
        p[a + d] += go[d]
      }
    }
    it.stir *= 0.8
    const tie = (from: number, to: number, length: number, pull = 0.5) => {
      const [a, b] = [from * 3, to * 3]
      const [dx, dy, dz] = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]]
      const far = Math.hypot(dx, dy, dz) || 1
      const by = ((far - length) / far) * pull
      p[a] += dx * by
      p[a + 1] += dy * by
      p[a + 2] += dz * by
      p[b] -= dx * by
      p[b + 1] -= dy * by
      p[b + 2] -= dz * by
    }
    const slant = Math.hypot(across, down)
    for (let pass = 0; pass < 9; pass++) {
      for (let k = 0; k < points; k++) {
        const [i, j] = [k % columns, Math.floor(k / columns)]
        if (i < columns - 1) tie(k, k + 1, across)
        if (j < rows - 1) tie(k, k + columns, down)
        if (i < columns - 1 && j < rows - 1) {
          tie(k, k + columns + 1, slant, 0.2)
          tie(k + 1, k + columns, slant, 0.2)
        }
        if (i < columns - 2) tie(k, k + 2, across * 2, 0.05)
        if (j < rows - 2) tie(k, k + columns * 2, down * 2, 0.05)
      }
      if (!it.fall)
        pins.forEach((pin, side) => {
          for (let n = -1; n < 2; n++) p.set([w / 2 + (side ? 0.33 : -0.33) * it.w + n * across * 0.9, it.pin, 0], (pin + n) * 3)
        })
      if (it.grab >= 0) p.set([it.x, it.y, lerp(p[it.grab * 3 + 2], 40, 0.2)], it.grab * 3)
    }
    const { src } = pictures[it.at]
    sheet.lay(src, loadPicture(src))
    sheet.at.set(p)
    sheet.draw(w, h)
  })

  const drag = useDrag({
    down: ({ x, y }) => {
      const it = cloth.current
      let close = 44
      it.grab = -1
      for (let k = 0; k < points; k++) {
        const far = Math.hypot(it.now[k * 3] - x, it.now[k * 3 + 1] - y)
        if (far < close) {
          close = far
          it.grab = k
        }
      }
      Object.assign(it, { x, y, stir: 0 })
    },
    move: ({ x, y }) => Object.assign(cloth.current, { x, y }),
    up: (_, moved) => {
      const on = cloth.current.grab >= 0
      cloth.current.grab = -1
      if (!moved && (on || plain)) drop()
    },
  })
  return (
    <div
      data-slot="hanging-cloth"
      role="button"
      tabIndex={0}
      aria-label={`${pictures[shown].name}. ${label}`}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        event.preventDefault()
        drop()
      }}
      onMouseMove={(event) => {
        if (cloth.current.grab >= 0) return
        const box = event.currentTarget.getBoundingClientRect()
        Object.assign(cloth.current, { x: event.clientX - box.left, y: event.clientY - box.top, stir: clamp(event.movementX, -12, 12) })
      }}
      {...drag}
      className={cn("relative h-120 w-full cursor-grab touch-none rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="block size-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {plain && <img src={pictures[shown].src} alt="" className="absolute top-8 left-1/2 h-72 w-64 -translate-x-1/2 object-cover" />}
    </div>
  )
}

export { HangingCloth }
