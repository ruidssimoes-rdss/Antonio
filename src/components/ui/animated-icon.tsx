"use client"

import * as React from "react"
import { cn } from "cn"

import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Animated Icon: an António icon whose own parts move once. The same paths,
// 1.4px stroke, two layers and 16 grid as the static icon in icons.tsx, so the first and
// the last frame are the static icon exactly; parts of the same SVG move
// (a rotation, a lift, a ripple, a stroke drawing), with no new artwork and
// no animation library (Web Animations). One gesture per icon, played once
// when its control (the closest link or button) is hovered by a mouse or pen
// or takes keyboard focus, 300 to 400 on António's curves. It never loops,
// and a gesture still playing is not restarted. Reduced motion: no motion.
//
// AnimatedCopyCapture is Copy Button's result swap (Batch 14): copy to
// capture. When `done` turns on, the back square fades out while the front
// square moves to the centre and four corner brackets draw in around it,
// like a capture frame, 350 on the drum curve; every frame shows a drawing,
// the first is the copy icon (CopyIcon) and the last the copied one
// (the copied frame). Going back is a 100 crossfade to the copy icon.
// Reduced motion: a plain swap. AnimatedCopyCheck, the earlier copy to
// check swap, stays for anyone using it.

type AnimatedIconName = "library" | "layers" | "motion" | "motion-path" | "layout-bento"

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const

// Parts that move: they turn and scale about their own box.
const part = "[transform-box:fill-box]"

