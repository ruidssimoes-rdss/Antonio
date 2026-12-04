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

// The beak: 22 by 8, hanging down from a tooltip placed on top, turned for
// the other sides. It sits 1px plus its outline onto the tooltip's edge, so
// its outline continues the border and its fill covers the border where the
// beak opens: no seam. The inline sides use logical offsets and turn the
// other way in right to left text, so the beak still points at the trigger.
function TooltipBeak() {
  return (
    <TooltipPrimitive.Arrow className="group/beak absolute flex items-center justify-center data-[side=bottom]:bottom-[calc(100%-var(--size-beak-tuck))] data-[side=bottom]:h-2 data-[side=bottom]:w-(--size-beak) data-[side=inline-end]:end-[calc(100%-var(--size-beak-tuck))] data-[side=inline-end]:h-(--size-beak) data-[side=inline-end]:w-2 data-[side=inline-start]:start-[calc(100%-var(--size-beak-tuck))] data-[side=inline-start]:h-(--size-beak) data-[side=inline-start]:w-2 data-[side=left]:left-[calc(100%-var(--size-beak-tuck))] data-[side=left]:h-(--size-beak) data-[side=left]:w-2 data-[side=right]:right-[calc(100%-var(--size-beak-tuck))] data-[side=right]:h-(--size-beak) data-[side=right]:w-2 data-[side=top]:top-[calc(100%-var(--size-beak-tuck))] data-[side=top]:h-2 data-[side=top]:w-(--size-beak)">
      <svg
        viewBox="0 0 31 11"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-2 w-(--size-beak) shrink-0 group-data-[side=bottom]/beak:rotate-180 group-data-[side=inline-end]/beak:rotate-90 group-data-[side=inline-end]/beak:rtl:-rotate-90 group-data-[side=inline-start]/beak:-rotate-90 group-data-[side=inline-start]/beak:rtl:rotate-90 group-data-[side=left]/beak:-rotate-90 group-data-[side=right]/beak:rotate-90"
      >
        <path
          className="fill-[color-mix(in_oklab,var(--tooltip)_55%,var(--background))]"
          d="M 30.547 1 C 28.932 1 24.337 1.419 20.217 5 C 19.05 6.012 17.983 7.134 17.031 8.35 C 16.241 9.363 14.567 9.363 13.777 8.35 C 12.825 7.134 11.758 6.012 10.591 5 C 6.47 1.419 2.339 1 0.424 1 L 0.424 0 L 30.547 0 Z"
        />
        <path
          className="fill-[color-mix(in_oklab,var(--tooltip-border)_80%,var(--background))]"
          d="M 0.398 1 C 2.314 1 6.446 1.42 10.565 5 C 11.732 6.013 12.799 7.135 13.752 8.352 C 14.517 9.332 16.112 9.363 16.93 8.443 L 17.006 8.352 C 17.958 7.135 19.025 6.013 20.192 5 C 24.312 1.42 28.907 1 30.522 1 L 30.522 2 C 29.039 2 24.718 2.392 20.849 5.755 C 19.731 6.725 18.708 7.8 17.795 8.965 C 16.605 10.492 14.153 10.492 12.963 8.965 C 12.05 7.8 11.027 6.725 9.909 5.755 C 6.271 2.593 2.645 2.059 0.753 2.005 L 0.398 2 Z"
        />
      </svg>
    </TooltipPrimitive.Arrow>
  )
}

// Glass: the tooltip colour at 55 percent over a 6px backdrop blur, the grain
// on top, and the border at 80 percent. The beak takes the same fill and edge
// as they show over the page background, mixed solid, so it still covers the
// border where it opens and reads as one piece with the body.
// Plain: one line with a beak. With a hint: the name in weight 500 and the
// hint on a second line in muted text, no beak, closer to the trigger.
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
        sideOffset={sideOffset ?? (hint ? 6 : 9)}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        anchor={anchor}
        // Keeps the beak off the rounded corners when the tooltip slides
        // along an edge of the screen.
        arrowPadding={8}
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
            <>
              {children}
              <TooltipBeak />
            </>
          )}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
