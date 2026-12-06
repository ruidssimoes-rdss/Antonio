"use client"

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { ChevronDownIcon } from "@/components/icons"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"
import { useStageTheme } from "@/components/ui/stage-theme"
import * as React from "react"

function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  )
}

// The bar's triggers and links share one fluid hover across the strip.
function NavigationMenuList({
  className,
  children,
  ref,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
  const hover = useFluidHover<HTMLUListElement>({
    rows: "[data-slot=navigation-menu-trigger], :scope > li > [data-slot=navigation-menu-link]",
    axis: "x",
  })
  return (
    <NavigationMenuPrimitive.List
      ref={useMergedRefs(hover, ref as React.Ref<HTMLUListElement>)}
      data-slot="navigation-menu-list"
      className={cn(
        "group relative flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    >
      <li aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "rounded-lg bg-muted")} />
      {children}
    </NavigationMenuPrimitive.List>
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted data-open:bg-muted"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon className="relative top-px ml-1 size-3 transition duration-move motion-reduce:transition-none group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  )
}

// A panel's links share one fluid hover, across its columns too.
function NavigationMenuContent({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  const hover = useFluidHover<HTMLDivElement>({ rows: "[data-slot=navigation-menu-link]", axis: "both" })
  return (
    <NavigationMenuPrimitive.Content
      ref={hover}
      data-slot="navigation-menu-content"
      className={cn(
        "relative data-ending-style:data-activation-direction=left:translate-x-[50%] data-ending-style:data-activation-direction=right:translate-x-[-50%] data-starting-style:data-activation-direction=left:translate-x-[-50%] data-starting-style:data-activation-direction=right:translate-x-[50%] h-full w-auto p-1.5 transition-[opacity,transform,translate] duration-move ease-drum motion-reduce:transition-opacity group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:border-popover-border group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-paper group-data-[viewport=false]/navigation-menu:duration-move data-ending-style:opacity-0 data-starting-style:opacity-0 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {children}
    </NavigationMenuPrimitive.Content>
  )
}

// Moving between triggers, the positioner jumps to its new place (it is
// placed by top and left, which must not animate). The panel glides there
// instead: it starts translated back to where it was on screen, mid-glide
// included, and its translate eases to nothing (300, drum). Only translate
// moves, so the layout is never redone per frame.
function useGlide() {
  return React.useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    let left = node.offsetLeft
    let top = node.offsetTop
    const watch = new MutationObserver(() => {
      const panel = node.firstElementChild as HTMLElement | null
      const nextLeft = node.offsetLeft
      const nextTop = node.offsetTop
      const dx = left - nextLeft
      const dy = top - nextTop
      left = nextLeft
      top = nextTop
      if (!panel || (dx === 0 && dy === 0)) return
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
      if (panel.hasAttribute("data-starting-style") || panel.hasAttribute("data-ending-style")) return
      // Where the panel shows now, a glide still running included.
      const [x = 0, y = 0] = getComputedStyle(panel).translate.split(" ").map((part) => parseFloat(part) || 0)
      panel.style.transition = "none"
      panel.style.translate = `${dx + x}px ${dy + y}px`
      void panel.offsetWidth
      panel.style.transition = ""
      panel.style.translate = ""
    })
    watch.observe(node, { attributes: true, attributeFilter: ["style"] })
    return () => watch.disconnect()
  }, [])
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  const stage = useStageTheme()
  const glide = useGlide()
  return (
    <NavigationMenuPrimitive.Portal className={stage}>
      <NavigationMenuPrimitive.Positioner
        ref={glide}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) data-[side=bottom]:before:-top-2.5 data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0",
          className
        )}
        {...props}
      >
        {/* Grows from its trigger as growFromTrigger (use-genie.ts) does, in
            transitions, since the panel also resizes between items (300, drum).
            Moving between triggers, the panel glides by translate (useGlide):
            no top or left animates. */}
        <NavigationMenuPrimitive.Popup className="data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-paper [transition:opacity_var(--duration-quick)_var(--ease-even),scale_var(--duration-quick)_var(--ease-even),transform_var(--duration-move)_var(--ease-drum),translate_var(--duration-move)_var(--ease-drum),width_var(--duration-move)_var(--ease-drum),height_var(--duration-move)_var(--ease-drum)] outline-none motion-reduce:transition-opacity data-ending-style:opacity-0 data-ending-style:[transition-duration:var(--duration-overlay)] data-starting-style:opacity-0 motion-safe:data-ending-style:scale-[.96] motion-safe:data-starting-style:scale-[.96]">
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: AsChild<NavigationMenuPrimitive.Link.Props>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "relative flex items-center gap-2 rounded-lg p-2 text-sm transition not-in-data-[slot=navigation-menu-content]:whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-selected [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...asChild(props)}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border" />
    </NavigationMenuPrimitive.Icon>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
}
