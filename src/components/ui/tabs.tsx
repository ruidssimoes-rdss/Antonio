"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

// One indicator (Base UI's Tabs.Indicator) moves to the active tab: 300ms on
// the drum curve. The default list shows it as the raised pill, the line list
// as the line under (or beside) the tab. Text colour changes over 150ms and a
// new panel rises 4px into place over 150ms. Nothing moves on load or resize:
// the panel only rises after the user has changed tab, and the indicator jumps
// while the list is resizing. Reduced motion: the indicator jumps, panels fade.
// Hover is António's fluid hover across the strip, under the indicator.
// The edges list has no tray: its mark is a soft fill whose leading edge goes
// ahead and whose other edge catches up, so it stretches on the way. For a few
// large tabs at the head of a page.

function Tabs({
  className,
  orientation = "horizontal",
  onValueChange,
  ...props
}: TabsPrimitive.Root.Props) {
  const [changed, setChanged] = React.useState(false)
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      data-changed={changed || undefined}
      onValueChange={(value, details) => {
        setChanged(true)
        onValueChange?.(value, details)
      }}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-0.75 text-muted-foreground group-data-horizontal/tabs:h-7 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-sunken",
        line: "gap-1 bg-transparent",
        edges: "bg-transparent p-0 group-data-horizontal/tabs:h-9 pointer-coarse:group-data-horizontal/tabs:h-11",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// While the list resizes, the indicator follows without gliding.
function useResizing<E extends HTMLElement>() {
  const [list, setList] = React.useState<E | null>(null)
  React.useEffect(() => {
    if (!list) return
    let timer: number | undefined
    const resize = new ResizeObserver(() => {
      list.setAttribute("data-resizing", "")
      window.clearTimeout(timer)
      timer = window.setTimeout(() => list.removeAttribute("data-resizing"), 120)
    })
    resize.observe(list)
    // The indicator is placed from here on; until then the chosen tab draws its look itself.
    list.setAttribute("data-ready", "")
    return () => {
      resize.disconnect()
      window.clearTimeout(timer)
    }
  }, [list])
  return setList
}

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  const resizing = useResizing<HTMLDivElement>()
  const hover = useFluidHover<HTMLDivElement>({ rows: "[data-slot=tabs-trigger]", axis: "both" })
  const ref = useMergedRefs(resizing, hover)
  return (
    <TabsPrimitive.List
      ref={ref}
      data-slot="tabs-list"
      data-variant={variant}
      className={cn("relative", tabsListVariants({ variant }), className)}
      {...props}
    >
      <span
        aria-hidden="true"
        data-fluid-mark="hover"
        className={cn(fluidMark, variant === "line" ? "bg-muted" : "bg-selected")}
      />
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        className={cn(
          "pointer-events-none absolute group-data-resizing/tabs-list:transition-none motion-reduce:transition-none",
          variant !== "edges" && "top-0 left-0 transition-[translate,width,height] duration-move ease-drum",
          variant === "edges"
            ? "inset-y-0 right-(--active-tab-right) left-(--active-tab-left) rounded-lg bg-secondary [transition:left_var(--lead)_var(--ease-drum),right_var(--trail)_var(--ease-drum)] [--lead:var(--duration-leave)] [--trail:var(--duration-theme)] data-[activation-direction=right]:[--lead:var(--duration-theme)] data-[activation-direction=right]:[--trail:var(--duration-leave)]"
            : variant === "line"
            ? "bg-foreground group-data-horizontal/tabs:h-0.5 group-data-horizontal/tabs:w-(--active-tab-width) group-data-horizontal/tabs:translate-x-(--active-tab-left) group-data-horizontal/tabs:translate-y-[calc(var(--active-tab-top)+var(--active-tab-height)+--spacing(0.75))] group-data-vertical/tabs:h-(--active-tab-height) group-data-vertical/tabs:w-0.5 group-data-vertical/tabs:translate-x-[calc(var(--active-tab-left)+var(--active-tab-width)+--spacing(0.5))] group-data-vertical/tabs:translate-y-(--active-tab-top)"
            : "h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-md border border-transparent bg-on-sunken shadow-thumb"
        )}
      />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] touch-target flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-quick group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start data-lit:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-active:text-foreground dark:data-active:text-foreground",
        // The first paint, before the indicator is placed: the chosen tab wears the indicator's look.
        "in-[[data-slot=tabs-list][data-variant=default]:not([data-ready])]:data-active:bg-on-sunken in-[[data-slot=tabs-list][data-variant=default]:not([data-ready])]:data-active:shadow-thumb",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 text-sm outline-none group-data-changed/tabs:animate-in group-data-changed/tabs:fade-in-0 group-data-changed/tabs:duration-quick group-data-changed/tabs:ease-drum motion-safe:group-data-changed/tabs:slide-in-from-bottom-1",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
