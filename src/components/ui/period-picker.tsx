"use client"

import * as React from "react"
import { addDays, addMonths, differenceInCalendarDays, endOfMonth, format, startOfMonth } from "date-fns"
import type { DateRange } from "react-day-picker"
import { cn } from "cn"

import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Period Picker: the one control for a report's period. Previous and Next
// step by the period's own length, and the button between them opens a
// Popover of Month, Quarter, Year and Custom on a Segmented Control.
// Choosing a view changes nothing: a period changes when a cell is picked,
// or, in Custom, when Apply is pressed. Cells are 28 tall in a grid (months
// three across, quarters four, years three), the chosen one in Primary, as
// the Calendar's chosen day. bounds limits the periods to the ones the data
// covers: cells outside it, and the steppers at its ends, are disabled.
// status marks a period with a dot: partial (the warning dot) for one with
// data missing, none (the quiet dot, its label quiet too) for one with no
// data, which cannot be picked; a legend under the grid names both. Custom
// is the Calendar in range mode, with presets beside it, then Apply.

type PeriodKind = "month" | "quarter" | "year"

// A month ("2026-09"), a quarter ("2026-Q3"), a year ("2026"), or a custom
// range of days.
type Period = { kind: PeriodKind; key: string } | { kind: "custom"; from: Date; to: Date }

type PeriodStatus = "partial" | "none"

type PeriodPreset = { label: string; from: Date; to: Date }

const periodPickerLabels = {
  month: "Month",
  quarter: "Quarter",
  year: "Year",
  custom: "Custom",
  previous: "Previous period",
  next: "Next period",
  previousYear: "Previous year",
  nextYear: "Next year",
  choose: "Choose a period",
  period: "Period: {period}",
  partial: "Partial",
  none: "No data",
  apply: "Apply",
  presets: "Presets",
}

type PeriodPickerLabels = Record<keyof typeof periodPickerLabels, string>

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// The first and last day a period covers.
function periodRange(period: Period): { from: Date; to: Date } {
  if (period.kind === "custom") return { from: period.from, to: period.to }
  const year = Number(period.key.slice(0, 4))
  if (period.kind === "year") return { from: new Date(year, 0, 1), to: new Date(year, 11, 31) }
  if (period.kind === "quarter") {
    const quarter = Number(period.key.slice(6)) - 1
    return { from: new Date(year, quarter * 3, 1), to: endOfMonth(new Date(year, quarter * 3 + 2, 1)) }
  }
  const month = Number(period.key.slice(5)) - 1
  return { from: new Date(year, month, 1), to: endOfMonth(new Date(year, month, 1)) }
}

function keyOf(kind: PeriodKind, date: Date) {
  const year = date.getFullYear()
  if (kind === "year") return String(year)
  if (kind === "quarter") return `${year}-Q${Math.floor(date.getMonth() / 3) + 1}`
  return `${year}-${String(date.getMonth() + 1).padStart(2, "0")}`
}

function formatPeriod(period: Period) {
  if (period.kind === "custom") {
    const sameYear = period.from.getFullYear() === period.to.getFullYear()
    return `${format(period.from, sameYear ? "d MMM" : "d MMM yyyy")} to ${format(period.to, "d MMM yyyy")}`
  }
  const { from } = periodRange(period)
  if (period.kind === "year") return period.key
  if (period.kind === "quarter") return `Q${period.key.slice(6)} ${from.getFullYear()}`
  return format(from, "MMMM yyyy")
}

// The period one step before or after: the next month, quarter or year, or a
// custom range moved by its own length.
function stepPeriod(period: Period, direction: -1 | 1): Period {
  if (period.kind === "custom") {
    const days = (differenceInCalendarDays(period.to, period.from) + 1) * direction
    return { kind: "custom", from: addDays(period.from, days), to: addDays(period.to, days) }
  }
  const { from } = periodRange(period)
  const span = period.kind === "year" ? 12 : period.kind === "quarter" ? 3 : 1
  return { kind: period.kind, key: keyOf(period.kind, addMonths(from, span * direction)) }
}

function within(period: Period, bounds?: { from: Date; to: Date }) {
  if (!bounds) return true
  const { from, to } = periodRange(period)
  return to >= startOfDay(bounds.from) && from <= bounds.to
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function samePeriod(a: Period, b: Period) {
  if (a.kind === "custom" || b.kind === "custom") {
    return (
      a.kind === "custom" &&
      b.kind === "custom" &&
      a.from.toDateString() === b.from.toDateString() &&
      a.to.toDateString() === b.to.toDateString()
    )
  }
  return a.kind === b.kind && a.key === b.key
}

function fill(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? "")
}