// The drawings, path for path as in icons.tsx (LibraryIcon, LayersIcon,
// MotionRingIcon, LayoutBentoIcon; Motion Path has no static icon); data-part
// names what moves.
const drawings: Record<AnimatedIconName, React.ReactNode> = {
  library: (
    <>
      <line x1="3" y1="3" x2="3" y2="13" />
      <line x1="5.75" y1="3" x2="5.75" y2="13" />
      <path
        data-part="book"
        className={cn(part, "origin-bottom-left", "if")}
        d="M8.635 4.082q-.135-.482.349-.609l.932-.246q.484-.127.619.355l2.33 8.336q.135.482-.349.609l-.932.246q-.484.127-.619-.355Z"
      />
    </>
  ),
  layers: (
    <>
      <path data-part="top" className="if" d="m8 2.25 5.75 3.25L8 8.75 2.25 5.5Z" />
      <path className="i2" d="M2.25 8.25 8 11.5l5.75-3.25" />
      <path className="i2" d="M2.25 11 8 14.25 13.75 11" />
    </>
  ),
  // The dashes turn about the icon's centre (8, 8), in the view box.
  motion: (
    <>
      <g data-part="dashes" className="[transform-box:view-box] [transform-origin:8px_8px]">
        <path className="i2" d="M8.835 2.058a6 6 0 0 1 2.776 1.15" />
        <path className="i2" d="M12.792 4.389a6 6 0 0 1 1.15 2.776" />
        <path className="i2" d="M13.942 8.835a6 6 0 0 1-1.15 2.776" />
        <path className="i2" d="M11.611 12.792a6 6 0 0 1-2.776 1.15" />
        <path className="i2" d="M7.165 13.942a6 6 0 0 1-2.776-1.15" />
        <path className="i2" d="M3.208 11.611a6 6 0 0 1-1.15-2.776" />
        <path className="i2" d="M2.058 7.165a6 6 0 0 1 1.15-2.776" />
        <path className="i2" d="M4.389 3.208a6 6 0 0 1 2.776-1.15" />
      </g>
      <circle cx="8" cy="8" r="3.25" />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  "motion-path": (
    <>
      <rect x="2.25" y="10.75" width="3" height="3" rx="1" />
      {[
        [7.193, 11.701],
        [7.88, 9.913],
        [8, 8],
        [8.12, 6.087],
        [8.807, 4.299],
      ].map(([cx, cy]) => (
        <circle key={cy} data-part="dot" className={cn(part, "origin-center")} cx={cx} cy={cy} r="0.75" fill="currentColor" stroke="none" opacity="0.4" />
      ))}
      <circle data-part="end" className={cn(part, "origin-center", "if")} cx="12.25" cy="3.75" r="1.75" />
    </>
  ),
  "layout-bento": (
    <>
      <rect data-part="tile" className={cn(part, "origin-center", "if")} x="2" y="2" width="5" height="7" rx="1.5" />
      <rect data-part="tile" className={cn(part, "origin-center", "i2")} x="9" y="2" width="5" height="4" rx="1.5" />
      <rect data-part="tile" className={cn(part, "origin-center", "i2")} x="9" y="8" width="5" height="6" rx="1.5" />
      <rect data-part="tile" className={cn(part, "origin-center", "i2")} x="2" y="11" width="5" height="3" rx="1.25" />
    </>
  ),
}

function curves() {
  const root = getComputedStyle(document.documentElement)
  return {
    drum: root.getPropertyValue("--ease-drum").trim() || "ease-out",
    even: root.getPropertyValue("--ease-even").trim() || "ease-in-out",
  }
}

// Each icon's one gesture: out on the drum curve, back on the even curve,
// ending where it began. Returns the animations it started.
const gestures: Record<AnimatedIconName, (svg: SVGSVGElement) => Animation[]> = {
  // The leaning book stands up against the others and leans back. 400.
  library(svg) {
    const { drum, even } = curves()
    return [...svg.querySelectorAll('[data-part="book"]')].map((book) =>
      book.animate(
        [{ rotate: "0deg", easing: drum }, { rotate: "-16deg", offset: 0.45, easing: even }, { rotate: "0deg" }],
        { duration: motionMs("--duration-theme", 400) }
      )
    )
  },
  // The top layer lifts off the stack and settles back. 300.
  layers(svg) {
    const { drum, even } = curves()
    return [...svg.querySelectorAll('[data-part="top"]')].map((top) =>
      top.animate(
        [{ translate: "0 0", easing: drum }, { translate: "0 -1.5px", offset: 0.5, easing: even }, { translate: "0 0" }],
        { duration: motionMs("--duration-move", 300) }
      )
    )
  },
  // The outer dashes turn once by one dash step (45 degrees), so the last
  // frame is the static icon; the inner ring and dot stay still. 400, even.
  motion(svg) {
    const { even } = curves()
    return [...svg.querySelectorAll('[data-part="dashes"]')].map((dashes) =>
      dashes.animate([{ rotate: "0deg" }, { rotate: "45deg" }], {
        duration: motionMs("--duration-theme", 400),
        easing: even,
      })
    )
  },
  // A ripple runs along the path, dot by dot to the end. 400 in all.
  "motion-path"(svg) {
    const { drum, even } = curves()
    const parts = [...svg.querySelectorAll('[data-part="dot"], [data-part="end"]')]
    const each = motionMs("--duration-quick", 150)
    const step = (motionMs("--duration-theme", 400) - each) / Math.max(1, parts.length - 1)
    return parts.map((dot, index) =>
      dot.animate(
        [{ scale: "1", easing: drum }, { scale: dot.getAttribute("data-part") === "end" ? "1.2" : "1.6", offset: 0.5, easing: even }, { scale: "1" }],
        { duration: each, delay: index * step }
      )
    )
  },
  // The tiles press in, one after the other. 400 in all.
  "layout-bento"(svg) {
    const { drum, even } = curves()
    const tiles = [...svg.querySelectorAll('[data-part="tile"]')]
    const each = motionMs("--duration-quick", 150) + motionMs("--duration-overlay", 100)
    const step = (motionMs("--duration-theme", 400) - each) / Math.max(1, tiles.length - 1)
    return tiles.map((tile, index) =>
      tile.animate([{ scale: "1", easing: drum }, { scale: "0.82", offset: 0.5, easing: even }, { scale: "1" }], {
        duration: each,
        delay: index * step,
      })
    )
  },
}

// Plays `play` once when the closest link or button (or the parent) is
// hovered by a mouse or pen, or takes keyboard focus, unless it is playing.
function usePlayOnWake(play: (svg: SVGSVGElement) => Animation[]) {
  const ref = React.useRef<SVGSVGElement>(null)
  const latest = React.useRef(play)
  React.useEffect(() => {
    latest.current = play
  })
  React.useEffect(() => {
    const svg = ref.current
    const control = svg?.closest<HTMLElement>("a, button") ?? svg?.parentElement
    if (!svg || !control) return
    let running: Animation[] = []
    const start = () => {
      if (prefersReducedMotion(svg)) return
      if (running.some((animation) => animation.playState === "running")) return
      running = latest.current(svg)
    }
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") start()
    }
    const focus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) start()
    }
    control.addEventListener("pointerenter", enter)
    control.addEventListener("focusin", focus)
    return () => {
      control.removeEventListener("pointerenter", enter)
      control.removeEventListener("focusin", focus)
      running.forEach((animation) => animation.cancel())
    }
  }, [])
  return ref
}

