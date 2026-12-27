"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, toward, useFrame } from "@/components/ui/use-motion"

// Coast Walk: a road down the Portuguese coast that is drawn as you scroll
// inside it, with a stamp put down at every stop. The coast is the real one,
// from Peniche to Sagres. The dots at the side go straight to a stop.
// Every stop is a button with its name. Reduced motion: the map jumps.

type CoastStop = { name: string; picture: string; lon: number; lat: number; value?: string }

const place = ([lon, lat]: number[]) => [(lon + 9.9) * 520, (39.62 - lat) * 640]
// Longitudes and latitudes along the shore, north to south.
const shore = [-8.86, 40.25, -8.9, 40.05, -8.98, 39.83, -9.05, 39.7, -9.08, 39.6, -9.1, 39.52, -9.22, 39.42, -9.34, 39.38, -9.41, 39.36, -9.35, 39.33, -9.34, 39.25, -9.36, 39.13, -9.41, 39.03, -9.42, 38.95, -9.44, 38.87, -9.5, 38.78, -9.48, 38.71, -9.42, 38.69, -9.33, 38.68, -9.22, 38.69, -9.13, 38.71, -9.17, 38.67, -9.24, 38.66, -9.21, 38.58, -9.18, 38.5, -9.22, 38.41, -9.1, 38.44, -8.98, 38.48, -8.9, 38.51, -8.88, 38.46, -8.81, 38.38, -8.78, 38.25, -8.8, 38.1, -8.87, 37.96, -8.8, 37.86, -8.8, 37.72, -8.8, 37.55, -8.8, 37.44, -8.86, 37.32, -8.9, 37.2, -8.97, 37.08, -9.0, 37.02, -8.95, 37.0, -8.86, 37.05, -8.72, 37.08, -8.62, 37.12, -8.3, 37.08]
const road = [-9.36, 39.355, -9.28, 39.25, -9.33, 39.08, -9.4, 38.96, -9.41, 38.84, -9.39, 38.74, -9.32, 38.69, -9.2, 38.72, -9.1, 38.62, -8.98, 38.55, -8.8, 38.5, -8.75, 38.37, -8.72, 38.2, -8.78, 38.0, -8.72, 37.85, -8.74, 37.6, -8.77, 37.42, -8.82, 37.25, -8.9, 37.1, -8.94, 37.02]

