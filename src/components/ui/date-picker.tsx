"use client"

import * as React from "react"
import { format } from "date-fns"
import type { DateRange, Matcher } from "react-day-picker"
import { cn } from "cn"

import { DatePickerIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useIsMobile } from "@/hooks/use-mobile"

// shadcn's Date Picker recipe: a Popover holding the Calendar, opened by a
// field-shaped button. With a label, the label sits inside the field, as in
// Input Group's label inside. Presets sit in a column left of the calendar.

type DatePreset = { label: string; date: Date }
type DateRangePreset = { label: string; range: DateRange }

// Presets can be a function, read only when the picker opens, so presets
// like Today never run at build time.
function resolve<T>(presets: T[] | (() => T[])) {
  return typeof presets === "function" ? presets() : presets
}

type PickerBaseProps = {
  label?: string
  placeholder?: string
  disabled?: boolean
  invalid?: boolean
  disabledDays?: Matcher | Matcher[]
  id?: string
  // Sends the choice with a form (added), as yyyy-MM-dd. A range sends two:
  // the name with -from and with -to.
  name?: string
  className?: string
  "aria-label"?: string
  // What else describes it (added): a hint, or the error under it.
  "aria-describedby"?: string
}

// The value a form sends: the picker's button is not a field, so without this
// a form leaves the date out and says nothing.
function DateValue({ name, date, disabled }: { name?: string; date: Date | undefined; disabled?: boolean }) {
  return name ? <input type="hidden" name={name} value={date ? format(date, "yyyy-MM-dd") : ""} disabled={disabled} /> : null
}

const dayFormat = "EEE d MMM yyyy"

// Opening moves focus to the chosen day, else today, else the first day that
// can be picked, so arrow keys work at once.
function dayToFocus(popup: HTMLElement | null) {
  if (!popup) return null
  return (
    popup.querySelector<HTMLElement>("[data-selected] button:not([disabled])") ??
    popup.querySelector<HTMLElement>("[data-today] button:not([disabled])") ??
    popup.querySelector<HTMLElement>("[data-day] button:not([disabled]), td button:not([disabled])")
  )
}

function sameDay(a: Date | undefined, b: Date | undefined) {
  return !!a && !!b && a.toDateString() === b.toDateString()
}

function formatRange(range: DateRange | undefined) {
  if (!range?.from) return undefined
  if (!range.to) return format(range.from, "d MMM yyyy")
  const sameYear = range.from.getFullYear() === range.to.getFullYear()
  return `${format(range.from, sameYear ? "d MMM" : "d MMM yyyy")} to ${format(range.to, "d MMM yyyy")}`
}

function DatePickerTrigger({
  label,
  placeholder,
  text,
  invalid,
  disabled,
  id,
  className,
  "aria-label": ariaLabel,
  "aria-describedby": describedBy,
}: Omit<PickerBaseProps, "disabledDays" | "name"> & { text?: string }) {
  const shown = (
    <span className={cn("min-w-0 flex-1 truncate", !text && "text-muted-foreground")}>
      {text ?? placeholder}
    </span>
  )
  return (
    <PopoverTrigger
      id={id}
      disabled={disabled}
      aria-label={ariaLabel && (text ? `${ariaLabel}, ${text}` : ariaLabel)}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      data-slot="date-picker-trigger"
      className={cn(
        "flex w-full min-w-0 items-center gap-2 rounded-lg border border-input bg-transparent text-left text-sm max-md:pointer-coarse:text-base transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 data-popup-open:border-field-focus data-popup-open:ring-3 data-popup-open:ring-halo aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
        label ? "h-auto flex-col items-stretch gap-2.5 p-2.5" : "h-(--size-control) px-2.5",
        className
      )}
    >
      {label ? (
        <>
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
          <span className="flex items-center gap-2">
            {shown}
            <DatePickerIcon />
          </span>
        </>
      ) : (
        <>
          <DatePickerIcon />
          {shown}
        </>
      )}
    </PopoverTrigger>
  )
}