function AnimatedIcon({
  name,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { name: AnimatedIconName }) {
  const ref = usePlayOnWake(gestures[name])
  return (
    <svg ref={ref} data-slot="animated-icon" data-icon-name={name} {...svgProps} className={cn("icon", className)} {...props}>
      {drawings[name]}
    </svg>
  )
}

// Copy (CopyIcon) and the tick (CheckIcon), path for path. When `done` turns
// on, the tick draws from its first point to its last.
function AnimatedCopyCheck({
  done,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { done: boolean }) {
  const tick = React.useRef<SVGPathElement>(null)
  React.useLayoutEffect(() => {
    const path = tick.current
    if (!done || !path || prefersReducedMotion(path)) return
    const { drum } = curves()
    // The dash lives only in the animation, so the settled tick is the static one.
    const animation = path.animate([{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }], {
      duration: motionMs("--duration-move", 300),
      easing: drum,
    })
    return () => animation.cancel()
  }, [done])
  return (
    <svg data-slot="animated-icon" data-icon-name={done ? "check" : "copy"} {...svgProps} className={cn("icon", className)} {...props}>
      {done ? (
        <path ref={tick} pathLength={1} d="M3.25 8.5 6.5 11.5 12.75 4.75" />
      ) : (
        <>
          <rect className="if" x="5.5" y="5.5" width="8" height="8" rx="2" />
          <path className="i2" d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" />
        </>
      )}
    </svg>
  )
}

// Copy (CopyIcon) and copied, path for path. The front
// square is drawn at its copied place and size; while it moves, its own
// geometry runs from where CopyIcon has it (8 across at 5.5), so every
// frame draws a crisp 1.4px edge and the settled frame is the copied icon
// with nothing applied.
const capturedSquare = { x: 4.5, size: 7, rx: 1.647 }
const square = (x: number, size: number, rx: number) => ({ x: `${x}px`, y: `${x}px`, width: `${size}px`, height: `${size}px`, rx: `${rx}px` })
const corners = [
  "M2 5.25V4a2 2 0 0 1 2-2h1.25",
  "M10.75 2H12a2 2 0 0 1 2 2v1.25",
  "M14 10.75V12a2 2 0 0 1-2 2h-1.25",
  "M5.25 14H4a2 2 0 0 1-2-2v-1.25",
]

type CapturePhase = "rest" | "capturing" | "captured" | "releasing"

function AnimatedCopyCapture({
  done,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { done: boolean }) {
  const svg = React.useRef<SVGSVGElement>(null)
  const [phase, setPhase] = React.useState<CapturePhase>(done ? "captured" : "rest")
  const settled = done ? "captured" : "rest"

  // A change of `done` picks the moving phase before the browser paints, so
  // no frame is drawn without an icon. Reduced motion goes straight there.
  React.useLayoutEffect(() => {
    setPhase((current) => {
      if (current === settled) return current
      if (prefersReducedMotion(svg.current)) return settled
      return done ? "capturing" : "releasing"
    })
  }, [done, settled])

  React.useLayoutEffect(() => {
    const root = svg.current
    if (!root || (phase !== "capturing" && phase !== "releasing")) return
    const { drum, even } = curves()
    const part = (name: string) => [...root.querySelectorAll<SVGElement>(`[data-part="${name}"]`)]
    let animations: Animation[]
    if (phase === "capturing") {
      const duration = motionMs("--duration-move", 300) + motionMs("--duration-overlay", 100) / 2
      animations = [
        ...part("back").map((back) => back.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.6, easing: even, fill: "forwards" })),
        ...part("front").map((front) =>
          front.animate([square(5.5, 8, 2), square(capturedSquare.x, capturedSquare.size, capturedSquare.rx)], { duration, easing: drum })
        ),
        // The dash lives only in the animation, so the settled corners are the static ones.
        ...part("corner").map((corner) =>
          corner.animate(
            [
              { strokeDasharray: "1", strokeDashoffset: 1, offset: 0 },
              { strokeDasharray: "1", strokeDashoffset: 1, offset: 0.25 },
              { strokeDasharray: "1", strokeDashoffset: 0 },
            ],
            { duration, easing: drum }
          )
        ),
      ]
    } else {
      const duration = motionMs("--duration-overlay", 100)
      animations = [
        ...part("rest").map((rest) => rest.animate([{ opacity: 0 }, { opacity: 1 }], { duration, easing: even })),
        ...part("capture").map((capture) => capture.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: even, fill: "forwards" })),
      ]
    }
    let live = true
    Promise.all(animations.map((animation) => animation.finished)).then(
      () => {
        if (live) setPhase(phase === "capturing" ? "captured" : "rest")
      },
      () => {}
    )
    return () => {
      live = false
      animations.forEach((animation) => animation.cancel())
    }
  }, [phase])

  const showRest = phase === "rest" || phase === "releasing"
  const showBack = showRest || phase === "capturing"
  const showCapture = phase !== "rest"
  return (
    <svg
      ref={svg}
      data-slot="animated-icon"
      data-icon-name={done ? "copy-captured" : "copy"}
      {...svgProps}
      className={cn("icon", className)}
      {...props}
    >
      {showBack && (
        <g data-part="rest">
          {showRest && <rect className="if" x="5.5" y="5.5" width="8" height="8" rx="2" />}
          <path
            data-part="back"
            className="i2"
            d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1"
          />
        </g>
      )}
      {showCapture && (
        <g data-part="capture">
          <rect
            data-part="front"
            x={capturedSquare.x}
            y={capturedSquare.x}
            width={capturedSquare.size}
            height={capturedSquare.size}
            rx={capturedSquare.rx}
          />
          {corners.map((d) => (
            <path key={d} data-part="corner" pathLength={1} d={d} />
          ))}
        </g>
      )}
    </svg>
  )
}

export { AnimatedIcon, AnimatedCopyCapture, AnimatedCopyCheck }
export type { AnimatedIconName }
