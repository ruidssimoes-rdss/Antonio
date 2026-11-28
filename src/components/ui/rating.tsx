"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { StarIcon } from "@/components/icons"

// Five marks on a Base UI radio group: arrow keys move the rating, hovering
// previews it. Read only shows any value, halves included, as an image with a
// text label. Marks are stars: filled in the text colour when on, an outline
// in the control edge when off.

const marks = [1, 2, 3, 4, 5]

function Star({ fill, preview }: { fill: number; preview?: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-4">
      <StarIcon className="absolute inset-0 size-4 text-control-edge" />
      <span style={{ width: `${fill * 100}%` }} className="absolute inset-y-0 left-0 overflow-hidden">
        <StarIcon
          fill="currentColor"
          className={cn(
            "size-4 max-w-none transition-colors duration-quick motion-reduce:transition-none",
            preview ? "text-muted-foreground" : "text-foreground"
          )}
        />
      </span>
    </span>
  )
}

function Rating({
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  "aria-label": ariaLabel = "Rating",
}: {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  disabled?: boolean
  className?: string
  "aria-label"?: string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? 0)
  const current = value === undefined ? inner : value
  const [hover, setHover] = React.useState<number | null>(null)
  const shown = hover ?? current

  return (
    <RadioGroupPrimitive
      data-slot="rating"
      aria-label={ariaLabel}
      disabled={disabled}
      value={current ? String(current) : ""}
      onValueChange={(next) => {
        const n = Number(next)
        if (value === undefined) setInner(n)
        onValueChange?.(n)
      }}
      onPointerLeave={() => setHover(null)}
      className={cn("flex w-fit items-center data-disabled:opacity-50", className)}
    >
      {marks.map((mark) => (
        <RadioPrimitive.Root
          key={mark}
          value={String(mark)}
          aria-label={`${mark} of 5`}
          onPointerEnter={() => setHover(mark)}
          className="flex size-7 items-center justify-center rounded-md outline-none"
        >
          <Star fill={mark <= shown ? 1 : 0} preview={hover !== null && mark <= hover && mark > current} />
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  )
}

// Read only, any value from 0 to 5; halves fill half a dot.
function RatingDisplay({ value, className }: { value: number; className?: string }) {
  const rounded = Math.round(value * 2) / 2
  return (
    <span
      role="img"
      data-slot="rating-display"
      aria-label={`${rounded} out of 5`}
      className={cn("flex w-fit items-center gap-2", className)}
    >
      {marks.map((mark) => (
        <Star key={mark} fill={Math.max(0, Math.min(1, rounded - (mark - 1)))} />
      ))}
    </span>
  )
}

export { Rating, RatingDisplay }
