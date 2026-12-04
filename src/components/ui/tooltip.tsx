"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"

import { asChild, type AsChild } from "@/components/ui/as-child"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { growFromTrigger } from "@/components/ui/use-genie"
import { useStageTheme } from "@/components/ui/stage-theme"

// The first tooltip waits 300 so a pointer sweeping a toolbar does not
// flash every one; after that, a neighbour within Base UI's timeout (400)
// shows at once.
function TooltipProvider({
  delay = 300,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger(props: AsChild<TooltipPrimitive.Trigger.Props>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...asChild(props)} />
}

// Glass: the tooltip colour at 55 percent over a 6px backdrop blur, the grain
// on top, and the border at 80 percent. No beak: the tooltip
// sits 6 from its trigger. Plain: one line. With a hint: the name in weight
// 500 and the hint on a second line in muted text.
function TooltipContent({
  className,
  side = "top",
  sideOffset,
  align = "center",
  alignOffset = 0,
  collisionAvoidance,
  collisionPadding,
  anchor,
  hint,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance" | "collisionPadding" | "anchor"
  > & { hint?: string }) {
  const reducedScope = useReducedMotionAttribute()
  const stage = useStageTheme()
  return (
    <TooltipPrimitive.Portal className={stage}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset ?? 6}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        anchor={anchor}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          {...reducedScope}
          data-slot="tooltip-content"
          className={cn(
            "w-fit max-w-xs rounded-lg border border-tooltip-border/80 bg-tooltip/55 bg-(image:--grain) px-2.5 text-xs text-tooltip-foreground shadow-2xs shadow-antonio-990/5 backdrop-blur-(--blur-glass) dark:shadow-none **:data-[slot=kbd]:rounded-sm **:data-[slot=kbd]:bg-muted! **:data-[slot=kbd]:text-muted-foreground!",
            // Grows from its trigger (growFromTrigger in use-genie.ts).
            growFromTrigger,
            hint
              ? "flex flex-col py-(--size-tooltip-y-stacked)"
              : "inline-flex items-center gap-1.5 py-(--size-tooltip-y) has-data-[slot=kbd]:pr-1.5",
            className
          )}
          {...props}
        >
          {hint ? (
            <>
              <div className="font-medium">{children}</div>
              <div className="text-muted-foreground">{hint}</div>
            </>
          ) : (
            children
          )}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
