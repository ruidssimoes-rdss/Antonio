"use client"

import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

// Meter: how much of a known amount is used, like storage or a quota, on
// Base UI Meter (role meter). It has Progress's track. The fill is the
// primary colour until the value reaches `warning`, then the warning tone,
// and the destructive tone from `danger`. Only the fill changes tone; the
// label and value stay neutral.
// look "blocks" (added, Rui's pick A): the track as a row of thin upright
// blocks, 12 tall, 2 apart, as many as `blocks` (60 unless set); the used
// share of them takes the fill's tone, the rest the track. In blocks the
// warning step is the info blue instead of the warning amber (Rui's call).

function Meter({
  label,
  valueText,
  warning,
  danger,
  look = "bar",
  blocks = 60,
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
  look?: "bar" | "blocks"
  blocks?: number
}) {
  const tone =
    danger !== undefined && value >= danger ? "danger" : warning !== undefined && value >= warning ? "warning" : "normal"
  const fill = cn(
    tone === "normal" && "bg-primary",
    tone === "warning" && "bg-warning",
    tone === "danger" && "bg-destructive"
  )
  const blockFill = cn(
    tone === "normal" && "bg-primary",
    tone === "warning" && "bg-info",
    tone === "danger" && "bg-destructive"
  )
  const lit = Math.round(((value - min) / (max - min)) * blocks)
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
      {look === "blocks" ? (
        <div aria-hidden="true" data-slot="meter-blocks" className="flex h-3 w-full gap-0.5">
          {Array.from({ length: blocks }, (_, index) => (
            <span
              key={index}
              className={cn(
                "flex-1 transition-colors duration-quick ease-even",
                index < lit ? blockFill : "bg-track"
              )}
            />
          ))}
        </div>
      ) : (
        <MeterPrimitive.Track className="relative h-1 w-full overflow-hidden rounded-full bg-track">
          <MeterPrimitive.Indicator
            className={cn("h-full transition-[width,background-color] duration-quick ease-even", fill)}
          />
        </MeterPrimitive.Track>
      )}
    </MeterPrimitive.Root>
  )
}

export { Meter }
