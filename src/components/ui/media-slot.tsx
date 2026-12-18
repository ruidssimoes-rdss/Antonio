"use client"

import * as React from "react"
import { cn } from "cn"

import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Media Slot: the place for a site's picture, film or cutout, in a fixed
// shape so the page holds its layout before anything is chosen. Empty, it is
// a still halftone (the Halftone Field's ink and paper, a 4px grid of dots
// gathered in soft clouds, placed by alt so each slot differs), radius 12,
// no line: a placeholder that looks designed, not a wireframe. Drawn in
// CSS, so a page of empty slots costs nothing.
// kind "image" fills the shape (cover); "video" plays muted and looping, and
// with reduced motion it rests on its poster; "cutout" is a transparent
// picture (a product on no ground) set inside the shape with no fill or
// line. ratio is the shape: square, 4:5 (a product), 4:3 (a photo), 16:9 (a
// hero or a film). Pictures load lazily, when they come near the window;
// give the first one on the page (a hero) loading "eager". srcDark is the
// picture's Night version: given, the two change places with the theme.
// caption puts words inside the slot, over its foot: a name in the text
// colour and a quiet detail under it, 16 from the edges (a tile on a
// site's gallery). Over a picture the words turn white on a soft shade
// rising from the foot, so they read on any photo; over the empty slot
// they keep the page's colours.
// bleed takes the slot out of its column: it runs the whole width of the
// window from the top of the page, behind the header, 720 tall (480 on a
// phone), with no line or corners, and fades slowly into the page from a
// third of the way down so the words under it sit on the page's own colour. One per page,
// for a hero. ratio does not apply. fade={false} keeps the picture whole,
// with a clean foot, for words that sit on it.

const ratios = {
  square: "aspect-square",
  "4:5": "aspect-[4/5]",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
} as const

type MediaSlotProps = Omit<React.ComponentProps<"div">, "children"> & {
  ratio?: keyof typeof ratios
  kind?: "image" | "video" | "cutout"
  // The file. Leave it out for the empty placeholder.
  src?: string
  // The same picture for Night. Given, the picture changes with the theme.
  srcDark?: string
  // What it shows, for people who cannot see it. For an empty slot, what
  // belongs there.
  alt?: string
  // A still for a video, shown before it plays and with reduced motion.
  poster?: string
  // "lazy" (the default) waits until the slot nears the window; "eager"
  // loads at once, for the picture at the top of the page.
  loading?: "lazy" | "eager"
  // Words inside the slot, over its foot.
  caption?: { title: React.ReactNode; detail?: React.ReactNode }
  // The whole width of the window, from the top, fading into the page.
  bleed?: boolean
  // With bleed: false keeps the picture whole to its foot, 800 tall (560 on
  // a phone), for words set on the picture itself.
  fade?: boolean
}

// The empty slot's halftone: a grid of dots in the field's ink, masked by
// three soft clouds whose places come from a word, so the same slot always
// draws the same.
function halftone(word: string): React.CSSProperties {
  let h = 2166136261
  for (const c of word) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  const at = (shift: number) => 10 + ((h >>> shift) % 81)
  const clouds = [0, 7, 14]
    .map((shift, i) => `radial-gradient(${["70% 55%", "55% 70%", "60% 50%"][i]} at ${at(shift)}% ${at(shift + 3)}%, var(--foreground) 15%, transparent 65%)`)
    .join(", ")
  return {
    backgroundImage: "radial-gradient(circle, color-mix(in oklab, var(--field-ink) 82%, var(--foreground)) 1.15px, transparent 1.45px)",
    backgroundSize: "4px 4px",
    maskImage: clouds,
    WebkitMaskImage: clouds,
  }
}

function MediaSlot({ ratio = "4:3", kind = "image", src, srcDark, alt = "", poster, loading = "lazy", caption, bleed = false, fade = true, className, ...props }: MediaSlotProps) {
  const reduced = useReducedMotion()
  const empty = !src
  const cutout = kind === "cutout" && !empty
  return (
    <div
      data-slot="media-slot"
      data-kind={empty ? "empty" : kind}
      data-bleed={bleed || undefined}
      role={empty && alt ? "img" : undefined}
      aria-label={empty && alt ? alt : undefined}
      className={cn(
        "overflow-hidden",
        bleed ? ["absolute inset-x-0 top-0 -z-10", fade ? "h-120 mask-b-from-30% md:h-180" : "h-180 md:h-200"] : ["relative w-full rounded-xl", ratios[ratio]],
        !cutout && (bleed ? "bg-muted" : "bg-sunken"),
        className
      )}
      {...props}
    >
      {empty && !bleed ? <span aria-hidden="true" data-slot="media-slot-halftone" className="absolute inset-0" style={halftone(alt || ratio)} /> : null}
      {!empty && kind === "video" ? (
        <video
          src={src}
          poster={poster}
          preload={loading === "lazy" ? "metadata" : "auto"}
          aria-label={alt || undefined}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          className="absolute inset-0 size-full object-cover"
        />
      ) : !empty ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading={loading} decoding="async" className={cn("absolute inset-0 size-full", cutout ? "object-contain" : "object-cover", srcDark && "dark:hidden")} />
          {srcDark ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={srcDark} alt={alt} loading={loading} decoding="async" className={cn("absolute inset-0 hidden size-full dark:block", cutout ? "object-contain" : "object-cover")} />
          ) : null}
        </>
      ) : null}
      {caption ? (
        <div
          data-slot="media-slot-caption"
          className={cn(
            "absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4",
            empty ? "text-foreground" : "bg-linear-to-t from-scrim to-transparent pt-12 text-on-scrim"
          )}
        >
          <span className="text-sm font-medium">{caption.title}</span>
          {caption.detail ? <span className={cn("text-xs", empty ? "text-muted-foreground" : "text-on-scrim/80")}>{caption.detail}</span> : null}
        </div>
      ) : null}
    </div>
  )
}

export { MediaSlot }