// A smooth line through every point.
function through(flat: number[]) {
  const points = Array.from({ length: flat.length / 2 }, (_, i) => place(flat.slice(i * 2, i * 2 + 2)))
  return points.reduce((path, [x, y], i) => {
    if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`
    const [a, b, n] = [points[Math.max(0, i - 2)], points[i - 1], points[Math.min(points.length - 1, i + 1)]]
    const bend = 0.17
    const numbers = [b[0] + (x - a[0]) * bend, b[1] + (y - a[1]) * bend, x - (n[0] - b[0]) * bend, y - (n[1] - b[1]) * bend, x, y]
    return `${path}C${numbers.map((value) => value.toFixed(1)).join(" ")}`
  }, "")
}
const [land, way] = [through(shore), through(road)]
const turns = [-5, 4, -3, 5, 3, -4]

function CoastWalk({ stops, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & {
  // From north to south, each near the road.
  stops: CoastStop[]
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const world = React.useRef<HTMLDivElement>(null)
  const line = React.useRef<SVGPathElement>(null)
  const dot = React.useRef<SVGGElement>(null)
  const walk = React.useRef({ at: 0, x: 0, y: 0, started: false, stops: [] as number[] })
  const [passed, setPassed] = React.useState(1)
  // How far down the road each stop is, 0 to 1.
  React.useEffect(() => {
    const path = line.current
    if (!path) return
    const length = path.getTotalLength()
    walk.current.stops = stops.map(({ lon, lat }) => {
      const [x, y] = place([lon, lat])
      let [best, close] = [0, Infinity]
      for (let i = 0; i <= 300; i++) {
        const at = path.getPointAtLength((length * i) / 300)
        const far = Math.hypot(at.x - x, at.y - y)
        if (far < close) [best, close] = [i / 300, far]
      }
      return best
    })
  }, [stops])
  useFrame(box, (dt) => {
    const [view, path] = [box.current, line.current]
    if (!view || !path || !world.current) return
    const it = walk.current
    const still = prefersReducedMotion(view)
    const { clientWidth: w, clientHeight: h } = view
    it.at = still ? view.scrollTop / Math.max(1, view.scrollHeight - h) : toward(it.at, clamp(view.scrollTop / Math.max(1, view.scrollHeight - h), 0, 1), dt, 9)
    const here = path.getPointAtLength(path.getTotalLength() * it.at)
    const to = { x: w / 2 - here.x + Math.min(70, w * 0.16), y: h / 2 - here.y }
    if (!it.started || still) Object.assign(it, to, { started: true })
    it.x = toward(it.x, to.x, dt, 7)
    it.y = toward(it.y, to.y, dt, 7)
    world.current.style.transform = `translate3d(${it.x}px, ${it.y}px, 0)`
    path.style.strokeDashoffset = String(1 - it.at)
    dot.current?.setAttribute("transform", `translate(${here.x} ${here.y})`)
    setPassed(it.stops.filter((stop) => it.at >= stop - 0.025).length)
  })
  const go = (i: number) => {
    const view = box.current
    view?.scrollTo({ top: walk.current.stops[i] * (view.scrollHeight - view.clientHeight), behavior: prefersReducedMotion(view) ? "auto" : "smooth" })
  }
  return (
    <div
      ref={box}
      data-slot="coast-walk"
      className={cn("no-scrollbar relative h-120 w-full overflow-y-auto rounded-xl bg-[#d3e0e6] text-[#26415f] dark:bg-[#1b252c] dark:text-[#a9c4dc]", className)}
      {...props}
    >
      <div className="sticky top-0 h-full overflow-hidden">
        <div ref={world} aria-hidden="true" className="absolute top-0 left-0 h-425 w-225">
          <svg viewBox="0 0 900 1700" fill="none" className="absolute inset-0 overflow-visible">
            {[44, 30, 18, 9].map((deep, i) => (
              <path key={deep} d={land} stroke="currentColor" strokeOpacity={0.05 + i * 0.04} strokeWidth={deep * 2} strokeLinejoin="round" />
            ))}
            <path d={`${land}L1600 1626L1600 -403Z`} className="fill-[#f3ecdc] dark:fill-[#2b2924]" />
            <path d={land} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            <path d={way} stroke="currentColor" strokeOpacity=".4" strokeWidth="1.6" strokeDasharray="1 7" strokeLinecap="round" />
            <path ref={line} d={way} pathLength={1} stroke="#d8582f" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            {stops.map(({ name, lon, lat }, i) => (
              <g key={name} transform={`translate(${place([lon, lat]).join(" ")})`}>
                <circle r="4.5" strokeWidth="2" stroke={passed > i ? "#d8582f" : "currentColor"} className="fill-[#f3ecdc] dark:fill-[#2b2924]" />
                <text x="14" y="5" fontSize="15" paintOrder="stroke" strokeWidth="5" strokeLinejoin="round" className="fill-current stroke-[#f3ecdc] dark:stroke-[#2b2924]">
                  {name}
                </text>
              </g>
            ))}
            <g ref={dot}>
              <circle r="11" fill="#d8582f" fillOpacity=".18" />
              <circle r="5.5" fill="#d8582f" />
            </g>
          </svg>
          {stops.map(({ name, picture, lon, lat, value }, i) => {
            const [x, y] = place([lon, lat])
            const turn = turns[i % turns.length]
            const down = passed > i
            return (
              <div key={name} style={{ left: x - 160, top: y - 74, transform: down ? `rotate(${turn}deg)` : `rotate(${turn * 3}deg) scale(1.35)` }} className={cn("absolute transition-[transform,opacity] duration-theme ease-spring motion-reduce:transition-none", !down && "opacity-0")}>
                <Stamp picture={picture} name={name} value={value} />
              </div>
            )
          })}
        </div>
        <nav className="absolute top-1/2 right-1 flex -translate-y-1/2 flex-col">
          {stops.map(({ name }, i) => (
            <button key={name} type="button" aria-label={name} aria-current={passed === i + 1 ? "step" : undefined} onClick={() => go(i)} className="flex size-9 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-current pointer-coarse:size-11">
              <span className={cn("size-2 rounded-full transition-[scale,background-color] duration-move ease-spring motion-reduce:transition-none", passed === i + 1 ? "scale-150 bg-[#d8582f]" : "bg-current opacity-40")} />
            </button>
          ))}
        </nav>
      </div>
      <div className="h-[420%]" />
    </div>
  )
}

const teeth = "linear-gradient(black 0 0) center / calc(100% - 10px) calc(100% - 10px) no-repeat, radial-gradient(circle, transparent 2.6px, black 3px) -5px -5px / 10px 10px"
// A postage stamp, its edge bitten out by the perforations.
function Stamp({ picture, name, value, className, style, ...props }: Omit<React.ComponentProps<"span">, "children"> & { picture: string; name: string; value?: string }) {
  return (
    <span data-slot="stamp" style={{ mask: teeth, ...style }} className={cn("block w-32 bg-[#fdfaf2] p-2 text-[#2b2b2b]", className)} {...props}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={picture} alt="" draggable={false} className="aspect-5/6 w-full object-cover" />
      <span className="mt-1 flex justify-between text-tag">
        <span className="truncate">{name}</span>
        <span>{value}</span>
      </span>
    </span>
  )
}

export { CoastWalk, Stamp }
export type { CoastStop }
