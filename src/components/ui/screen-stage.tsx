"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "@/components/icons"

// Screen Stage: a real screen shown the way a portfolio or a case study
// shows work. The screen is a picture of the app at its true size (1280 by
// 1000 by default), scaled down and cropped by the stage like a window: it
// starts 32 in from the top and start edges and runs off the other two, so
// it reads as a window you are looking into, not a sticker. Give src for Day
// and srcDark for Night, so the work matches the page's theme.
// Leave src out for the empty window, a template's placeholder until the
// real screen is added. Screens load lazily, when they come near the window.
// Two shapes: square (a tile on a home page, 440 wide in its design) and
// wide (a case study's lead picture, 920 by 600). scale is the screen's size
// at the design width (0.5 for square, 0.75 for wide); it grows and shrinks
// with the stage, so a phone shows the same crop. offset moves the screen's
// top start corner, in stage pixels at the design width: [32, 32] by
// default, negative numbers to pan to a detail (a close-up at scale 1.2).
// With href and title the whole stage is one link: on hover and focus a bar
// rises inside its foot with the title and an open button, 150 on the even
// curve; with reduced motion it only fades. Touch screens show the bar at
// rest, since they cannot hover. Keyboard focus is a quiet 1px line 2px
// outside (in globals.css), since the bar already says which one it is.
// Screen Stage Bar is that bar on its own, a resting link to a project (the
// next project at the foot of a case study).
// look "window" drops the stage: the screen itself fills the width, at its
// own proportions, in a hairline frame with 12 corners at the top, cropped
// flat at the foot by a hairline (16:9 of it shows), the way a site shows
// its product right under the hero, often wider than the column. It keeps
// src and srcDark; offset and scale do not apply.
// look "glass" sets the screen in a frame of frosted glass, for a screen
// that sits on a picture (Site Grid Picture): 12 of glass around it (8 on a
// phone), 16 corners outside and 6 inside, the picture blurred through
// it. The glass is the one signal, a faint light rim inside its edge; the
// screen shows whole, at its own proportions. Under 768px it keeps a
// readable size, 170% of the width, and runs off the end, as the window
// does.
// Under 768px the window turns 4:3 and the screen keeps a readable size,
// 170% of the width, so it runs off the end like a window you look into.

const designWidth = { square: 440, wide: 920 } as const
const defaultScale = { square: 0.5, wide: 0.75 } as const

type ScreenStageProps = Omit<React.ComponentProps<"div">, "title"> & {
  src?: string
  srcDark?: string
  // What the screen shows, for people who cannot see it.
  alt: string
  shape?: keyof typeof designWidth
  // The screen's true size in pixels.
  screenWidth?: number
  screenHeight?: number
  scale?: number
  offset?: [number, number]
  href?: string
  title?: string
  look?: "stage" | "window" | "glass"
}

// One picture of the screen. A picture that does not load (not added to the
// app yet, a wrong path) leaves the empty window, never a broken image icon
// and its alt text: checked on mount too, for a picture that failed before
// the page came alive.
function Screen({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = React.useState(false)
  const ref = React.useRef<HTMLImageElement>(null)
  React.useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [src])
  if (failed) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={cn("size-full object-cover object-left-top", className)} />
  )
}

// Stage pixels at the design width, as a share of the stage's width.
function cq(px: number, width: number) {
  return `${(px / width) * 100}cqw`
}

function ScreenStage({
  src,
  srcDark,
  alt,
  shape = "square",
  screenWidth = 1280,
  screenHeight = 1000,
  scale,
  offset = [32, 32],
  href,
  title,
  look = "stage",
  className,
  ...props
}: ScreenStageProps) {
  if (look === "glass") {
    return (
      <div data-slot="screen-stage" data-look={look} className={cn("w-[170%] md:w-full", className)} {...props}>
        <div className="rounded-2xl bg-background/40 p-2 shadow-glass-rim backdrop-blur-2xl backdrop-saturate-150 md:p-3">
          <div className="relative overflow-hidden rounded-md bg-background" style={{ aspectRatio: `${screenWidth} / ${screenHeight}` }}>
            {src && <Screen src={src} alt={alt} className={cn("block", srcDark && "dark:hidden")} />}
            {src && srcDark && <Screen src={srcDark} alt={alt} className="hidden dark:block" />}
          </div>
        </div>
      </div>
    )
  }
  if (look === "window") {
    return (
      <div data-slot="screen-stage" data-look={look} className={cn("w-full", className)} {...props}>
        <div
          className="relative aspect-4/3 w-full overflow-hidden rounded-t-xl border border-border bg-background md:aspect-video"
        >
          <span className="absolute inset-y-0 left-0 w-[170%] md:w-full">
            {src && <Screen src={src} alt={alt} className={cn("block", srcDark && "dark:hidden")} />}
            {src && srcDark && <Screen src={srcDark} alt={alt} className="hidden dark:block" />}
          </span>
        </div>
      </div>
    )
  }
  const width = designWidth[shape]
  const s = scale ?? defaultScale[shape]
  const screen = {
    left: cq(offset[0], width),
    top: cq(offset[1], width),
    width: cq(screenWidth * s, width),
    height: cq(screenHeight * s, width),
  }
  const link = href !== undefined
  const Stage = link ? "a" : "div"

  return (
    <div data-slot="screen-stage" data-shape={shape} className={cn("@container w-full", className)} {...props}>
      <Stage
        {...(link ? { href, "data-slot": "screen-stage-link" } : {})}
        className={cn(
          "group/stage relative block w-full overflow-hidden rounded-md bg-muted",
          shape === "square" ? "aspect-square" : "aspect-[23/15]",
          link && "transition-colors duration-quick ease-even hover:bg-sunken"
        )}
      >
        <span
          className="absolute overflow-hidden rounded-md bg-background shadow-paper"
          style={screen}
        >
          {src && <Screen src={src} alt={alt} className={cn("block", srcDark && "dark:hidden")} />}
          {src && srcDark && <Screen src={srcDark} alt={alt} className="hidden dark:block" />}
        </span>
        {link && title && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-quick ease-even",
              "group-hover/stage:translate-y-0 group-hover/stage:opacity-100 group-focus-visible/stage:translate-y-0 group-focus-visible/stage:opacity-100",
              "motion-reduce:translate-y-0 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
            )}
          >
            <BarLook title={title} raised />
          </span>
        )}
        {link && title && <span className="sr-only">{title}</span>}
      </Stage>
    </div>
  )
}

// The bar's look, shared by the stage and the resting link.
function BarLook({ title, raised = false }: { title: string; raised?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-12 items-center justify-between gap-4 rounded-md border bg-background pr-2 pl-4",
        raised && "shadow-paper"
      )}
    >
      <span className="truncate text-sm font-medium text-foreground">{title}</span>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <ArrowUpRightIcon className="size-4" />
      </span>
    </span>
  )
}

function ScreenStageBar({
  href,
  title,
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "title"> & { href: string; title: string }) {
  return (
    <a
      data-slot="screen-stage-bar"
      href={href}
      className={cn("group/bar block rounded-md transition-colors duration-quick ease-even", className)}
      {...props}
    >
      <BarLook title={title} />
    </a>
  )
}

export { ScreenStage, ScreenStageBar }
