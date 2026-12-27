"use client"

import * as React from "react"
import { cn } from "cn"

import { litMesh, type LitMesh } from "@/components/ui/lit-mesh"
import { Spring, clamp, drawCover, isReady, loadPicture, prefersReducedMotion, useDrag, useFrame, type Picture } from "@/components/ui/use-motion"

// Page Fold: a pad of printed pages. The top one's corner is up; pull it and
// the page rolls over your finger as paper does, lit and with its shadow on
// the page below. Past halfway, or thrown, it leaves by the edge. A press or
// Enter turns it too. Corner Fold marks a page; this turns one.
// Reduced motion: the next page is simply there.

const wide = 252
const tall = 332
const columns = 46
const rows = 58
const paper = "#fbfaf7"
// The corner at rest, this far in from its place.
const rest = { x: -30, y: -24 }

const paint = `void main(){vec3 n=normalize(nn);bool back=n.z<0.;if(back)n=-n;vec3 L=normalize(vec3(-.5,-.4,.78));
float l=1.+.62*(dot(n,L)-L.z);vec3 c=texture(a,uv).rgb;if(back)c=mix(c,vec3(.965,.955,.935),.93);c*=l;
c+=pow(max(0.,dot(n,normalize(vec3(-.3,-.3,.9)))),40.)*(back?.05:0.);o=vec4(c,1.);}`

