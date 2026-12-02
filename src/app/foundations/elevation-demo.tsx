"use client"

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { cn } from "cn"

import { CopyIcon, LinkIcon, MoreHorizontalIcon, PencilIcon, TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { menuPaper, menuRow, menuSeparator } from "@/components/ui/dropdown-menu"
import { ImageCompare } from "@/components/ui/image-compare"
import { Kbd } from "@/components/ui/kbd"
import { Slider } from "@/components/ui/slider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { MarkScope, Marked, SideRow, useMark } from "./page-marks"
import { ListAndStage, SideList, Stage } from "./page-parts"

// The Elevation page's live parts: the booking card with its menu drawn
// open and the Slider's value in a held open Tooltip, the glass Tooltip and
// Image Compare, and the Do and don't menu. Menus are drawn in place with
// the classes dropdown-menu.tsx exports (an open Dropdown Menu floats over
// the page), as the Size and Corners pages draw them. A Tooltip floats in
// a portal, so each is held open only while its anchor is in view and clear
// of the header (120 from the window's top), as on the Icons page.

function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-120px 0px 0px 0px",
      threshold: 1,
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

function MenuRow({ icon, children, hover = false, destructive = false }: { icon: ReactNode; children: ReactNode; hover?: boolean; destructive?: boolean }) {
  return (
    <div data-variant={destructive ? "destructive" : undefined} className={cn(menuRow, hover && "bg-popover-accent")}>
      {icon}
      {children}
    </div>
  )
}

// The booking menu, drawn open.
function BookingMenu({ short = false, className }: { short?: boolean; className?: string }) {
  return (
    <div className={cn(menuPaper, short ? "w-50" : "w-52", className)}>
      <MenuRow icon={<PencilIcon />} hover>
        {short ? "Edit" : "Edit booking"}
      </MenuRow>
      <MenuRow icon={<CopyIcon />}>Duplicate</MenuRow>
      {!short && (
        <>
          <div className={menuSeparator} />
          <MenuRow icon={<TrashIcon />} destructive>
            Cancel booking
          </MenuRow>
        </>
      )}
    </div>
  )
}

type Level = { mark: string; name: string; note: string }

const fee = 90

// In a real piece: a flat Card, its menu as paper, the Slider's thumb with
// its shadow, and the value in a glass Tooltip on the thumb. Each row marks
// its surface; hovering a surface marks its row.
function ElevationRealPiece({ lead, levels }: { lead: string; levels: Level[] }) {
  const [share, setShare] = useState(60)
  const slider = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<Element | null>(null)
  const inView = useInView(slider)

  useEffect(() => {
    setThumb(slider.current?.querySelector("[data-slot=slider-thumb]") ?? null)
  }, [])

  return (
    <MarkScope>
      <ListAndStage
        list={
          <SideList lead={lead}>
            {levels.map(({ mark, name, note }) => (
              <SideRow key={mark} mark={mark} className="flex items-baseline justify-between gap-3">
                <span>{name}</span>
                <span className="text-right text-xs text-muted-foreground">{note}</span>
              </SideRow>
            ))}
          </SideList>
        }
      >
        <Stage className="h-99 items-start justify-start pt-18 pb-0 md:pl-18 max-md:h-auto max-md:py-8">
          <div className="relative w-85 max-w-full">
            <Marked mark="flat" className="rounded-xl">
              <Card>
                <CardHeader>
                  <CardTitle>Casa do Rio</CardTitle>
                  <CardDescription>Fri 12 to Mon 15 December</CardDescription>
                  <CardAction>
                    <Button variant="ghost" size="icon-sm" aria-label="Booking actions" aria-expanded="true" aria-haspopup="menu">
                      <MoreHorizontalIcon />
                    </Button>
                  </CardAction>
                </CardHeader>
                <ThumbMarked>
                  <div ref={slider}>
                    <Slider
                      aria-label="Cleaning fee share"
                      showValue={false}
                      value={[share]}
                      onValueChange={(value) => setShare(Array.isArray(value) ? value[0] : value)}
                      className="pt-0"
                    />
                  </div>
                </ThumbMarked>
                <p className="-mt-3 text-xs text-muted-foreground tabular-nums">Cleaning fee share, {share}%</p>
              </Card>
            </Marked>
            <Marked mark="paper" className="absolute top-11 left-full z-10 -translate-x-10 rounded-xl max-md:static max-md:mt-3 max-md:translate-x-0">
              <BookingMenu />
            </Marked>
            {thumb && (
              <Tooltip open={inView}>
                <GlassContent anchor={thumb}>
                  € {Math.round((fee * share) / 100)} of € {fee}
                </GlassContent>
              </Tooltip>
            )}
          </div>
        </Stage>
      </ListAndStage>
    </MarkScope>
  )
}

// The thumb's mark: when on, the thumb itself takes the cobalt outline.
function ThumbMarked({ children }: { children: ReactNode }) {
  const { isOn, handlers } = useMark("thumb")
  return (
    <div
      data-on={isOn || undefined}
      className="**:data-[slot=slider-thumb]:*:outline-offset-2 data-on:**:data-[slot=slider-thumb]:*:outline-1 data-on:**:data-[slot=slider-thumb]:*:outline-cobalt"
      {...handlers}
    >
      {children}
    </div>
  )
}

// The Tooltip's own popup, marked as Glass: the cobalt outline when on.
function GlassContent({ anchor, children }: { anchor: Element; children: ReactNode }) {
  const { isOn, handlers } = useMark("glass")
  return (
    <TooltipContent
      anchor={anchor}
      side="bottom"
      align="start"
      data-on={isOn || undefined}
      className="outline-1 outline-offset-2 outline-transparent transition-colors duration-quick data-on:outline-cobalt"
      {...handlers}
    >
      {children}
    </TooltipContent>
  )
}

// Glass, the Tooltip: a link button with its Tooltip held open.
function GlassTooltip() {
  const trigger = useRef<HTMLButtonElement>(null)
  const inView = useInView(trigger)
  return (
    <Tooltip open={inView}>
      <TooltipTrigger ref={trigger} render={<Button variant="ghost" size="icon-sm" aria-label="Copy booking link" />}>
        <LinkIcon />
      </TooltipTrigger>
      <TooltipContent>
        Copy booking link
        <Kbd>⌘C</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}

// A photo drawn in code from the scale: a soft light falling across grey.
function Photo({ id, dark }: { id: string; dark: boolean }) {
  return (
    <svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={dark ? "var(--antonio-450)" : "var(--antonio-500)"} />
          <stop offset="0.45" stopColor={dark ? "var(--antonio-200)" : "var(--antonio-150)"} />
          <stop offset="1" stopColor={dark ? "var(--antonio-750)" : "var(--antonio-400)"} />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill={`url(#${id})`} />
    </svg>
  )
}

function GlassCompare() {
  return (
    <ImageCompare
      aria-label="Casa do Rio's living room, before and after"
      before={<Photo id="elevation-before" dark={false} />}
      after={<Photo id="elevation-after" dark />}
      className="aspect-16/7 w-80 max-w-full"
    />
  )
}

export { BookingMenu, ElevationRealPiece, GlassCompare, GlassTooltip }
export type { Level }
