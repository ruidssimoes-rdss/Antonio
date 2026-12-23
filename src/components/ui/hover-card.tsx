"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { cn } from "cn"
import * as React from "react"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { growFromTrigger } from "@/components/ui/use-genie"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { useStageTheme } from "@/components/ui/stage-theme"

// Warm-up, as Tooltip does: the first card waits 300 so a pointer sweeping
// past does not flash one; while a card is open, and for 400 after the last
// one closes, a neighbour opens at once. Shared by every Hover Card.
const warmDelay = 300
const handoff = 400
let openCards = 0
let warm = false
let cooling: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()
const warmNow = () => warm
const setWarm = (next: boolean) => {
  if (warm === next) return
  warm = next
  listeners.forEach((listener) => listener())
}
function subscribeWarm(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
function cardOpened() {
  openCards++
  clearTimeout(cooling)
  setWarm(true)
}
function cardClosed() {
  openCards = Math.max(0, openCards - 1)
  if (openCards > 0) return
  clearTimeout(cooling)
  cooling = setTimeout(() => setWarm(false), handoff)
}

function HoverCard({ onOpenChange, ...props }: PreviewCardPrimitive.Root.Props) {
  const counted = React.useRef(false)
  const track = (open: boolean) => {
    if (open === counted.current) return
    counted.current = open
    if (open) cardOpened()
    else cardClosed()
  }
  React.useEffect(
    () => () => {
      if (counted.current) cardClosed()
    },
    []
  )
  return (
    <PreviewCardPrimitive.Root
      data-slot="hover-card"
      onOpenChange={(open, details) => {
        track(open)
        onOpenChange?.(open, details)
      }}
      {...props}
    />
  )
}

function HoverCardTrigger({ delay, ...props }: AsChild<PreviewCardPrimitive.Trigger.Props>) {
  const isWarm = React.useSyncExternalStore(subscribeWarm, warmNow, () => false)
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      delay={isWarm ? 0 : (delay ?? warmDelay)}
      {...asChild(props)}
    />
  )
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  ...props
}: PreviewCardPrimitive.Popup.Props &
  Pick<
    PreviewCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const stage = useStageTheme()
  // Grows from its trigger (growFromTrigger in use-genie.ts).
  const reducedScope = useReducedMotionAttribute()
  return (
    <PreviewCardPrimitive.Portal className={stage} data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PreviewCardPrimitive.Popup
          {...reducedScope}
          data-slot="hover-card-content"
          data-surface="overlay"
          className={cn(
            "z-50 w-64 rounded-xl border border-popover-border bg-popover p-2.5 text-sm text-popover-foreground shadow-paper outline-hidden",
            growFromTrigger,
            className
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
