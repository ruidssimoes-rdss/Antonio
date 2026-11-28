"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"

import { ScrollTicks } from "@/components/ui/scroll-progress"

// Scroll Area shows António's ticks (Scroll Progress) in place of the stock
// bar: a column at the right edge, and with a horizontal ScrollBar a row
// along the bottom edge. Base UI still hides the native bars and scrolls.
const ViewportContext = React.createContext<HTMLDivElement | null>(null)

function ScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ViewportContext.Provider value={viewport}>
        <ScrollAreaPrimitive.Viewport
          ref={setViewport}
          data-slot="scroll-area-viewport"
          className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
        >
          {children}
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar />
      </ViewportContext.Provider>
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
}: {
  className?: string
  orientation?: "vertical" | "horizontal"
}) {
  const viewport = React.useContext(ViewportContext)
  return (
    <ScrollTicks
      target={viewport}
      axis={orientation === "vertical" ? "y" : "x"}
      className={cn(
        "absolute",
        orientation === "vertical"
          ? "top-1/2 right-1 -translate-y-1/2"
          : "bottom-1 left-1/2 -translate-x-1/2",
        className
      )}
    />
  )
}

export { ScrollArea, ScrollBar }
