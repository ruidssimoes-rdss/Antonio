"use client"

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cn } from "cn"

import { MinusIcon, PlusIcon } from "@/components/icons"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from "@/components/ui/input-group"

// Base UI NumberField in an Input Group. Arrow Up and Down step, Shift steps
// by ten, the steppers stop at min and max. Text before or after the number
// (a currency symbol, a percent sign) goes in `prefix` and `suffix`; decimals
// and grouping follow `locale` and `format`.

type NumberFieldProps = NumberFieldPrimitive.Root.Props & {
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  steppers?: boolean
  invalid?: boolean
  placeholder?: string
  "aria-label"?: string
}

function NumberField({
  className,
  prefix,
  suffix,
  steppers = true,
  invalid,
  placeholder,
  "aria-label": ariaLabel,
  ...props
}: NumberFieldProps) {
  return (
    <NumberFieldPrimitive.Root data-slot="number-field" className={cn("w-40", className)} {...props}>
      <NumberFieldPrimitive.Group
        render={<InputGroup />}
        // A stepper at its limit is disabled; only a disabled field dims the group.
        className="[&:has(button:disabled):not(:has(input:disabled))]:bg-transparent [&:has(button:disabled):not(:has(input:disabled))]:opacity-100 dark:[&:has(button:disabled):not(:has(input:disabled))]:bg-input/30"
      >
        {prefix && (
          <InputGroupAddon>
            <InputGroupText>{prefix}</InputGroupText>
          </InputGroupAddon>
        )}
        <NumberFieldPrimitive.Input
          data-slot="input-group-control"
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          placeholder={placeholder}
          className="h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-sm tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed group-has-[>[data-align=inline-end]]/input-group:pr-1.5 group-has-[>[data-align=inline-start]]/input-group:pl-1.5"
        />
        {(suffix || steppers) && (
          <InputGroupAddon align="inline-end" className="gap-0.5">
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
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberField }
export type { NumberFieldProps }
