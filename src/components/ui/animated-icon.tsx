"use client"

import * as React from "react"
import { cn } from "cn"

import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Animated Icon: an iconmcp icon whose own parts move once. The same paths,
// 1px stroke and 16 grid as the static icon in icons.tsx, so the first and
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
// (CopyCapturedIcon). Going back is a 100 crossfade to the copy icon.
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
  strokeWidth: 1,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const

// Parts that move: they turn and scale about their own box.
const part = "[transform-box:fill-box]"

// The drawings, path for path as in icons.tsx (LibraryIcon, LayersIcon,
// MotionRingIcon, MotionPathIcon, LayoutBentoIcon); data-part names what moves.
const drawings: Record<AnimatedIconName, React.ReactNode> = {
  library: (
    <>
      <line x1="2.75" y1="2.25" x2="2.75" y2="13.75" />
      <line x1="5.75" y1="2.25" x2="5.75" y2="13.75" />
      <path
        data-part="book"
        className={cn(part, "origin-bottom-left")}
        d="M8.769 3.276 L10.233 2.849 C10.657 2.725 11.1 2.968 11.225 3.392 L13.775 12.106 C13.899 12.531 13.656 12.975 13.231 13.099 L11.767 13.526 C11.343 13.65 10.9 13.407 10.775 12.983 L8.225 4.269 C8.101 3.844 8.344 3.4 8.769 3.276 Z"
      />
    </>
  ),
  layers: (
    <>
      <path
        data-part="top"
        d="M8.381 2.206 L12.701 4.547 C13.26 4.849 13.26 5.651 12.701 5.953 L8.381 8.294 C8.143 8.422 7.857 8.422 7.619 8.294 L3.299 5.953 C2.74 5.651 2.74 4.849 3.299 4.547 L7.619 2.206 C7.857 2.078 8.143 2.078 8.381 2.206 Z"
      />
      <path d="M2 8 L8 11.25 L14 8" />
      <path d="M2 10.75 L8 14 L14 10.75" />
    </>
  ),
  // The dashes turn about the icon's centre (8, 8), in the view box.
  motion: (
    <>
      <g data-part="dashes" className="[transform-box:view-box] [transform-origin:8px_8px]">
        <path d="M6.878 2.36 A5.75 5.75 0 0 1 9.122 2.36" />
        <path d="M11.195 3.219 A5.75 5.75 0 0 1 12.781 4.805" />
        <path d="M13.64 6.878 A5.75 5.75 0 0 1 13.64 9.122" />
        <path d="M12.781 11.195 A5.75 5.75 0 0 1 11.195 12.781" />
        <path d="M9.122 13.64 A5.75 5.75 0 0 1 6.878 13.64" />
        <path d="M4.805 12.781 A5.75 5.75 0 0 1 3.219 11.195" />
        <path d="M2.36 9.122 A5.75 5.75 0 0 1 2.36 6.878" />
        <path d="M3.219 4.805 A5.75 5.75 0 0 1 4.805 3.219" />
      </g>
      <circle cx="8" cy="8" r="3" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  "motion-path": (
    <>
      <path d="M4.104 10.604 L5.396 11.896 C5.592 12.092 5.592 12.408 5.396 12.604 L4.104 13.896 C3.908 14.092 3.592 14.092 3.396 13.896 L2.104 12.604 C1.908 12.408 1.908 12.092 2.104 11.896 L3.396 10.604 C3.592 10.408 3.908 10.408 4.104 10.604 Z" />
      {[
        [7.193, 11.701],
        [7.88, 9.913],
        [8, 8],
        [8.12, 6.087],
        [8.807, 4.299],
      ].map(([cx, cy]) => (
        <circle key={cy} data-part="dot" className={cn(part, "origin-center")} cx={cx} cy={cy} r="0.825" fill="currentColor" stroke="none" />
      ))}
      <circle data-part="end" className={cn(part, "origin-center")} cx="12.25" cy="3.75" r="1.75" />
    </>
  ),
  "layout-bento": (
    <>
      <rect data-part="tile" className={cn(part, "origin-center")} x="2.25" y="2.25" width="4.75" height="5.75" rx="1" />
      <rect data-part="tile" className={cn(part, "origin-center")} x="9.75" y="2.25" width="4" height="3.25" rx="1" />
      <rect data-part="tile" className={cn(part, "origin-center")} x="9.75" y="8.25" width="4" height="5.5" rx="1" />
      <rect data-part="tile" className={cn(part, "origin-center")} x="2.25" y="10.75" width="4.75" height="3" rx="1" />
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
        <path ref={tick} pathLength={1} d="M2.75 8.5 L6.25 12 L13.25 4.5" />
      ) : (
        <>
          <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2" />
          <path d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5" />
        </>
      )}
    </svg>
  )
}

// Copy (CopyIcon) and copied (CopyCapturedIcon), path for path. The front
// square is drawn at its copied place and size; while it moves, its own
// geometry runs from where CopyIcon has it (8.5 across at 5.25), so every
// frame draws a crisp 1px edge and the settled frame is the copied icon
// with nothing applied.
const capturedSquare = { x: 4.5, size: 7, rx: 1.647 }
const square = (x: number, size: number, rx: number) => ({ x: `${x}px`, y: `${x}px`, width: `${size}px`, height: `${size}px`, rx: `${rx}px` })
const corners = [
  "M2.25 5.5 L2.25 3.875 C2.25 2.978 2.978 2.25 3.875 2.25 L5.5 2.25",
  "M10.5 2.25 L12.125 2.25 C13.022 2.25 13.75 2.978 13.75 3.875 L13.75 5.5",
  "M13.75 10.5 L13.75 12.125 C13.75 13.022 13.022 13.75 12.125 13.75 L10.5 13.75",
  "M5.5 13.75 L3.875 13.75 C2.978 13.75 2.25 13.022 2.25 12.125 L2.25 10.5",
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
          front.animate([square(5.25, 8.5, 2), square(capturedSquare.x, capturedSquare.size, capturedSquare.rx)], { duration, easing: drum })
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
          {showRest && <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2" />}
          <path
            data-part="back"
            d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5"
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
