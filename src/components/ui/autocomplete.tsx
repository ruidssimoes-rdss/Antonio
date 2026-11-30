"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { cn } from "cn"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { MenuGlide, useMenuGlide } from "@/components/ui/dropdown-menu"
import { growFromTrigger } from "@/components/ui/use-genie"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { useStageTheme } from "@/components/ui/stage-theme"

// Base UI Autocomplete: a text field whose suggestions filter as it is typed
// in. The text stays as typed; a suggestion only fills it in. The list sits on
// the same paper as Combobox. AutocompleteHighlight marks the matched part.

const Autocomplete = AutocompletePrimitive.Root

function AutocompleteInput({
  className,
  children,
  disabled,
  ...props
}: AutocompletePrimitive.Input.Props & { children?: React.ReactNode }) {
  return (
    <InputGroup className={cn("w-80", className)} data-disabled={disabled ? "true" : undefined}>
      {children && <InputGroupAddon>{children}</InputGroupAddon>}
      <AutocompletePrimitive.Input render={<InputGroupInput disabled={disabled} />} {...props} />
    </InputGroup>
  )
}

function AutocompleteContent({
  className,
  sideOffset = 6,
  align = "start",
  ...props
}: AutocompletePrimitive.Popup.Props &
  Pick<AutocompletePrimitive.Positioner.Props, "sideOffset" | "align">) {
  // Grows from its field (growFromTrigger in use-genie.ts).
  const reducedScope = useReducedMotionAttribute()
  const stage = useStageTheme()
  return (
    <AutocompletePrimitive.Portal className={stage}>
      <AutocompletePrimitive.Positioner sideOffset={sideOffset} align={align} className="isolate z-50">
        <AutocompletePrimitive.Popup
          {...reducedScope}
          data-slot="autocomplete-content"
          className={cn(
            "group/autocomplete-content max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) overflow-hidden rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-paper",
            growFromTrigger,
            className
          )}
          {...props}
        />
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  )
}

// The list scrolls inside a box that also holds the menus' one gliding
// highlight (António's fluid hover), so the highlight scrolls with the rows.
function AutocompleteList({ className, ...props }: AutocompletePrimitive.List.Props) {
  const glide = useMenuGlide<HTMLDivElement>()
  return (
    <div
      ref={glide}
      className="no-scrollbar relative max-h-[min(--spacing(72),var(--available-height))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 has-data-empty:p-0"
    >
      <MenuGlide />
      <AutocompletePrimitive.List data-slot="autocomplete-list" className={className} {...props} />
    </div>
  )
}

function AutocompleteItem({ className, ...props }: AutocompletePrimitive.Item.Props) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      className={cn(
        "relative flex h-(--size-row) w-full cursor-default items-center gap-2.5 rounded-md px-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteEmpty({ className, ...props }: AutocompletePrimitive.Empty.Props) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      className={cn("px-3 py-2 text-sm text-muted-foreground empty:hidden", className)}
      {...props}
    />
  )
}

// The matched part of a suggestion in weight 500, the rest in muted text.
function AutocompleteHighlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  const at = q ? text.toLocaleLowerCase().indexOf(q.toLocaleLowerCase()) : -1
  if (at < 0) return <span>{text}</span>
  return (
    <span className="truncate text-muted-foreground">
      {text.slice(0, at)}
      <mark className="bg-transparent font-medium text-foreground">{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </span>
  )
}

export {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteEmpty,
  AutocompleteHighlight,
}