function PeriodDot({ status }: { status: PeriodStatus }) {
  return (
    <span
      aria-hidden="true"
      data-slot="period-dot"
      className={cn("size-1.5 shrink-0 rounded-full", status === "partial" ? "bg-warning" : "bg-quiet-foreground")}
    />
  )
}

function PeriodCell({
  label,
  status,
  chosen,
  disabled,
  statusLabel,
  onPick,
}: {
  label: string
  status?: PeriodStatus
  chosen: boolean
  disabled: boolean
  statusLabel?: string
  onPick: () => void
}) {
  const off = disabled || status === "none"
  return (
    <button
      type="button"
      data-slot="period-cell"
      aria-pressed={chosen}
      aria-disabled={off || undefined}
      aria-label={statusLabel ? `${label}, ${statusLabel}` : undefined}
      onClick={off ? undefined : onPick}
      className={cn(
        "flex h-7 items-center justify-center gap-1.5 rounded-md text-sm transition-colors duration-quick outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
        chosen ? "bg-primary text-primary-foreground" : !off && "hover:bg-popover-accent",
        !chosen && (disabled ? "text-muted-foreground opacity-50" : status === "none" ? "text-muted-foreground" : "text-foreground"),
        off && "cursor-default"
      )}
    >
      <span>{label}</span>
      {status && !chosen && <PeriodDot status={status} />}
    </button>
  )
}

