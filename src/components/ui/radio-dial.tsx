"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowLeftIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Spring, clamp, prefersReducedMotion, useDrag, useFrame, useSize, type Picture } from "@/components/ui/use-motion"

// Radio Dial: a radio for the front of a small site. Turning the dial tunes
// between a few places, by finger, by the arrow keys or by the names on the
// screen; pressing its middle goes in, and the screen itself grows to become
// that place. For three to five places, once on a site.
// Reduced motion: the dial steps and the screen changes at once.

const span = 180
const near = 132
const wide = 252
const tall = 388
const angleOf = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (Math.atan2(y - h / 2, x - w / 2) * 180) / Math.PI

function RadioDial({
  places,
  label = "Choose a place",
  goLabel = "Go in",
  backLabel = "Back to the radio",
  onEnter,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  places: Picture[]
  label?: string
  goLabel?: string
  backLabel?: string
  // Told which place was gone into, or null on the way back.
  onEnter?: (index: number | null) => void
}) {
  const turn = span / (places.length - 1)
  const [root, { width, height }] = useSize<HTMLDivElement>()
  const [at, setAt] = React.useState(0)
  const [inside, setInside] = React.useState(false)
  const dial = React.useRef<HTMLSpanElement>(null)
  const strip = React.useRef<HTMLDivElement>(null)
  const ticks = React.useRef<SVGSVGElement>(null)
  const knob = React.useRef<HTMLDivElement>(null)
  const angle = React.useRef(new Spring(0, 210, 21))
  const hold = React.useRef<number | null>(null)
  const enter = (next: boolean) => {
    setInside(next)
    onEnter?.(next ? at : null)
    requestAnimationFrame(() => (next ? root.current?.querySelector<HTMLElement>("[data-back]") : knob.current)?.focus({ preventScroll: true }))
  }
  useFrame(root, (dt) => {
    const it = angle.current
    if (hold.current === null) {
      if (prefersReducedMotion(root.current)) it.jump(it.to)
      it.step(dt)
    }
    const place = it.x / turn
    if (dial.current) dial.current.style.rotate = `${it.x - 90}deg`
    if (strip.current) strip.current.style.transform = `translateX(${-place * near}px)`
    strip.current?.querySelectorAll<HTMLElement>("[data-name]").forEach((name, i) => (name.style.opacity = String(clamp(1 - Math.abs(i - place) * 1.1, 0.18, 1))))
    const lit = Math.round((it.x / span) * 24)
    ;[...(ticks.current?.children ?? [])].forEach((tick, i) => tick.setAttribute("opacity", i <= lit ? "1" : ".22"))
    setAt(clamp(Math.round(place), 0, places.length - 1))
  })
  const drag = useDrag({
    down: (it) => {
      hold.current = angleOf(it)
    },
    move: (it) => {
      if (hold.current === null) return
      const by = ((angleOf(it) - hold.current + 540) % 360) - 180
      hold.current += by
      const next = angle.current.x + by
      // Past either end it gives, but only half as much.
      angle.current.x = next < 0 ? next / 2 : next > span ? span + (next - span) / 2 : next
    },
    up: ({ x, y, w, h }, moved) => {
      hold.current = null
      angle.current.v = 0
      angle.current.to = clamp(Math.round(angle.current.x / turn), 0, places.length - 1) * turn
      if (!moved && Math.hypot(x - w / 2, y - h / 2) < 42) enter(true)
    },
  })
  const [left, top] = [(width - wide) / 2, (height - tall) / 2]
  return (
    <div ref={root} data-slot="radio-dial" onKeyDown={(event) => event.key === "Escape" && inside && enter(false)} className={cn("relative h-120 w-full overflow-hidden", className)} {...props}>
      <div
        inert={inside}
        style={{ left, top, width: wide, height: tall }}
        className={cn(
          "absolute rounded-4xl bg-[#f3f3f3] shadow-[inset_0_0_0_1px_#fff,0_0_0_1px_rgb(0_0_0/9%),0_30px_50px_-28px_rgb(0_0_0/45%)] transition-[opacity,scale] duration-theme ease-drum motion-reduce:transition-none dark:bg-[#2b2b2b] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/9%),0_0_0_1px_rgb(0_0_0/60%),0_30px_50px_-28px_#101010]",
          inside && "scale-97 opacity-0"
        )}
      >
        <div className="absolute inset-x-0 bottom-5 flex justify-center">
          <div
            ref={knob}
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-valuemin={1}
            aria-valuemax={places.length}
            aria-valuenow={at + 1}
            aria-valuetext={places[at].name}
            onKeyDown={(event) => {
              const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
              if (by) {
                event.preventDefault()
                angle.current.to = clamp(at + by, 0, places.length - 1) * turn
              }
              if (event.key === "Enter") {
                event.preventDefault()
                enter(true)
              }
            }}
            {...drag}
            className="relative size-50 cursor-grab touch-none rounded-full outline-none select-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <svg ref={ticks} viewBox="-100 -100 200 200" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="absolute inset-0">
              {Array.from({ length: 25 }, (_, i) => (
                <path key={i} d={`M0 ${i % 8 ? -92 : -95}V-86`} transform={`rotate(${-90 + i * 7.5})`} />
              ))}
            </svg>
            <span className="absolute inset-6 rounded-full bg-[conic-gradient(from_25deg,#fdfdfd,#d2d2d2_12%,#fafafa_25%,#cdcdcd_38%,#fdfdfd_50%,#d2d2d2_62%,#fafafa_75%,#cdcdcd_88%,#fdfdfd)] shadow-[0_0_0_1px_rgb(0_0_0/14%),0_14px_22px_-10px_rgb(0_0_0/42%)] dark:shadow-[0_0_0_1px_#151515,0_14px_22px_-10px_#0d0d0d]" />
            <span ref={dial} className="absolute inset-6">
              <span className="absolute top-2.5 left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-[#1f1f1f]" />
            </span>
            <span className="absolute inset-15 flex items-center justify-center rounded-full bg-linear-to-b from-[#d9d9d9] to-[#fbfbfb] text-sm text-[#202020] shadow-[0_0_0_1px_rgb(0_0_0/12%),inset_0_2px_3px_rgb(0_0_0/10%)]">{goLabel}</span>
          </div>
        </div>
      </div>
      <div
        style={inside ? { left: 0, top: 0, width, height } : { left: left + 14, top: top + 14, width: wide - 28, height: 136 }}
        className={cn("dark absolute overflow-hidden rounded-2xl bg-card text-foreground motion-reduce:transition-none", width > 0 && "transition-[left,top,width,height] duration-theme ease-drum")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={places[at].src} alt="" className={cn("absolute inset-0 size-full object-cover transition-[opacity,scale] duration-theme ease-drum motion-reduce:transition-none", !inside && "scale-110 opacity-0")} />
        <div aria-hidden="true" className={cn("absolute inset-0 transition-opacity duration-quick [mask-image:linear-gradient(90deg,transparent,black_18%,black_82%,transparent)]", inside && "opacity-0")}>
          <div ref={strip} className="absolute top-0 left-1/2 h-full">
            {places.map(({ name }, i) => (
              <span key={name} data-name style={{ left: i * near }} className="absolute top-9 -translate-x-1/2 text-section whitespace-nowrap">
                {name}
              </span>
            ))}
            <svg width="1" height="20" stroke="currentColor" className="absolute bottom-4 overflow-visible">
              {Array.from({ length: places.length * 10 + 21 }, (_, i) => (
                <path key={i} d={`M${((i - 15) * near) / 10 + 0.5} ${(i - 15) % 10 ? 12 : 4}V20`} opacity={(i - 15) % 10 ? 0.35 : 0.9} />
              ))}
            </svg>
          </div>
          <span className="absolute bottom-3.5 left-1/2 h-8 w-0.5 -translate-x-1/2 rounded-full bg-[#ff6a3d]" />
        </div>
        <div inert={!inside} className={cn("absolute inset-x-4 bottom-4 flex items-center gap-3 transition-opacity duration-move", !inside && "opacity-0")}>
          <Button data-back size="icon-xl" variant="surface" className="rounded-full" aria-label={backLabel} onClick={() => enter(false)}>
            <ArrowLeftIcon />
          </Button>
          <span className="rounded-full bg-background px-4 py-2.5 text-body">{places[at].name}</span>
        </div>
      </div>
    </div>
  )
}

export { RadioDial }
