"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ZoomInIcon, ZoomOutIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { clamp, prefersReducedMotion, useDrag, useSize, type Picture } from "@/components/ui/use-motion"

// Picture Zoom: a small grid of pictures where one grows out of its own place
// to fill the space the grid stands in. Press twice to go closer and move
// around in it; pull down and let go, and it falls back into its place. It
// stays where the pictures are; Lightbox covers the whole screen.
// The arrow keys go on, Escape closes. Reduced motion: it opens at once.

const labels = { before: "Before", after: "After", closer: "Closer", whole: "Whole picture", close: "Close", of: "of" }
type Place = { x: number; y: number; w: number; h: number }

function PictureZoom({ pictures, words, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; words?: Partial<typeof labels> }) {
  const say = { ...labels, ...words }
  const [root, { width, height }] = useSize<HTMLDivElement>()
  const [at, setAt] = React.useState<number | null>(null)
  const [from, setFrom] = React.useState<Place>({ x: 0, y: 0, w: 0, h: 0 })
  const [big, setBig] = React.useState(false)
  const [zoom, setZoom] = React.useState(1)
  const [shift, setShift] = React.useState({ x: 0, y: 0 })
  const [held, setHeld] = React.useState(false)
  const last = React.useRef(0)
  const place = (index: number): Place => {
    const base = root.current?.getBoundingClientRect()
    const box = root.current?.querySelectorAll("[data-thumb]")[index]?.getBoundingClientRect()
    return base && box ? { x: box.left - base.left, y: box.top - base.top, w: box.width, h: box.height } : from
  }
  const whole = (next = 1) => {
    setZoom(next)
    setShift({ x: 0, y: 0 })
  }
  const open = (index: number) => {
    setFrom(place(index))
    setAt(index)
    whole()
    // Painted once in its place first, so there is something to grow from.
    requestAnimationFrame(() => requestAnimationFrame(() => setBig(true)))
  }
  const close = () => {
    if (at === null) return
    whole()
    setFrom(place(at))
    setBig(false)
    window.setTimeout(
      () => {
        setAt(null)
        root.current?.querySelectorAll<HTMLElement>("[data-thumb]")[at]?.focus({ preventScroll: true })
      },
      prefersReducedMotion(root.current) ? 0 : 400
    )
  }
  const go = (by: number) => {
    whole()
    setAt((now) => (now === null ? now : (now + by + pictures.length) % pictures.length))
  }
  const drag = useDrag({
    down: () => setHeld(true),
    move: ({ dx, dy }) => setShift((was) => ({ x: zoom > 1 ? was.x + dx : 0, y: was.y + dy })),
    up: ({ ty, vy }, moved, event) => {
      setHeld(false)
      if (!moved) {
        if (event.timeStamp - last.current < 320) whole(zoom > 1 ? 1 : 2.2)
        last.current = event.timeStamp
      } else if (zoom === 1) {
        if (ty > 80 || vy > 600) close()
        else setShift({ x: 0, y: 0 })
      }
    },
  })
  const side = Math.max(0, Math.min(width - 32, height - 110))
  const fall = zoom === 1 ? clamp(shift.y / 260, 0, 1) : 0
  const moving = held ? "transition-none" : "transition-all duration-theme ease-drum motion-reduce:transition-none"
  const shown = at === null ? null : pictures[at]
  return (
    <div
      ref={root}
      data-slot="picture-zoom"
      onKeyDown={(event) => {
        if (at === null) return
        if (event.key === "Escape") close()
        if (event.key === "ArrowRight") go(1)
        if (event.key === "ArrowLeft") go(-1)
      }}
      className={cn("relative flex h-120 w-full items-center justify-center overflow-hidden", className)}
      {...props}
    >
      <div inert={at !== null} className="grid grid-cols-2 gap-2">
        {pictures.map(({ src, name }, i) => (
          <button key={src} type="button" data-thumb aria-label={name} onClick={() => open(i)} className={cn("size-36 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50", at === i && "invisible")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" draggable={false} className="size-full rounded-xl object-cover" />
          </button>
        ))}
      </div>
      <div aria-hidden="true" style={{ opacity: big ? 0.96 - fall * 0.7 : 0 }} className="pointer-events-none absolute inset-0 bg-(--picture-zoom-ground,var(--background)) transition-opacity duration-move" />
      {shown && at !== null && (
        <div role="dialog" aria-label={shown.name}>
          <div
            {...drag}
            style={{
              left: big ? (width - side) / 2 : from.x,
              top: big ? (height - side) / 2 - 20 : from.y,
              width: big ? side : from.w,
              height: big ? side : from.h,
              transform: zoom === 1 ? `translate(${shift.x}px, ${shift.y}px) scale(${1 - fall * 0.3})` : undefined,
            }}
            className={cn("absolute cursor-grab touch-none overflow-hidden rounded-xl active:cursor-grabbing", moving)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shown.src} alt={shown.name} draggable={false} style={{ transform: zoom > 1 ? `translate(${shift.x}px, ${shift.y}px) scale(${zoom})` : undefined }} className={cn("size-full object-cover", moving)} />
          </div>
          <div className={cn("absolute inset-x-0 bottom-3 flex items-center justify-center gap-1 transition-opacity duration-quick", !big && "opacity-0")}>
            <Button size="icon-xl" variant="ghost" aria-label={say.before} onClick={() => go(-1)}>
              <ChevronLeftIcon />
            </Button>
            <span aria-live="polite" className="w-16 text-center text-sm tabular-nums">
              {at + 1} {say.of} {pictures.length}
            </span>
            <Button size="icon-xl" variant="ghost" aria-label={say.after} onClick={() => go(1)}>
              <ChevronRightIcon />
            </Button>
            <Button size="icon-xl" variant="ghost" aria-label={zoom > 1 ? say.whole : say.closer} onClick={() => whole(zoom > 1 ? 1 : 2.2)}>
              {zoom > 1 ? <ZoomOutIcon /> : <ZoomInIcon />}
            </Button>
            <Button autoFocus size="icon-xl" variant="ghost" aria-label={say.close} onClick={close}>
              <CloseIcon />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export { PictureZoom }
