"use client"

import * as React from "react"
import { cn } from "cn"

import { PlusIcon, XIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Filter Bar: the filters on a list as removable chips, an Add filter
// button that opens a Popover of choices, and Clear all once anything is on.
// The bar is a labelled group; each chip's remove button names its filter.
// Beside other controls in a wrapping row it never folds into a column: it
// keeps its chips on one line and drops below them whole when there is no
// room, wrapping its chips only when a full line cannot hold them.

function FilterBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="filter-bar"
      className={cn("flex min-h-7 min-w-fit flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

// A chip: "Status: Built" on a secondary Badge, with a small remove button.
function FilterChip({
  field,
  value,
  onRemove,
  className,
}: {
  field: string
  value: string
  onRemove: () => void
  className?: string
}) {
  return (
    <Badge variant="secondary" data-slot="filter-chip" className={cn("h-6 gap-1 pr-0.5 pl-2 text-xs font-normal", className)}>
      <span className="text-muted-foreground">{field}:</span>
      <span className="font-medium">{value}</span>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label={`Remove filter ${field} ${value}`}
        onClick={onRemove}
        className="size-5 rounded-full text-muted-foreground hover:bg-tint-secondary hover:text-foreground"
      >
        <XIcon />
      </Button>
    </Badge>
  )
}

// Add filter: an outline button that opens the choices in a Popover.
function FilterAdd({
  children,
  open,
  onOpenChange,
  triggerRef,
}: {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  triggerRef?: React.Ref<HTMLButtonElement>
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        ref={triggerRef}
        render={<Button variant="outline" size="sm" className="h-6 border-dashed" />}
      >
        <PlusIcon data-icon="inline-start" />
        Add filter
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 gap-3 p-2">
        {children}
      </PopoverContent>
    </Popover>
  )
}

// One set of choices inside Add filter: a small heading and its values as
// pressed or unpressed buttons.
function FilterOptions({
  field,
  options,
  selected,
  onToggle,
}: {
  field: string
  options: string[]
  selected: string[]
  onToggle: (value: string) => void
}) {
  const id = React.useId()
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-0.5">
      <p id={id} className="px-2 pb-1 text-xs text-muted-foreground">
        {field}
      </p>
      {options.map((option) => {
        const on = selected.includes(option)
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(option)}
            className="flex h-7 items-center rounded-md px-2 text-left text-sm transition-colors duration-quick outline-none hover:bg-popover-accent aria-pressed:bg-popover-selected aria-pressed:font-medium"
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

function FilterClear({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button variant="ghost" size="sm" className={cn("h-6 text-muted-foreground", className)} {...props}>
      Clear all
    </Button>
  )
}

export { FilterBar, FilterChip, FilterAdd, FilterOptions, FilterClear }
