"use client"

import * as React from "react"
import { cn } from "cn"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

// Base UI Combobox, multiple, with removable chips. Type and press Enter to
// add a tag; Backspace in the empty field removes the last one. With
// `suggestions`, a list filters as the field is typed in and picks several.
// With `max`, a count shows at the end and adding stops at the limit.

function TagsInput({
  value,
  defaultValue,
  onValueChange,
  suggestions,
  max,
  placeholder = "Add a tag",
  invalid,
  disabled,
  className,
  "aria-label": ariaLabel,
}: {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  suggestions?: string[]
  max?: number
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  className?: string
  "aria-label"?: string
}) {
  const [inner, setInner] = React.useState<string[]>(defaultValue ?? [])
  const tags = value === undefined ? inner : value
  const [query, setQuery] = React.useState("")
  const highlighted = React.useRef<string | undefined>(undefined)
  const anchor = useComboboxAnchor()
  const full = max !== undefined && tags.length >= max

  function set(next: string[]) {
    const capped = max === undefined ? next : next.slice(0, max)
    if (value === undefined) setInner(capped)
    onValueChange?.(capped)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter" || highlighted.current) return
    const tag = query.trim()
    event.preventDefault()
    if (!tag || full) return
    const exists = tags.some((t) => t.toLocaleLowerCase() === tag.toLocaleLowerCase())
    if (!exists) set([...tags, tag])
    setQuery("")
  }

  const items = suggestions ?? []

  return (
    <Combobox
      multiple
      items={items}
      value={tags}
      onValueChange={(next: string[]) => set(next)}
      inputValue={query}
      onInputValueChange={setQuery}
      onItemHighlighted={(item: string | undefined) => {
        highlighted.current = item
      }}
      disabled={disabled}
    >
      <ComboboxChips
        ref={anchor}
        data-slot="tags-input"
        aria-label={ariaLabel}
        className={cn("w-80", disabled && "opacity-50", className)}
      >
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((tag) => (
                <ComboboxChip key={tag} aria-label={tag}>
                  {tag}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label={ariaLabel}
                aria-invalid={invalid || undefined}
                placeholder={full ? "" : values.length ? "" : placeholder}
                readOnly={full}
                onKeyDown={onKeyDown}
                className="h-5 min-w-12 bg-transparent placeholder:text-muted-foreground read-only:min-w-0"
              />
              {max !== undefined && (
                <span className="ml-auto pr-1.5 text-xs text-muted-foreground tabular-nums">
                  {values.length}/{max}
                </span>
              )}
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      {suggestions && !full && (
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No suggestions. Press Enter to add it.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      )}
    </Combobox>
  )
}

export { TagsInput }