function PeriodPicker({
  value,
  defaultValue,
  onValueChange,
  bounds,
  status,
  kinds = ["month", "quarter", "year", "custom"],
  presets,
  labels: labelsSet,
  className,
}: {
  value?: Period
  defaultValue?: Period
  onValueChange?: (period: Period) => void
  // The first and last day the data covers.
  bounds?: { from: Date; to: Date }
  // Marks a month, quarter or year: partial, or none (no data, not pickable).
  status?: (period: Period) => PeriodStatus | undefined
  // The views offered, in this order; four unless set.
  kinds?: (PeriodKind | "custom")[]
  // Ranges beside Custom's calendar. A function is read only when it opens.
  presets?: PeriodPreset[] | (() => PeriodPreset[])
  labels?: Partial<PeriodPickerLabels>
  className?: string
}) {
  const labels = { ...periodPickerLabels, ...labelsSet }
  const fallback: Period = { kind: "month", key: keyOf("month", bounds?.to ?? new Date()) }
  const [inner, setInner] = React.useState<Period>(defaultValue ?? fallback)
  const period = value ?? inner
  const [open, setOpen] = React.useState(false)
  const [view, setView] = React.useState<PeriodKind | "custom">(period.kind)
  const [year, setYear] = React.useState(periodRange(period).to.getFullYear())
  const [draft, setDraft] = React.useState<DateRange | undefined>()
  const [month, setMonth] = React.useState<Date>(periodRange(period).from)

  function choose(next: Period) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    setOpen(false)
  }

  const previous = stepPeriod(period, -1)
  const next = stepPeriod(period, 1)
  const firstYear = bounds ? bounds.from.getFullYear() : year - 10
  const lastYear = bounds ? bounds.to.getFullYear() : year + 10
  const shownPresets = open && presets ? (typeof presets === "function" ? presets() : presets) : []

  function cell(kind: PeriodKind, key: string, label: string) {
    const candidate: Period = { kind, key }
    const mark = status?.(candidate)
    return (
      <PeriodCell
        key={key}
        label={label}
        status={mark}
        statusLabel={mark ? labels[mark] : undefined}
        chosen={samePeriod(candidate, period)}
        disabled={!within(candidate, bounds)}
        onPick={() => choose(candidate)}
      />
    )
  }

  const yearRow = (
    <div className="flex h-7 items-center justify-between">
      <Button
        variant="ghost"
        size="icon"
        aria-label={labels.previousYear}
        disabled={year <= firstYear}
        onClick={() => setYear(year - 1)}
        className="hover:bg-popover-accent"
      >
        <ChevronLeftIcon />
      </Button>
      <span className="text-sm font-medium">{year}</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label={labels.nextYear}
        disabled={year >= lastYear}
        onClick={() => setYear(year + 1)}
        className="hover:bg-popover-accent"
      >
        <ChevronRightIcon />
      </Button>
    </div>
  )

  const legend = status && (
    <div className="flex h-7 items-center gap-4 border-t pt-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <PeriodDot status="partial" />
        {labels.partial}
      </span>
      <span className="flex items-center gap-1.5">
        <PeriodDot status="none" />
        {labels.none}
      </span>
    </div>
  )

  const years: number[] = []
  for (let each = firstYear; each <= lastYear; each++) years.push(each)

  return (
    <div data-slot="period-picker" className={cn("flex items-center gap-1", className)}>
      <Button
        variant="outline"
        size="icon"
        aria-label={labels.previous}
        disabled={!within(previous, bounds)}
        onClick={() => choose(previous)}
      >
        <ChevronLeftIcon />
      </Button>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (next) {
            const range = periodRange(period)
            setView(period.kind)
            setYear(range.to.getFullYear())
            setDraft(period.kind === "custom" ? { from: period.from, to: period.to } : undefined)
            setMonth(range.from)
          }
        }}
      >
        <PopoverTrigger
          render={<Button variant="outline" />}
          aria-label={fill(labels.period, { period: formatPeriod(period) })}
          // One width for every month, quarter and year (176 fits "September
          // 2026"), so the bar never moves as it steps; only a custom range
          // that needs more grows it. The label sits in the middle: a blank
          // the chevron's width on the left balances the chevron on the right.
          className="min-w-44 gap-2 font-normal"
        >
          <span aria-hidden="true" className="size-4 shrink-0" />
          <span className="flex-1 text-center tabular-nums">{formatPeriod(period)}</span>
          <ChevronDownIcon className="text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent
          align="center"
          aria-label={labels.choose}
          className={cn("gap-2 p-2", view === "custom" ? "w-auto" : "w-64")}
        >
          <SegmentedControl
            size="sm"
            fullWidth
            value={view}
            onValueChange={(next) => setView(next as PeriodKind | "custom")}
            aria-label={labels.choose}
          >
            {kinds.map((kind) => (
              <SegmentedControlItem key={kind} value={kind}>
                {labels[kind]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          {view === "month" && (
            <>
              {yearRow}
              <div className="grid grid-cols-3 gap-1">
                {months.map((name, index) => cell("month", `${year}-${String(index + 1).padStart(2, "0")}`, name))}
              </div>
              {legend}
            </>
          )}
          {view === "quarter" && (
            <>
              {yearRow}
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((quarter) => cell("quarter", `${year}-Q${quarter}`, `Q${quarter}`))}
              </div>
              {legend}
            </>
          )}
          {view === "year" && (
            <>
              <div className="grid grid-cols-3 gap-1">{years.map((each) => cell("year", String(each), String(each)))}</div>
              {legend}
            </>
          )}
          {view === "custom" && (
            <>
              <div className="flex">
                {shownPresets.length > 0 && (
                  <div role="group" aria-label={labels.presets} className="flex w-32 flex-col gap-0.5 pt-1 pr-2">
                    {shownPresets.map((preset) => (
                      <Button
                        key={preset.label}
                        variant="ghost"
                        aria-pressed={
                          draft?.from?.toDateString() === preset.from.toDateString() &&
                          draft?.to?.toDateString() === preset.to.toDateString()
                        }
                        className="justify-start font-normal hover:bg-popover-accent aria-pressed:bg-selected"
                        onClick={() => {
                          setDraft({ from: preset.from, to: preset.to })
                          setMonth(startOfMonth(preset.from))
                        }}
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                )}
                <Calendar
                  mode="range"
                  month={month}
                  onMonthChange={setMonth}
                  selected={draft}
                  onSelect={setDraft}
                  disabled={bounds ? [{ before: bounds.from }, { after: bounds.to }] : undefined}
                  className="p-0"
                />
              </div>
              <div className="flex justify-end border-t pt-2">
                <Button
                  disabled={!draft?.from || !draft.to}
                  onClick={() => {
                    if (draft?.from && draft.to) choose({ kind: "custom", from: draft.from, to: draft.to })
                  }}
                >
                  {labels.apply}
                </Button>
              </div>
            </>
          )}
        </PopoverContent>
      </Popover>
      <Button
        variant="outline"
        size="icon"
        aria-label={labels.next}
        disabled={!within(next, bounds)}
        onClick={() => choose(next)}
      >
        <ChevronRightIcon />
      </Button>
    </div>
  )
}

export { PeriodPicker, periodPickerLabels, periodRange, formatPeriod }
export type { Period, PeriodKind, PeriodPreset, PeriodStatus, PeriodPickerLabels }
