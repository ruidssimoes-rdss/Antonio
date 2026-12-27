"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp } from "@/components/ui/use-motion"

// Sticker Foot: the foot of a site as a box lid: the name large across it and
// a few stickers that can be peeled off and put somewhere else. Five drawings
// come with it: wave, sun, fish, tile and bread. Put the links above it.
// A sticker is a button: the arrow keys move it, and it stays where it is
// left until the page is loaded again.

type StickerArt = "wave" | "sun" | "fish" | "tile" | "bread"
type Sticker = { art: StickerArt; label: string; x: number; y: number; turn: number }

const art: Record<StickerArt, React.ReactNode> = {
  wave: (
    <>
      <rect x="6" y="14" width="88" height="60" rx="30" fill="#2f6db3" />
      <path d="M16 54C28 34 40 34 50 52C44 40 58 26 74 34C64 34 60 44 66 50C74 58 84 52 86 48C84 66 60 68 50 66C36 64 26 66 16 54Z" fill="#fdfaf2" />
    </>
  ),
  sun: (
    <>
      <path d="M50 8L58 22L73 14L74 31L91 33L83 48L96 59L80 66L84 83L67 80L60 95L48 84L34 94L30 78L13 78L20 63L6 53L20 43L13 28L30 28L34 12Z" fill="#f2a23c" />
      <circle cx="50" cy="52" r="20" fill="#fdf0d2" />
    </>
  ),
  fish: (
    <>
      <path d="M8 50C20 26 52 24 70 44L90 30C86 44 86 58 90 72L70 58C52 78 20 74 8 50Z" fill="#c9d3da" />
      <path d="M30 42V60M42 38V64M54 40V62" stroke="#5e6f7d" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  tile: (
    <>
      <rect x="12" y="12" width="76" height="76" rx="6" fill="#fdfaf2" />
      <path d="M50 18C60 34 66 40 82 50C66 60 60 66 50 82C40 66 34 60 18 50C34 40 40 34 50 18Z" fill="#23479a" />
      <circle cx="50" cy="50" r="9" fill="#fdfaf2" />
    </>
  ),
  bread: (
    <>
      <path d="M14 58C10 36 34 22 54 26C80 28 94 46 86 62C80 76 58 78 42 76C28 76 16 70 14 58Z" fill="#c98a4b" />
      <path d="M32 40C36 46 36 54 32 60M50 36C55 44 55 54 50 62M68 40C73 47 73 54 68 60" stroke="#f3dcb4" strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
}

function StickerFoot({
  name,
  stickers,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  // x and y are per cent of the box, turn is in degrees.
  stickers: Sticker[]
}) {
  const [places, setPlaces] = React.useState(stickers)
  const [order, setOrder] = React.useState(() => stickers.map((_, i) => i))
  const [held, setHeld] = React.useState<number | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const lift = (i: number) => setOrder((now) => [...now.filter((each) => each !== i), i])
  const move = (i: number, to: (place: Sticker) => Partial<Sticker>) =>
    setPlaces((now) =>
      now.map((place, n) => {
        if (n !== i) return place
        const next = { ...place, ...to(place) }
        return { ...next, x: clamp(next.x, 5, 95), y: clamp(next.y, 8, 92), turn: clamp(next.turn, -26, 26) }
      })
    )
  const white = "drop-shadow(2px 0 0 white) drop-shadow(-2px 0 0 white) drop-shadow(0 2px 0 white) drop-shadow(0 -2px 0 white)"
  return (
    <div ref={root} data-slot="sticker-foot" className={cn("@container relative h-96 w-full overflow-hidden bg-ticket select-none text-on-ticket", className)} {...props}>
      <p style={{ fontSize: `min(${Math.round(160 / Math.max(3, name.length))}cqw, 18rem)`, lineHeight: 0.78, letterSpacing: "-0.06em" }} className="absolute inset-x-0 bottom-0 text-center">
        {name}
      </p>
      {places.map(({ art: drawing, label, x, y, turn }, i) => (
        <button
          key={drawing}
          type="button"
          aria-label={label}
          style={{ left: `${x}%`, top: `${y}%`, zIndex: order.indexOf(i) + 1 }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            setHeld(i)
            lift(i)
          }}
          onPointerMove={(event) => {
            const box = root.current?.getBoundingClientRect()
            if (held !== i || !box) return
            const by = event.movementX * 0.4
            move(i, (place) => ({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100, turn: place.turn + by }))
          }}
          onPointerUp={() => setHeld(null)}
          onPointerCancel={() => setHeld(null)}
          onKeyDown={(event) => {
            const by = { ArrowRight: [3, 0], ArrowLeft: [-3, 0], ArrowDown: [0, 4], ArrowUp: [0, -4] }[event.key]
            if (!by) return
            event.preventDefault()
            lift(i)
            move(i, (place) => ({ x: place.x + by[0], y: place.y + by[1] }))
          }}
          className="absolute size-24 -translate-1/2 cursor-grab touch-none rounded-full outline-none active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-current"
        >
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            style={{ transform: `rotate(${turn}deg) scale(${held === i ? 1.14 : 1})`, filter: `${white} drop-shadow(0 ${held === i ? "12px 10px" : "1px 1px"} rgb(0 0 0 / 28%))` }}
            className="size-full transition-[transform,filter] duration-quick ease-drum motion-reduce:transition-none"
          >
            {art[drawing]}
          </svg>
        </button>
      ))}
    </div>
  )
}

export { StickerFoot }
export type { Sticker, StickerArt }
