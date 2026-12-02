"use client"

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { growFromTrigger } from "@/components/ui/use-genie"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { useStageTheme } from "@/components/ui/stage-theme"

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger(props: AsChild<PreviewCardPrimitive.Trigger.Props>) {
  return (
    <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...asChild(props)} />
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
