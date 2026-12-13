import * as React from "react"
import { cn } from "cn"

// Scene: a drawn picture in the brand colour, for where a page wants a
// picture and has none yet (a lesson, a chapter, a word, a long read). A
// sun and four soft bands, each a step deeper toward --primary on the
// page's own ground, so it sits calm in Day and in Night and recolours
// with the brand. seed picks the drawing: the same seed draws the same
// scene (sun place, band rhythm). Fills its box and keeps its middle when
// cropped; decorative, so hidden from screen readers. Children sit on top
// (a floating paper card, a badge). A real picture goes in its place, not
// over it.

function hash(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return (h >>> 0) / 4294967295
}

function Scene({ seed = "scene", className, children, ...props }: React.ComponentProps<"div"> & { seed?: string }) {
  const r = hash(seed)
  const r2 = hash(seed + "·")
  const sun = { x: 480 + Math.round(r * 220), y: 110 + Math.round(r2 * 50) }
  const phase = Math.round(r2 * 120)
  return (
    <div
      data-slot="scene"
      className={cn("relative overflow-hidden bg-[color-mix(in_oklab,var(--primary)_14%,var(--background))]", className)}
      {...props}
    >
      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <circle cx={sun.x} cy={sun.y} r="64" style={{ fill: "color-mix(in oklab, var(--primary) 30%, var(--background))" }} />
        {[0, 1, 2, 3].map((i) => {
          const y = 250 + i * 48
          const a = 40 + ((phase + i * 37) % 50)
          return (
            <path
              key={i}
              d={`M0 ${y} C 120 ${y - a}, 220 ${y + a}, 360 ${y} S 620 ${y - a}, 800 ${y + 5} L800 450 L0 450 Z`}
              style={{ fill: `color-mix(in oklab, var(--primary) ${28 + i * 22}%, var(--background))` }}
            />
          )
        })}
      </svg>
      {children}
    </div>
  )
}

export { Scene }
