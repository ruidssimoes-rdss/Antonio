"use client"

import * as React from "react"
import { cn } from "cn"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Toggle Group, single choice, on a filled track. One option is always on;
// the selected fill glides to it (Toggle Group's moving highlight). Arrow
// keys move between options, Space or Enter picks. Two sizes: default sits at
// the 28px control height, sm at 24px. Options share equal columns as wide as
// the widest one, so no option is squeezed into its own padding. The
// track never shrinks below its options: in a narrower place it runs past
// the edge (put it in a row that scrolls sideways).

type SegmentedControlProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: "default" | "sm"
  fullWidth?: boolean
  disabled?: boolean
  className?: string
  children: React.ReactNode
  "aria-label"?: string
}

const SizeContext = React.createContext<"default" | "sm">("default")

function SegmentedControl({
  value,
  defaultValue,
  onValueChange,
  size = "default",
  fullWidth = false,
  disabled,
  className,
  children,
  "aria-label": ariaLabel,
}: SegmentedControlProps) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const current = value === undefined ? inner : value

  return (
    <SizeContext.Provider value={size}>
      <ToggleGroup
        data-slot="segmented-control"
        aria-label={ariaLabel}
        spacing={0}
        disabled={disabled}
        value={current ? [current] : []}
        onValueChange={(next: string[]) => {
          // Pressing the chosen option again keeps it on.
          const picked = next[0]
          if (!picked) return
          if (value === undefined) setInner(picked)
          onValueChange?.(picked)
        }}
        className={cn(
          "grid auto-cols-fr grid-flow-col rounded-lg bg-muted p-0.5 data-disabled:opacity-50 dark:bg-input/40",
          size === "sm" ? "h-6" : "h-7 pointer-coarse:h-8",
          fullWidth && "w-full",
          "min-w-max",
          className
        )}
      >
        {children}
      </ToggleGroup>
    </SizeContext.Provider>
  )
}

function SegmentedControlItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupItem>) {
  const size = React.useContext(SizeContext)
  return (
    <ToggleGroupItem
      data-slot="segmented-control-item"
      className={cn(
        "rounded-md! border-0 px-2.5 text-muted-foreground transition-colors duration-quick hover:bg-transparent hover:text-foreground aria-pressed:text-foreground motion-reduce:transition-none",
        size === "sm" ? "h-5 min-w-5 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3.5" : "h-6 min-w-6 pointer-coarse:h-7",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem }
