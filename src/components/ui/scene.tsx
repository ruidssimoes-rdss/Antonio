import * as React from "react"
import { cn } from "cn"

// Scene: a drawn cover in the brand colour, for where a page wants a picture
// and has none of its own yet (a lesson, a chapter, a long read). A swell
// drawn in fine lines, close together at the horizon and wider toward you,
// lifting once where the wave peaks. seed picks the drawing: the same seed
// draws the same water, and another seed moves the horizon, the peak, its
// width and its lean, so a course's covers belong together and still differ. look "solid"
// (the default) is a deep plate of the brand with light lines, by Day
// and by Night, as a book's cover is; "pale" is lines of the brand on a
// breath of it, for a wide picture that should stay quiet. It fills its box;
// under 120 wide only every third line is drawn, so a small cover stays
// clear. Still, drawn once, and decorative, so hidden from screen readers. A
// real picture goes in its place, not over it.

const count = 30
const width = 800
const height = 600

function hash(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  h = Math.imul(h ^ (h >>> 13), 1540483477)
  return ((h ^ (h >>> 15)) >>> 0) / 4294967295
}

// One path a line, closed at the foot, so a nearer line hides the ones behind it.
function swell(seed: string) {
  const [place, spread, lean, phase, sky, crest] = [0, 1, 2, 3, 4, 5].map((at) => hash(`${seed}${at}`))
  const peak = 210 + place * 380
  const horizon = 130 + sky * 150
  const highest = 0.25 + crest * 0.4
  return Array.from({ length: count }, (_, at) => {
    const near = at / (count - 1)
    const rest = horizon + (640 - horizon) * Math.pow(near, 1.25)
    const lift = (120 + crest * 90) * Math.exp(-Math.pow((near - highest) / 0.26, 2))
    const middle = peak + (lean - 0.5) * 560 * (near - 0.4)
    const points: string[] = []
    for (let x = -10; x <= width + 20; x += 15) {
      const rise = lift * Math.exp(-Math.pow((x - middle) / (70 + spread * 130 + 120 * near), 2))
      const roll = (6 + 14 * near) * Math.sin(x / (85 + 60 * near) + phase * 6 + at * 0.32)
      points.push(`${x} ${(rest - rise + roll).toFixed(1)}`)
    }
    return `M${points.join("L")}V${height + 20}H-10Z`
  })
}

const looks = {
  solid:
    "[--scene-ground:color-mix(in_oklab,var(--primary)_84%,black)] [--scene-line:color-mix(in_oklab,var(--primary)_30%,white)] dark:[--scene-ground:color-mix(in_oklab,var(--primary)_56%,black)] dark:[--scene-line:color-mix(in_oklab,var(--primary)_50%,white)]",
  pale: "[--scene-ground:color-mix(in_oklab,var(--primary)_9%,var(--background))] [--scene-line:color-mix(in_oklab,var(--primary)_78%,var(--foreground))]",
}

function Scene({
  seed = "scene",
  look = "solid",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { seed?: string; look?: "solid" | "pale" }) {
  return (
    <div data-slot="scene" data-look={look} className={cn("@container relative overflow-hidden bg-(--scene-ground)", looks[look], className)} {...props}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        {swell(seed).map((d, at) => (
          <path
            key={at}
            d={d}
            vectorEffect="non-scaling-stroke"
            strokeWidth={(0.75 + (at / count) * 0.5).toFixed(2)}
            strokeOpacity={(0.35 + (at / count) * 0.55).toFixed(2)}
            className={cn("fill-(--scene-ground) stroke-(--scene-line)", at % 3 !== 0 && "hidden @min-[120px]:inline")}
          />
        ))}
      </svg>
      {children}
    </div>
  )
}

export { Scene }
