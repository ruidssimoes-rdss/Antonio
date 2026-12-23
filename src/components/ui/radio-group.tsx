"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"
import * as React from "react"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-mark-edge outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-mark-edge after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:after:-inset-y-3 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:data-checked:border-destructive dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

// The card look: each choice a bordered row, corners 6, padding
// 12, the dot then a title (13 at 500) over a description (13, muted). The
// whole row picks it. It takes the page's muted hover; the checked row sits
// on the selected fill. An invalid choice (aria-invalid) draws its edge in
// the destructive red. Put them in a RadioGroup, as RadioGroupItem.
function RadioGroupCard({
  title,
  description,
  className,
  ...props
}: RadioPrimitive.Root.Props & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <label
      data-slot="radio-group-card"
      className={cn(
        "flex w-full cursor-pointer items-start gap-3 rounded-lg border border-border p-3 transition-colors duration-quick ease-even motion-reduce:transition-none not-has-data-checked:hover:bg-accent has-data-checked:bg-selected has-aria-invalid:border-destructive has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        className
      )}
    >
      <RadioGroupItem className="mt-px" {...props} />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{title}</span>
        {description && <span className="text-sm text-muted-foreground">{description}</span>}
      </span>
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioGroupCard }
