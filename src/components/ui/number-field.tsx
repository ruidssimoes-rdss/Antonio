"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cn } from "cn"

import { MinusIcon, MoveHorizontalIcon, PlusIcon } from "@/components/icons"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from "@/components/ui/input-group"
import { RollingCounter } from "@/components/ui/rolling-counter"

// Base UI NumberField in an Input Group. Arrow Up and Down step, Shift steps
// by ten, the steppers stop at min and max. Text before or after the number
// (a currency symbol, a percent sign) goes in `prefix` and `suffix`; decimals
// and grouping follow `locale` and `format`.
//
// Scrub (added): with `scrub`, the field's `label` sits inside it at the
// start and is a handle. Drag it sideways to change the value, one step for
// every 2px; hold Shift for ten steps, Alt for a tenth of one. While the
// pointer is over the handle a ruler of ticks shows along the field's foot,
// and while dragging it slides with the value and the number rolls in
// tabular figures (Rolling Counter). The pointer is held and wraps, so a
// long drag never runs out of room. Reduced motion: the number swaps with a
// fade.

type NumberFieldProps = NumberFieldPrimitive.Root.Props & {
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  steppers?: boolean
  invalid?: boolean
  placeholder?: string
  "aria-label"?: string
  // The field's name inside it, at the start (added).
  label?: React.ReactNode
  // Drag the label to change the value (added). Needs `label`.
  scrub?: boolean
}

// Ticks every 6px, a taller one every 30px, in the quiet text colour.
const tick = "linear-gradient(to right, var(--quiet-foreground) 0 1px, transparent 1px)"

function NumberField({
  className,
  prefix,
  suffix,
  steppers = true,
  invalid,
  placeholder,
  label,
  scrub = false,
  "aria-label": ariaLabel,
  onValueChange: onValueChangeProp,
  ...props
}: NumberFieldProps) {
  const step = typeof props.step === "number" ? props.step : 1
  const [own, setOwn] = React.useState<number | null>(props.defaultValue ?? null)
  const value = props.value !== undefined ? props.value : own
  const scrubbing = scrub && Boolean(label)
  // The ruler moves 2px a step, as the pointer does.
  const offset = value === null ? 0 : (-(value / step) * 2) % 30

  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("group/number-field w-40", className)}
      {...(scrubbing ? { largeStep: step * 10, smallStep: step / 10 } : {})}
      {...props}
      onValueChange={(next, details) => {
        setOwn(next)
        onValueChangeProp?.(next, details)
      }}
    >
      <NumberFieldPrimitive.Group
        render={<InputGroup />}
        // A stepper at its limit is disabled; only a disabled field dims the group.
        className="[&:has(button:disabled):not(:has(input:disabled))]:bg-transparent [&:has(button:disabled):not(:has(input:disabled))]:opacity-100 dark:[&:has(button:disabled):not(:has(input:disabled))]:bg-input/30"
      >
        {label && (
          <InputGroupAddon className="pr-0.5">
            {scrubbing ? (
              <NumberFieldPrimitive.ScrubArea
                data-slot="number-field-scrub"
                pixelSensitivity={2}
                teleportDistance={200}
                className="flex h-5 cursor-ew-resize items-center rounded-sm px-0.5 text-sm font-normal text-muted-foreground transition-colors duration-quick ease-even select-none hover:text-foreground group-data-scrubbing/number-field:text-foreground"
              >
                {label}
                <NumberFieldPrimitive.ScrubAreaCursor className="text-foreground [&_svg]:size-4">
                  <MoveHorizontalIcon />
                </NumberFieldPrimitive.ScrubAreaCursor>
              </NumberFieldPrimitive.ScrubArea>
            ) : (
              <span className="text-sm font-normal text-muted-foreground">{label}</span>
            )}
          </InputGroupAddon>
        )}
        {prefix && (
          <InputGroupAddon>
            <InputGroupText>{prefix}</InputGroupText>
          </InputGroupAddon>
        )}
        <span className="relative flex h-full min-w-0 flex-1 items-center">
          <NumberFieldPrimitive.Input
            data-slot="input-group-control"
            aria-label={ariaLabel}
            aria-invalid={invalid || undefined}
            placeholder={placeholder}
            className={cn(
              "h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-sm max-md:pointer-coarse:text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed group-has-[>[data-align=inline-end]]/input-group:pr-1.5 group-has-[>[data-align=inline-start]]/input-group:pl-1.5",
              scrubbing && value !== null && "group-data-scrubbing/number-field:text-transparent"
            )}
          />
          {/* While dragging, the number rolls over the input's own text. */}
          {scrubbing && value !== null && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden items-center px-2.5 text-sm group-has-[>[data-align=inline-start]]/input-group:pl-1.5 group-data-scrubbing/number-field:flex"
            >
              <RollingCounter value={value} locale={props.locale as string | undefined} format={props.format} />
            </span>
          )}
        </span>
        {(suffix || steppers) && (
          <InputGroupAddon align="inline-end" className="gap-0.5 pointer-coarse:gap-3">
            {suffix && <InputGroupText className="mr-1">{suffix}</InputGroupText>}
            {steppers && (
              <>
                <NumberFieldPrimitive.Decrement
                  aria-label="Decrease"
                  render={<InputGroupButton size="icon-xs" />}
                >
                  <MinusIcon />
                </NumberFieldPrimitive.Decrement>
                <NumberFieldPrimitive.Increment
                  aria-label="Increase"
                  render={<InputGroupButton size="icon-xs" />}
                >
                  <PlusIcon />
                </NumberFieldPrimitive.Increment>
              </>
            )}
          </InputGroupAddon>
        )}
        {scrubbing && (
          <span
            aria-hidden="true"
            data-slot="number-field-ruler"
            style={{
              backgroundImage: `${tick}, ${tick}`,
              backgroundSize: "6px 3px, 30px 6px",
              backgroundRepeat: "repeat-x",
              backgroundPosition: `${offset}px 100%, ${offset}px 100%`,
            }}
            className="pointer-events-none absolute inset-x-2 bottom-px h-1.5 opacity-0 transition-opacity duration-quick ease-even group-has-[[data-slot=number-field-scrub]:hover]/input-group:opacity-60 group-data-scrubbing/number-field:opacity-100"
          />
        )}
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberField }
export type { NumberFieldProps }