function PageFold({ pages, label = "Next page", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pages: Picture[]; label?: string }) {
  const under = React.useRef<HTMLCanvasElement>(null)
  const over = React.useRef<HTMLCanvasElement>(null)
  const mesh = React.useRef<LitMesh | null>(null)
  const printed = React.useRef(new Map<string, HTMLCanvasElement>())
  const corner = React.useRef({ x: new Spring(rest.x, 170, 24), y: new Spring(rest.y, 170, 24), from: null as { x: number; y: number } | null, going: false, at: 0 })
  const [shown, setShown] = React.useState(0)

  React.useEffect(() => {
    mesh.current = over.current && litMesh(over.current, columns, rows, paint)
    return () => mesh.current?.end()
  }, [])

  // A page as it is printed: the picture, a margin and its name.
  const print = ({ src, name }: Picture, face: string) => {
    const done = printed.current.get(src)
    const picture = loadPicture(src)
    if (done) return done
    if (!isReady(picture)) return null
    const sheet = document.createElement("canvas")
    sheet.width = wide * 3
    sheet.height = tall * 3
    const c = sheet.getContext("2d")
    if (!c) return null
    c.scale(3, 3)
    c.fillStyle = paper
    c.fillRect(0, 0, wide, tall)
    drawCover(c, picture, 12, 12, wide - 24, tall - 66)
    c.fillStyle = "#2b2b2b"
    c.font = `400 15px ${face}`
    c.fillText(name, 14, tall - 22)
    printed.current.set(src, sheet)
    return sheet
  }
  const settle = (stiff: number, calm: number, x: number, y: number) => {
    const it = corner.current
    Object.assign(it.x, { k: stiff, c: calm, to: x })
    Object.assign(it.y, { k: stiff, c: calm, to: y })
  }
  const next = () => {
    const it = corner.current
    it.at++
    it.going = false
    it.x.jump(-2)
    it.y.jump(-2)
    settle(170, 24, rest.x, rest.y)
    setShown(it.at)
  }
  const turn = () => {
    const it = corner.current
    if (it.going) return
    it.from = null
    if (prefersReducedMotion(over.current) || !mesh.current) return next()
    it.going = true
    settle(34, 9.5, -2000, it.y.x * 1.6 - 40)
  }

  useFrame(over, (dt) => {
    const [top, below, sheet] = [over.current, under.current, mesh.current]
    if (!top || !below) return
    const { clientWidth: w, clientHeight: h } = top
    const it = corner.current
    const face = getComputedStyle(top).fontFamily
    const page = print(pages[it.at % pages.length], face)
    const after = print(pages[(it.at + 1) % pages.length], face)
    if (!w || !page || !after) return
    const [left, up] = [(w - wide) / 2, (h - tall) / 2]
    it.x.step(dt)
    it.y.step(dt)

    // The paper rolls round a cylinder that lies across the pull. Beyond the
    // line where the roll begins, points go round it and then lie flat, upside
    // down.
    const dx = Math.max(2, -it.x.x)
    const dy = clamp(-it.y.x, -dx * 0.75, dx * 0.75)
    const pull = Math.hypot(dx, dy)
    const [nx, ny] = [dx / pull, dy / pull]
    const radius = clamp(pull * 0.13, 5, 34)
    const roll = wide * nx + tall * ny - (pull + Math.PI * radius) / 2
    if (sheet) {
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
          const [x, y] = [(i / (columns - 1)) * wide, (j / (rows - 1)) * tall]
          const s = x * nx + y * ny
          const past = s - roll
          const angle = past / radius
          const flat = past - Math.PI * radius
          const along = past <= 0 ? s : angle < Math.PI ? roll + radius * Math.sin(angle) : roll - flat
          const z = past <= 0 ? 0 : angle < Math.PI ? radius * (1 - Math.cos(angle)) : 2 * radius + flat * 0.03
          sheet.at.set([left + x + (along - s) * nx, up + y + (along - s) * ny, z], (j * columns + i) * 3)
        }
      }
      sheet.lay(`${it.at % pages.length}`, page)
      sheet.draw(w, h)
    }

    const ratio = Math.min(2, window.devicePixelRatio || 1)
    if (below.width !== Math.round(w * ratio)) below.width = Math.round(w * ratio)
    if (below.height !== Math.round(h * ratio)) below.height = Math.round(h * ratio)
    const c = below.getContext("2d")
    if (!c) return
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    c.clearRect(0, 0, w, h)
    c.save()
    c.shadowColor = "rgba(0,0,0,.18)"
    c.shadowBlur = 18 * ratio
    c.shadowOffsetY = 8 * ratio
    c.fillStyle = paper
    c.fillRect(left, up, wide, tall)
    c.restore()
    c.drawImage(sheet ? after : page, left, up, wide, tall)
    if (sheet) {
      const [sx, sy] = [left + nx * (roll + radius * 0.6), up + ny * (roll + radius * 0.6)]
      const long = radius * 2.6 + 8
      const shade = c.createLinearGradient(sx, sy, sx + nx * long, sy + ny * long)
      shade.addColorStop(0, "rgba(30,20,10,.34)")
      shade.addColorStop(0.4, "rgba(30,20,10,.12)")
      shade.addColorStop(1, "rgba(30,20,10,0)")
      c.fillStyle = shade
      c.fillRect(left, up, wide, tall)
    }
    if (it.going && roll * 2 < -left - 60 && it.x.x < -wide * 2.1 - left) next()
  })
  const drag = useDrag({
    down: ({ x, w }) => {
      const it = corner.current
      if (!it.going && x > w * 0.35) it.from = { x: it.x.x, y: it.y.x }
    },
    move: ({ tx, ty }) => {
      const { from, going } = corner.current
      if (from && !going) settle(520, 42, Math.min(-6, from.x + tx * 1.15), from.y + ty)
    },
    up: ({ x, w, vx }, moved) => {
      const it = corner.current
      if (it.going) return
      if ((!moved && x > w * 0.35) || (it.from && moved && (it.x.to < -wide * 0.8 || vx < -500))) turn()
      else settle(170, 20, rest.x, rest.y)
      it.from = null
    },
  })
  return (
    <div
      data-slot="page-fold"
      role="button"
      tabIndex={0}
      aria-label={`${pages[shown % pages.length].name}. ${label}`}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        event.preventDefault()
        turn()
      }}
      {...drag}
      className={cn("relative h-100 w-full cursor-grab touch-pan-y overflow-hidden rounded-xl outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <canvas ref={under} aria-hidden="true" className="absolute inset-0 size-full" />
      <canvas ref={over} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  )
}

export { PageFold }
