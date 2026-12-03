"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "@/components/ui/toggle"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  multiple,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  // Single choice: one highlight slides to the pressed item, 300ms on the
  // drum curve. Multiple choice keeps a fill on each pressed item.
  // Hover is António's fluid hover along the group, under the pressed fill.
  // The two marks are the group's first children, so the items find their
  // ends with first-of-type and last, not first.
  const glide = useFluidHover<HTMLDivElement>({
    follow: "[data-pressed]",
    duration: "var(--duration-move)",
    mark: "selected",
  })
  const hover = useFluidHover<HTMLDivElement>({
    rows: "[data-slot=toggle-group-item]",
    axis: orientation === "vertical" ? "y" : "x",
  })
  const ref = useMergedRefs(hover, multiple ? undefined : glide)
  return (
    <ToggleGroupPrimitive
      ref={ref}
      multiple={multiple}
      orientation={orientation}
      data-glide={multiple ? undefined : ""}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group relative flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-fluid-mark="hover"
        className={cn(fluidMark, "bg-muted in-data-[slot=segmented-control]:bg-accent")}
      />
      {!multiple && (
        <span
          aria-hidden="true"
          data-fluid-mark="selected"
          className="pointer-events-none absolute top-0 left-0 rounded-lg bg-selected opacity-0 group-data-[size=sm]/toggle-group:rounded-[min(var(--radius-md),12px)]"
        />
      )}
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "relative shrink-0 hover:not-aria-pressed:bg-transparent group-data-glide/toggle-group:aria-pressed:bg-transparent! group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first-of-type:rounded-l-lg group-data-vertical/toggle-group:data-[spacing=0]:first-of-type:rounded-t-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first-of-type:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first-of-type:border-t",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