function DatePickerPresets({ children }: { children: React.ReactNode }) {
  return (
    <div role="group" aria-label="Presets" className="flex w-32 flex-col gap-0.5 p-2 pr-0">
      {children}
    </div>
  )
}

function DatePickerPreset({ active, ...props }: React.ComponentProps<typeof Button> & { active: boolean }) {
  return (
    <Button
      variant="ghost"
      aria-pressed={active}
      className="justify-start font-normal aria-pressed:bg-selected"
      {...props}
    />
  )
}

function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  presets,
  disabledDays,
  defaultMonth,
  name,
  ...trigger
}: PickerBaseProps & {
  value?: Date | null
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  presets?: DatePreset[] | (() => DatePreset[])
  defaultMonth?: Date
}) {
  const [inner, setInner] = React.useState<Date | undefined>(defaultValue)
  const date = value === undefined ? inner : (value ?? undefined)
  const [open, setOpen] = React.useState(false)
  const popup = React.useRef<HTMLDivElement>(null)
  const [month, setMonth] = React.useState<Date | undefined>(date ?? defaultMonth)

  function pick(next: Date | undefined) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    if (next) setOpen(false)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setMonth(date ?? defaultMonth)
      }}
    >
      <DatePickerTrigger {...trigger} placeholder={placeholder} text={date ? format(date, dayFormat) : undefined} />
      <DateValue name={name} date={date} disabled={trigger.disabled} />
      <PopoverContent ref={popup} initialFocus={() => dayToFocus(popup.current)} align="start" className="w-auto flex-row gap-0 p-0">
        {presets && open && (
          <DatePickerPresets>
            {resolve(presets).map((preset) => (
              <DatePickerPreset key={preset.label} active={sameDay(preset.date, date)} onClick={() => pick(preset.date)}>
                {preset.label}
              </DatePickerPreset>
            ))}
          </DatePickerPresets>
        )}
        <Calendar
          mode="single"
          required
          month={month}
          onMonthChange={setMonth}
          selected={date}
          onSelect={pick}
          disabled={disabledDays}
        />
      </PopoverContent>
    </Popover>
  )
}

function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick dates",
  presets,
  disabledDays,
  defaultMonth,
  name,
  ...trigger
}: PickerBaseProps & {
  value?: DateRange | null
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  presets?: DateRangePreset[] | (() => DateRangePreset[])
  defaultMonth?: Date
}) {
  const [inner, setInner] = React.useState<DateRange | undefined>(defaultValue)
  const range = value === undefined ? inner : (value ?? undefined)
  // Two months stand one over the other on a phone and run off the screen.
  const phone = useIsMobile(640)
  const [open, setOpen] = React.useState(false)
  const popup = React.useRef<HTMLDivElement>(null)
  const [month, setMonth] = React.useState<Date | undefined>(range?.from ?? defaultMonth)

  function pick(next: DateRange | undefined) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setMonth(range?.from ?? defaultMonth)
      }}
    >
      <DatePickerTrigger {...trigger} placeholder={placeholder} text={formatRange(range)} />
      <DateValue name={name && `${name}-from`} date={range?.from} disabled={trigger.disabled} />
      <DateValue name={name && `${name}-to`} date={range?.to} disabled={trigger.disabled} />
      <PopoverContent ref={popup} initialFocus={() => dayToFocus(popup.current)} align="start" className="w-auto flex-row gap-0 p-0">
        {presets && open && (
          <DatePickerPresets>
            {resolve(presets).map((preset) => (
              <DatePickerPreset
                key={preset.label}
                active={sameDay(preset.range.from, range?.from) && sameDay(preset.range.to, range?.to)}
                onClick={() => {
                  pick(preset.range)
                  setMonth(preset.range.from)
                }}
              >
                {preset.label}
              </DatePickerPreset>
            ))}
          </DatePickerPresets>
        )}
        <Calendar
          mode="range"
          numberOfMonths={phone ? 1 : 2}
          month={month}
          onMonthChange={setMonth}
          selected={range}
          onSelect={pick}
          disabled={disabledDays}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
export type { DatePreset, DateRangePreset }
