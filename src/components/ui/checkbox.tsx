"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import * as React from "react"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "@/components/icons"

const checkboxLook =
  "peer group/checkbox relative flex size-4 shrink-0 items-center justify-center rounded-sm border border-mark-edge transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-mark-edge after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:-inset-y-3 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:data-checked:border-destructive dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary"

// look "round" (added): a circle, 22 across, for a list of things to do on a
// sheet or in a hand.
const round = "size-5.5 rounded-full"

function Checkbox({ className, look, ...props }: CheckboxPrimitive.Root.Props & { look?: "round" }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        checkboxLook,
        look === "round" && round,
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        {/* Some of a set picked: a minus on the same fill. */}
        <CheckIcon className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

// CheckboxMark: the box alone, drawn the same, for a row that is itself the
// checkbox (role="checkbox" on the row, aria-checked there). It is hidden
// from screen readers and takes no focus; the row carries both.
function CheckboxMark({
  checked = false,
  indeterminate = false,
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { checked?: boolean; indeterminate?: boolean; disabled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-slot="checkbox-mark"
      data-checked={checked && !indeterminate ? "" : undefined}
      data-unchecked={!checked && !indeterminate ? "" : undefined}
      data-indeterminate={indeterminate ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(checkboxLook, "after:hidden", className)}
      {...props}
    >
      {(checked || indeterminate) && (
        <span className="grid place-content-center text-current [&>svg]:size-3.5">
          {indeterminate ? <MinusIcon /> : <CheckIcon />}
        </span>
      )}
    </span>
  )
}

export { Checkbox, CheckboxMark }
