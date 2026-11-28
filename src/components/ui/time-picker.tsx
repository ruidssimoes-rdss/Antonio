"use client"

import * as React from "react"
import { cn } from "cn"

import { ClockIcon } from "@/components/icons"
import { DatePicker } from "@/components/ui/date-picker"
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group"

// A time field in Input Group: hour and minute segments (and AM or PM on a
// 12 hour clock), each a spinbutton. Arrow Up and Down step a segment, Left
// and Right move between them, digits type a value, Backspace clears it.
// Typing is the only input. `step` is in minutes (1, 5, 10, 15, 30 or 60,
// 15 by default): Arrow Up and Down on the minutes move the whole time by the
// step, and a typed time rounds to the nearest step when the field loses
// focus. The value is "HH:mm" in 24 hour time, or "" while a segment is empty.

type Parts = { h: number | null; m: number | null }
type SegmentName = "hours" | "minutes" | "period"
type TimeStep = 1 | 5 | 10 | 15 | 30 | 60

const day = 24 * 60

function parse(value: string | undefined): Parts {
  const match = value?.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return { h: null, m: null }
  return { h: Math.min(23, Number(match[1])), m: Math.min(59, Number(match[2])) }
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

function serialise({ h, m }: Parts) {
  return h === null || m === null ? "" : `${pad(h)}:${pad(m)}`
}

function TimePicker({
  value,
  defaultValue,
  onValueChange,
  hourCycle = 24,
  step = 15,
  invalid,
  disabled,
  name,
  id,
  className,
  "aria-label": ariaLabel = "Time",
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  hourCycle?: 12 | 24
  step?: TimeStep
  invalid?: boolean
  disabled?: boolean
  name?: string
  id?: string
  className?: string
  "aria-label"?: string
}) {
  const [inner, setInner] = React.useState<Parts>(() => parse(defaultValue))
  const parts = value === undefined ? inner : parse(value)
  const { h, m } = parts
  const twelve = hourCycle === 12
  const isInvalid = invalid

  const typed = React.useRef<{ segment: SegmentName | null; digits: string }>({ segment: null, digits: "" })

  function commit(next: Parts) {
    if (value === undefined) setInner(next)
    onValueChange?.(serialise(next))
  }

  // Segments are found from the one that has focus, in DOM order.
  function focusSegment(from: HTMLElement, by: number) {
    const all = Array.from(
      from.closest("[data-slot=input-group]")?.querySelectorAll<HTMLElement>("[data-slot=time-segment]") ?? []
    )
    all[all.indexOf(from) + by]?.focus()
  }

  function stepHours(by: 1 | -1) {
    if (h === null) return twelve ? 0 : by > 0 ? 0 : 23
    if (!twelve) return (h + by + 24) % 24
    const pm = h >= 12 ? 12 : 0
    return pm + (((h % 12) + by + 12) % 12)
  }

  // Moves the time to the next or previous step, carrying into the hour.
  function stepTime(by: 1 | -1): Parts {
    if (m === null) return { ...parts, m: by > 0 ? 0 : (60 - step) % 60 }
    const total = (h ?? 0) * 60 + m
    const next = by > 0 ? (Math.floor(total / step) + 1) * step : Math.ceil(total / step) * step - step
    const wrapped = (next + day) % day
    return { h: h === null ? null : Math.floor(wrapped / 60), m: wrapped % 60 }
  }

  // Leaving the field rounds a complete time to the nearest step.
  function roundToStep() {
    if (h === null || m === null) return
    const total = (Math.round((h * 60 + m) / step) * step) % day
    if (total !== h * 60 + m) commit({ h: Math.floor(total / 60), m: total % 60 })
  }

  function typeDigit(segment: "hours" | "minutes", digit: number, from: HTMLElement) {
    const buffer = typed.current.segment === segment ? typed.current.digits : ""
    const combined = Number(buffer + digit)
    if (segment === "hours") {
      const top = twelve ? 12 : 23
      const pm = twelve && h !== null && h >= 12
      const toHours = (shown: number) => (twelve ? (shown % 12) + (pm ? 12 : 0) : shown)
      if (buffer && combined <= top && !(twelve && combined === 0)) {
        commit({ ...parts, h: toHours(combined) })
        typed.current = { segment: null, digits: "" }
        focusSegment(from, 1)
      } else if (digit * 10 > top) {
        if (twelve && digit === 0) return
        commit({ ...parts, h: toHours(digit) })
        typed.current = { segment: null, digits: "" }
        focusSegment(from, 1)
      } else {
        if (!(twelve && digit === 0)) commit({ ...parts, h: toHours(digit) })
        typed.current = { segment, digits: String(digit) }
      }
      return
    }
    if (buffer && combined <= 59) {
      commit({ ...parts, m: combined })
      typed.current = { segment: null, digits: "" }
      if (twelve) focusSegment(from, 1)
    } else if (digit > 5) {
      commit({ ...parts, m: digit })
      typed.current = { segment: null, digits: "" }
      if (twelve) focusSegment(from, 1)
    } else {
      commit({ ...parts, m: digit })
      typed.current = { segment, digits: String(digit) }
    }
  }

  function onKeyDown(segment: SegmentName, event: React.KeyboardEvent<HTMLSpanElement>) {
    if (disabled) return
    const key = event.key
    const from = event.currentTarget
    let handled = true
    if (key === "ArrowLeft") focusSegment(from, -1)
    else if (key === "ArrowRight") focusSegment(from, 1)
    else if (key === "ArrowUp" || key === "ArrowDown") {
      const by = key === "ArrowUp" ? 1 : -1
      typed.current = { segment: null, digits: "" }
      if (segment === "hours") commit({ ...parts, h: stepHours(by) })
      else if (segment === "minutes") commit(stepTime(by))
      else commit({ ...parts, h: h === null ? 12 : (h + 12) % 24 })
    } else if (key === "Backspace" || key === "Delete") {
      typed.current = { segment: null, digits: "" }
      if (segment === "hours") commit({ ...parts, h: null })
      if (segment === "minutes") commit({ ...parts, m: null })
    } else if (/^\d$/.test(key) && segment !== "period") {
      typeDigit(segment, Number(key), from)
    } else if (segment === "period" && /^[ap]$/i.test(key)) {
      const pm = key.toLowerCase() === "p"
      const base = h === null ? 0 : h % 12
      commit({ ...parts, h: base + (pm ? 12 : 0) })
    } else handled = false
    if (handled) event.preventDefault()
  }

  const shownHours = h === null ? "--" : twelve ? pad(h % 12 || 12) : pad(h)
  const segmentClass =
    "rounded-sm px-0.5 tabular-nums outline-none focus:bg-selected data-placeholder:text-muted-foreground aria-disabled:pointer-events-none"

  const segment = {
    role: "spinbutton",
    tabIndex: disabled ? -1 : 0,
    "aria-disabled": disabled || undefined,
    "aria-invalid": isInvalid || undefined,
    "data-slot": "time-segment",
    className: segmentClass,
    onBlur: () => {
      typed.current = { segment: null, digits: "" }
    },
  }

  return (
    <InputGroup
      id={id}
      aria-label={ariaLabel}
      data-disabled={disabled ? "true" : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) roundToStep()
      }}
      onMouseDown={(event) => {
        if ((event.target as HTMLElement).closest("[data-slot=time-segment]") || disabled) return
        event.preventDefault()
        event.currentTarget.querySelector<HTMLElement>("[data-slot=time-segment]")?.focus()
      }}
      className={cn(
        "w-fit pr-2.5 has-[[data-slot=time-segment]:focus]:border-ring has-[[data-slot=time-segment]:focus]:ring-3 has-[[data-slot=time-segment]:focus]:ring-ring/50",
        disabled && "opacity-50",
        className
      )}
    >
      <InputGroupAddon>
        <ClockIcon />
      </InputGroupAddon>
      <div className="flex items-center pl-1.5 text-sm">
        <span
          {...segment}
            onKeyDown={(event) => onKeyDown("hours", event)}
          aria-label="Hours"
          aria-valuemin={twelve ? 1 : 0}
          aria-valuemax={twelve ? 12 : 23}
          aria-valuenow={h === null ? undefined : twelve ? h % 12 || 12 : h}
          aria-valuetext={h === null ? "Empty" : shownHours}
          data-placeholder={h === null || undefined}
        >
          {shownHours}
        </span>
        <span aria-hidden="true" className="text-muted-foreground">:</span>
        <span
          {...segment}
            onKeyDown={(event) => onKeyDown("minutes", event)}
          aria-label="Minutes"
          aria-valuemin={0}
          aria-valuemax={59}
          aria-valuenow={m ?? undefined}
          aria-valuetext={m === null ? "Empty" : pad(m)}
          data-placeholder={m === null || undefined}
        >
          {m === null ? "--" : pad(m)}
        </span>
        {twelve && (
          <span
            {...segment}
            onKeyDown={(event) => onKeyDown("period", event)}
            aria-label="AM or PM"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={h === null ? undefined : h >= 12 ? 1 : 0}
            aria-valuetext={h === null ? "AM" : h >= 12 ? "PM" : "AM"}
            data-placeholder={h === null || undefined}
            className={cn(segmentClass, "ml-1")}
          >
            {h !== null && h >= 12 ? "PM" : "AM"}
          </span>
        )}
      </div>
      {name && <input type="hidden" name={name} value={serialise(parts)} />}
    </InputGroup>
  )
}

// Date Picker and Time Picker side by side, one value each.
function DateTimePicker({
  date,
  defaultDate,
  onDateChange,
  time,
  defaultTime,
  onTimeChange,
  hourCycle,
  step,
  disabledDays,
  className,
  "aria-label": ariaLabel = "Date and time",
}: {
  date?: Date | null
  defaultDate?: Date
  onDateChange?: (date: Date | undefined) => void
  time?: string
  defaultTime?: string
  onTimeChange?: (value: string) => void
  hourCycle?: 12 | 24
  step?: TimeStep
  disabledDays?: React.ComponentProps<typeof DatePicker>["disabledDays"]
  className?: string
  "aria-label"?: string
}) {
  return (
    <div role="group" aria-label={ariaLabel} className={cn("flex items-center gap-2", className)}>
      <DatePicker
        aria-label="Date"
        value={date}
        defaultValue={defaultDate}
        onValueChange={onDateChange}
        disabledDays={disabledDays}
        className="w-44"
      />
      <TimePicker
        value={time}
        defaultValue={defaultTime}
        onValueChange={onTimeChange}
        hourCycle={hourCycle}
        step={step}
      />
    </div>
  )
}

export { TimePicker, DateTimePicker }
