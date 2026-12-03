"use client"

import { useEffect, useId, useRef } from "react"

import { cn } from "cn"
import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// António's mark: five pills from ink to paper, each one cut by the pill in
// front of it, so the gaps are real and the mark sits on any surface. A brand
// drawing, not an icon, so it lives here and not in icons.tsx. Source:
// brand/source/mark.svg; the geometry below is the same drawing. Colours are
// the theme's --logo-1 to --logo-5 (chart steps), so the mark follows Day and
// Night. On a theme change the pills recolour one after another, ink first:
// 300 on the even curve, 40 apart. The theme provider holds every CSS
// transition while the theme changes, so the wave is played as an animation
// from the colours the pills had before; reduced motion swaps at once. One drawing at every size,
// the favicon included. The site sidebar's head and the landing's corner use it; the asterisk
// stays Maré's app mark and Brand Mark stays the kit piece for any app's logo.

const GAP = 1.2
// x of each pill, front first; every pill is 8 by 20 at y 2 on a 24 box
const PILLS = [0, 4, 8, 12, 16]

function AntonioMark({
  size = 20,
  title,
  className,
}: {
  size?: number
  title?: string
  className?: string
}) {
  const id = `am${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const pills = () => [...svg.querySelectorAll<SVGRectElement>("rect[data-pill]")]
    const read = () => pills().map((pill) => getComputedStyle(pill).fill)
    let before = read()
    const observer = new MutationObserver(() => {
      const after = read()
      if (after.every((fill, i) => fill === before[i])) return
      if (!prefersReducedMotion(svg)) {
        const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-even").trim() || "ease-in-out"
        const duration = motionMs("--duration-move", 300)
        pills().forEach((pill) => {
          const i = Number(pill.dataset.pill)
          pill.animate({ fill: [before[i], after[i]] }, { duration, delay: i * 40, easing, fill: "backwards" })
        })
      }
      before = after
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      className={cn("shrink-0", className)}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        {PILLS.slice(1).map((x, i) => (
          <mask key={x} id={`${id}-cut${i + 1}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
            <rect x="-2" y="-2" width="28" height="28" fill="white" />
            <rect
              x={PILLS[i] - GAP}
              y={2 - GAP}
              width={8 + 2 * GAP}
              height={20 + 2 * GAP}
              rx={4 + GAP}
              fill="black"
            />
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
            data-pill={i}
            style={{ fill: `var(--logo-${i + 1})` }}
          />
        ))}
    </svg>
  )
}

export { AntonioMark }
