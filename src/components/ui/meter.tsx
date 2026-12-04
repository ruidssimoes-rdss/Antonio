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
// Blocks round honestly: any use above min lights at least one block, and
// anything short of max leaves at least one dark. 60 blocks need about 240px;
// set fewer blocks in a narrow column.
// valueText shows beside the label. Without a label it is read out by screen
// readers only, for a meter whose count already sits in a heading nearby.
// Tone is colour only, so put the state in valueText or the copy around it
// when it matters.

type MeterLook =
  | { look?: "bar"; blocks?: never }
  | { look: "blocks"; blocks?: number }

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
}: Omit<MeterPrimitive.Root.Props, "children"> &
  MeterLook & {
    label?: React.ReactNode
    valueText?: string
    warning?: number
    danger?: number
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
  const count = Math.max(1, Math.floor(blocks) || 1)
  const span = max - min
  const ratio = span > 0 ? Math.min(1, Math.max(0, (value - min) / span)) : 0
  const lit =
    ratio <= 0 ? 0 : ratio >= 1 ? count : Math.min(count - 1, Math.max(1, Math.round(ratio * count)))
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
          {Array.from({ length: count }, (_, index) => (
            <span
              key={index}
              className={cn(
                "flex-1 transition-colors duration-quick ease-even motion-reduce:transition-none",
                index < lit ? blockFill : "bg-track"
              )}
            />
          ))}
        </div>
      ) : (
        <MeterPrimitive.Track className="relative h-1 w-full overflow-hidden rounded-full bg-track">
          <MeterPrimitive.Indicator
            className={cn(
              "h-full transition-[width,background-color] duration-quick ease-even motion-reduce:transition-none",
              fill
            )}
          />
        </MeterPrimitive.Track>
      )}
    </MeterPrimitive.Root>
  )
}

export { Meter }
