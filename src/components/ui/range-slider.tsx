"use client"

import { Slider, type SliderProps } from "@/components/ui/slider"

// Slider with two thumbs: the same spring, ruler ticks and value tags as
// Slider. `minGap` keeps the thumbs at least that far apart; a thumb pushed
// into the gap moves the other one along.

type RangeSliderProps = Omit<SliderProps, "value" | "defaultValue" | "onValueChange"> & {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  minGap?: number
}

function RangeSlider({ value, defaultValue, onValueChange, minGap = 0, step = 1, ...props }: RangeSliderProps) {
  return (
    <Slider
      data-slot="range-slider"
      value={value}
      defaultValue={defaultValue ?? [props.min ?? 0, props.max ?? 100]}
      step={step}
      minStepsBetweenValues={Math.ceil(minGap / step)}
      onValueChange={(next) => {
        if (Array.isArray(next)) onValueChange?.([next[0], next[1]])
      }}
      {...props}
    />
  )
}

export { RangeSlider }
export type { RangeSliderProps }
