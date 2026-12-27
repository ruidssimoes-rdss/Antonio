"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, UploadIcon } from "@/components/icons"
import { isReady, loadPicture, type Picture } from "@/components/ui/use-motion"

// Share Drip: a picture whose foot melts into the ways to share it. The drops
// take their colour from the picture's own foot, run together like thick
// paint, and draw back in once one is chosen.
// Escape draws them back. Reduced motion: the drops are simply there.

type ShareWay = { id: string; label: string; icon: React.ReactNode }

const apart = 60

function ShareDrip({
  picture,
  ways,
  onShare,
  shareLabel = "Share",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  picture: Picture
  // Three or four.
  ways: ShareWay[]
  onShare: (id: string) => void
  shareLabel?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [done, setDone] = React.useState<string | null>(null)
  const [paint, setPaint] = React.useState<{ colour: string; dark: boolean } | null>(null)
  const timer = React.useRef<number | undefined>(undefined)
  const id = React.useId()
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  React.useEffect(() => {
    const image = loadPicture(picture.src)
    const read = () => setPaint(footColour(image))
    if (isReady(image)) read()
    else image.addEventListener("load", read, { once: true })
    return () => image.removeEventListener("load", read)
  }, [picture.src])
  const offset = (i: number) => (i - (ways.length - 1) / 2) * apart
  const colour = { background: paint?.colour }
  return (
    <div data-slot="share-drip" onKeyDown={(event) => event.key === "Escape" && setOpen(false)} className={cn("relative h-88 w-60", className)} {...props}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={id} colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10" />
        </filter>
      </svg>
      <div aria-hidden="true" style={{ filter: `url(#${id})` }} className="absolute inset-0">
        <span style={colour} className="absolute inset-x-1 top-40 h-24 rounded-2xl bg-secondary" />
        {ways.map((way, i) => (
          <span
            key={way.id}
            style={{ ...colour, left: `calc(50% + ${offset(i)}px)`, transitionDelay: `${(open ? i : ways.length - 1 - i) * 65}ms` }}
            className={cn("absolute top-51 size-12 -translate-x-1/2 rounded-full bg-secondary transition-[translate] duration-theme ease-spring motion-reduce:transition-none", open && "translate-y-22")}
          />
        ))}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${shareLabel}: ${picture.name}`}
        onClick={() => {
          window.clearTimeout(timer.current)
          setOpen(!open)
          setDone(null)
        }}
        className="absolute inset-x-0 top-0 h-64 overflow-hidden rounded-2xl outline-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={picture.src} alt="" draggable={false} className="size-full object-cover" />
        <span className={cn("absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-opacity duration-quick", open && "opacity-0")}>
          <UploadIcon className="size-4" />
        </span>
        <span aria-hidden="true" className="absolute inset-0 rounded-2xl ring-ring ring-inset in-[button:focus-visible]:ring-3" />
      </button>
      <div inert={!open} className={cn("absolute inset-x-0 top-73", paint?.dark ? "text-on-scrim" : "light text-foreground")}>
        {ways.map((way, i) => (
          <button
            key={way.id}
            type="button"
            aria-label={way.label}
            title={way.label}
            onClick={() => {
              onShare(way.id)
              setDone(way.id)
              timer.current = window.setTimeout(() => setOpen(false), 900)
            }}
            style={{ left: `calc(50% + ${offset(i)}px)`, transitionDelay: open ? `${260 + i * 60}ms` : "0ms" }}
            className={cn("absolute top-0 flex size-12 -translate-x-1/2 items-center justify-center rounded-full outline-none transition-opacity duration-quick focus-visible:ring-3 focus-visible:ring-ring [&_svg]:size-5", !open && "opacity-0")}
          >
            {done === way.id ? <CheckIcon className="animate-in zoom-in-50 duration-move ease-spring motion-reduce:animate-none" /> : way.icon}
          </button>
        ))}
      </div>
    </div>
  )
}

// The colour a picture has along its foot, and whether white reads on it.
function footColour(image: HTMLImageElement) {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const c = canvas.getContext("2d")
  if (!c) return null
  const { naturalWidth: w, naturalHeight: h } = image
  c.drawImage(image, 0, h * 0.9, w, h * 0.1, 0, 0, 1, 1)
  try {
    const [r, g, b] = c.getImageData(0, 0, 1, 1).data
    return { colour: `rgb(${r} ${g} ${b})`, dark: r * 0.3 + g * 0.59 + b * 0.11 < 128 }
  } catch {
    // A picture from another site cannot be read: the drops stay grey.
    return null
  }
}

export { ShareDrip }
export type { ShareWay }
