"use client"

import * as React from "react"

import { Slider, type SliderProps } from "@/components/ui/slider"

// Slider with two thumbs: the same spring, ruler ticks and value tags as
// Slider. `minGap` keeps the thumbs at least that far apart; a thumb pushed
// into the gap moves the other one along, by pointer and by keyboard alike.

type RangeSliderProps = Omit<SliderProps, "value" | "defaultValue" | "onValueChange"> & {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  minGap?: number
}

function RangeSlider({
  value,
  defaultValue,
  onValueChange,
  minGap = 0,
  step = 1,
  onKeyDownCapture,
  ...props
}: RangeSliderProps) {
  const min = props.min ?? 0
  const max = props.max ?? 100
  const [inner, setInner] = React.useState<[number, number]>(defaultValue ?? [min, max])
  const current = value ?? inner
  const steps = Math.ceil(minGap / step)
  const gap = steps * step

  const change = (next: [number, number]) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <Slider
      data-slot="range-slider"
      value={current}
      step={step}
      minStepsBetweenValues={steps}
      onValueChange={(next) => {
        if (Array.isArray(next)) change([next[0], next[1]])
      }}
      // Keys stop at the gap on their own; here a key that would cross it
      // pushes the other thumb along, as a drag does.
      onKeyDownCapture={(event) => {
        onKeyDownCapture?.(event)
        if (event.defaultPrevented || props.disabled || gap <= 0) return
        const thumbs = [...event.currentTarget.querySelectorAll("[data-slot=slider-thumb]")]
        const index = thumbs.findIndex((thumb) => thumb.contains(event.target as Node))
        if (index < 0) return
        const large = props.largeStep ?? 10
        const delta =
          event.key === "ArrowRight" || event.key === "ArrowUp"
            ? event.shiftKey ? large : step
            : event.key === "ArrowLeft" || event.key === "ArrowDown"
              ? event.shiftKey ? -large : -step
              : event.key === "PageUp"
                ? large
                : event.key === "PageDown"
                  ? -large
                  : event.key === "End"
                    ? max - current[index]
                    : event.key === "Home"
                      ? min - current[index]
                      : 0
        const [low, high] = current
        let next: [number, number] | null = null
        if (index === 0 && delta > 0 && low + delta > high - gap) {
          const moved = Math.min(low + delta, max - gap)
          next = [moved, Math.max(high, moved + gap)]
        } else if (index === 1 && delta < 0 && high + delta < low + gap) {
          const moved = Math.max(high + delta, min + gap)
          next = [Math.min(low, moved - gap), moved]
        }
        if (!next) return
        event.preventDefault()
        event.stopPropagation()
        if (next[0] !== low || next[1] !== high) change(next)
      }}
      {...props}
    />
  )
}

export { RangeSlider }
export type { RangeSliderProps }
