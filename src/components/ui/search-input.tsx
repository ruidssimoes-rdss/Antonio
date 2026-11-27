"use client"

import * as React from "react"
import { cn } from "cn"

import { SearchIcon, XIcon } from "@/components/icons"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"

// An Input Group for search: a search icon, a clear button once there is text
// (Escape clears too), a spinner while results load, and an optional
// shortcut key cap while the field is empty.

function SearchInput({
  className,
  value,
  defaultValue,
  onValueChange,
  loading = false,
  shortcut,
  disabled,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  loading?: boolean
  shortcut?: string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const text = value === undefined ? inner : value
  const input = React.useRef<HTMLInputElement>(null)

  function set(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <InputGroup
      data-slot="search-input"
      data-disabled={disabled ? "true" : undefined}
      className={cn("w-80", className)}
    >
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        ref={input}
        type="search"
        role="searchbox"
        autoComplete="off"
        value={text}
        disabled={disabled}
        aria-busy={loading || undefined}
        onChange={(event) => set(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && text) {
            event.preventDefault()
            set("")
          }
          onKeyDown?.(event)
        }}
        className="[&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      {(loading || text || shortcut) && (
        <InputGroupAddon align="inline-end">
          {loading && <Spinner aria-label="Loading results" />}
          {text && !loading && (
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear search"
              disabled={disabled}
              onClick={() => {
                set("")
                input.current?.focus()
              }}
            >
              <XIcon />
            </InputGroupButton>
          )}
          {!text && !loading && shortcut && <Kbd>{shortcut}</Kbd>}
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}

export { SearchInput }
