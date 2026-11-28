"use client"

import * as React from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

// Toolbar: Base UI Toolbar with António's buttons and Toggle Groups inside.
// One Tab stop for the whole bar; the arrow keys move between its items.
// Put a ToolbarButton in a ToggleGroupItem's
// place with render, and use a ToolbarButton as a menu's trigger.

function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "flex w-fit items-center gap-1 rounded-lg border bg-background p-1 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

// A ghost Button at control height by default; render swaps in a Toggle
// Group item, a menu trigger or any other António control.
function ToolbarButton({
  render,
  size,
  ...props
}: ToolbarPrimitive.Button.Props & { size?: "default" | "icon" }) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      render={render ?? <Button variant="ghost" size={size} />}
      {...props}
    />
  )
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return <ToolbarPrimitive.Group data-slot="toolbar-group" className={cn("flex items-center gap-1", className)} {...props} />
}

function ToolbarSeparator({ className, ...props }: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn("mx-0.5 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-4", className)}
      {...props}
    />
  )
}

export { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator }
