"use client"

import * as React from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type ContextSegment = { label: string; value: number }

// Context Meter: how full an AI model's context window is, on Meter (Base UI
// Meter, role meter). The used part is split into segments (System, Files,
// History) in neutral steps of one colour, the rest of the track is Free. A
// readout says "84k of 200k". At Meter's thresholds the steps turn to the
// warning tone, then the destructive tone. The ring form is a 28px toolbar
// button with the same steps round a circle, and a Tooltip with the
// breakdown.

// The steps: full, 60 and 35 percent of the tone.
const steps = {
  normal: ["bg-primary", "bg-primary/60", "bg-primary/35"],
  warning: ["bg-warning", "bg-warning/60", "bg-warning/35"],
  danger: ["bg-destructive", "bg-destructive/60", "bg-destructive/35"],
}
const strokes = {
  normal: "var(--primary)",
  warning: "var(--warning)",
  danger: "var(--destructive)",
}
const strengths = [1, 0.6, 0.35]

function compact(value: number) {
  return new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 }).format(value).toLowerCase()
}

function useReading(segments: ContextSegment[], total: number, warning?: number, danger?: number) {
  const used = segments.reduce((sum, segment) => sum + segment.value, 0)
  const tone: keyof typeof steps =
    danger !== undefined && used >= danger ? "danger" : warning !== undefined && used >= warning ? "warning" : "normal"
  const readout = `${compact(used)} of ${compact(total)}`
  const spoken = `${readout} tokens used, ${Math.round((used / total) * 100)} percent`
  return { used, tone, readout, spoken }
}

// Each segment with its swatch, then Free.
function rowsOf(segments: ContextSegment[], total: number, used: number, tone: keyof typeof steps) {
  return [
    ...segments.map((segment, i) => ({ ...segment, swatch: steps[tone][i % 3] })),
    { label: "Free", value: total - used, swatch: "bg-track" },
  ]
}

function Breakdown({ segments, total, used, tone }: { segments: ContextSegment[]; total: number; used: number; tone: keyof typeof steps }) {
  const rows = rowsOf(segments, total, used, tone)
  return (
    <ul className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1">
      {rows.map((row) => (
        <li key={row.label} className="contents">
          <span aria-hidden="true" className={cn("size-2 rounded-xs", row.swatch)} />
          <span>{row.label}</span>
          <span className="text-right text-muted-foreground tabular-nums">{compact(row.value)}</span>
        </li>
      ))}
    </ul>
  )
}

function ContextMeter({
  segments,
  total,
  warning,
  danger,
  label = "Context",
  className,
  ...props
}: Omit<MeterPrimitive.Root.Props, "children" | "value" | "max"> & {
  segments: ContextSegment[]
  total: number
  warning?: number
  danger?: number
  label?: string
}) {
  const { used, tone, readout, spoken } = useReading(segments, total, warning, danger)
  return (
    <MeterPrimitive.Root
      data-slot="context-meter"
      data-tone={tone}
      value={used}
      max={total}
      getAriaValueText={() => spoken}
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    >
      <div className="flex items-baseline gap-3">
        <MeterPrimitive.Label className="text-sm font-medium">{label}</MeterPrimitive.Label>
        <span className="ml-auto text-sm text-muted-foreground tabular-nums">{readout}</span>
      </div>
      <MeterPrimitive.Track className="relative h-1 w-full overflow-hidden rounded-full bg-track">
        <MeterPrimitive.Indicator className="flex h-full gap-px transition-[width] duration-quick ease-even">
          {segments.map((segment, i) => (
            <span
              key={segment.label}
              style={{ flexGrow: segment.value, flexBasis: 0 }}
              className={cn("h-full transition-colors duration-quick ease-even", steps[tone][i % 3])}
            />
          ))}
        </MeterPrimitive.Indicator>
      </MeterPrimitive.Track>
      <div aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {rowsOf(segments, total, used, tone).map((row) => (
          <span key={row.label} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2 rounded-xs", row.swatch)} />
            {row.label}
            <span className="tabular-nums">{compact(row.value)}</span>
          </span>
        ))}
      </div>
    </MeterPrimitive.Root>
  )
}

// The ring: 16px across with a 2px line, inside a 28px ghost button.
function ContextMeterRing({
  segments,
  total,
  warning,
  danger,
  label = "Context",
  className,
}: {
  segments: ContextSegment[]
  total: number
  warning?: number
  danger?: number
  label?: string
  className?: string
}) {
  const { used, tone, readout, spoken } = useReading(segments, total, warning, danger)
  const r = 7
  const length = 2 * Math.PI * r
  const arcs = segments.map((segment, i) => ({
    key: segment.label,
    size: (segment.value / total) * length,
    start: (segments.slice(0, i).reduce((sum, before) => sum + before.value, 0) / total) * length,
    strength: strengths[i % 3],
  }))
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            data-slot="context-meter-ring"
            data-tone={tone}
            aria-label={`${label}: ${spoken}`}
            className={className}
          />
        }
      >
        <svg viewBox="0 0 16 16" className="size-4 -rotate-90" aria-hidden="true">
          <circle cx="8" cy="8" r={r} fill="none" stroke="var(--track)" strokeWidth="2" />
          {arcs.map((arc) => (
            <circle
              key={arc.key}
              cx="8"
              cy="8"
              r={r}
              fill="none"
              stroke={strokes[tone]}
              strokeOpacity={arc.strength}
              strokeWidth="2"
              strokeDasharray={`${Math.max(0, arc.size - 0.6)} ${length}`}
              strokeDashoffset={-arc.start}
              className="transition-[stroke-dasharray,stroke-dashoffset,stroke] duration-quick ease-even"
            />
          ))}
        </svg>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="flex flex-col items-stretch gap-1.5 py-(--size-tooltip-y-stacked)">
        <span className="flex justify-between gap-4 font-medium">
          {label}
          <span className="tabular-nums">{readout}</span>
        </span>
        <Breakdown segments={segments} total={total} used={used} tone={tone} />
      </TooltipContent>
    </Tooltip>
  )
}

export { ContextMeter, ContextMeterRing }
export type { ContextSegment }
