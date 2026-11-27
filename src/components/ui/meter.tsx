"use client"

import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

// Meter: how much of a known amount is used, like storage or a quota, on
// Base UI Meter (role meter). It has Progress's track. The fill is the
// primary colour until the value reaches `warning`, then the warning tone,
// and the destructive tone from `danger`. Only the fill changes tone; the
// label and value stay neutral.

function Meter({
  label,
  valueText,
  warning,
  danger,
  value,
  min = 0,
  max = 100,
  className,
  ...props
}: Omit<MeterPrimitive.Root.Props, "children"> & {
  label?: React.ReactNode
  valueText?: string
  warning?: number
  danger?: number
}) {
  const tone =
    danger !== undefined && value >= danger ? "danger" : warning !== undefined && value >= warning ? "warning" : "normal"
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      data-tone={tone}
      value={value}
      min={min}
      max={max}
      getAriaValueText={valueText ? () => valueText : undefined}
      className={cn("flex w-full flex-wrap items-baseline gap-x-3 gap-y-2", className)}
      {...props}
    >
      {label && <MeterPrimitive.Label className="text-sm font-medium">{label}</MeterPrimitive.Label>}
      {label && (
        <MeterPrimitive.Value className="ml-auto text-sm text-muted-foreground tabular-nums">
          {valueText ? () => valueText : undefined}
        </MeterPrimitive.Value>
      )}
      <MeterPrimitive.Track className="relative h-1 w-full overflow-hidden rounded-full bg-track">
        <MeterPrimitive.Indicator
          className={cn(
            "h-full transition-[width,background-color] duration-quick ease-even",
            tone === "normal" && "bg-primary",
            tone === "warning" && "bg-warning",
            tone === "danger" && "bg-destructive"
          )}
        />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  )
}

export { Meter }
