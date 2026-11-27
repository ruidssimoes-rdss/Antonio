"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

// With a label, a horizontal separator puts short text on the line: centred,
// or at the start with the line running after it. The label also names the
// separator for screen readers. Vertical separators take no label.
function Separator({
  className,
  orientation = "horizontal",
  label,
  align = "center",
  ...props
}: SeparatorPrimitive.Props & { label?: string; align?: "center" | "start" }) {
  if (label && orientation === "horizontal") {
    return (
      <SeparatorPrimitive
        data-slot="separator"
        data-align={align}
        orientation="horizontal"
        aria-label={label}
        className={cn(
          "flex w-full shrink-0 items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border data-[align=start]:before:hidden",
          className
        )}
        {...props}
      >
        <span aria-hidden="true" className="shrink-0">
          {label}
        </span>
      </SeparatorPrimitive>
    )
  }
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
