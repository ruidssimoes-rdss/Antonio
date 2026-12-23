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
// expandable: at rest a 28px square with the search icon; a click or focus
// opens it to its full width (150 on the even curve) and the field takes
// focus. Escape or leaving it empty closes it back to the square. Reduced
// motion: no width animation. grow says which way it opens: "start" (the
// default) keeps the square at the end of its line and grows toward the
// start, for a toolbar on the right; "end" keeps it at the start and grows
// toward the end, as a field among fields.
// matches and total: a list search that filters in place shows "12 of 146"
// at the field's end while there is text, so a short list reads as an
// answer, not a broken list. Quiet grey, 12, tabular figures, before the
// clear button.

function SearchInput({
  className,
  value,
  defaultValue,
  onValueChange,
  loading = false,
  shortcut,
  disabled,
  onKeyDown,
  onBlur,
  expandable = false,
  grow = "start",
  matches,
  total,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  loading?: boolean
  shortcut?: string
  expandable?: boolean
  grow?: "start" | "end"
  matches?: number
  total?: number
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const text = value === undefined ? inner : value
  const input = React.useRef<HTMLInputElement>(null)
  const opener = React.useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = React.useState(false)
  // Set while Escape hands focus back to the square, so it stays closed.
  const closing = React.useRef(false)
  const open = !expandable || expanded || Boolean(text)
  const closed = !open

  function expand() {
    if (closing.current) {
      closing.current = false
      return
    }
    setExpanded(true)
    requestAnimationFrame(() => input.current?.focus())
  }

  function set(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <InputGroup
      data-slot="search-input"
      data-disabled={disabled ? "true" : undefined}
      data-expandable={expandable ? "" : undefined}
      data-state={expandable ? (open ? "open" : "closed") : undefined}
      className={cn(
        "w-80",
        className,
        expandable && "overflow-hidden transition-[width,background-color] duration-quick ease-even motion-reduce:transition-none",
        expandable && (grow === "end" ? "me-auto" : "ms-auto"),
        closed && "w-(--size-control) hover:bg-accent"
      )}
    >
      <InputGroupAddon
        className={cn(expandable && "transition-[padding] duration-quick ease-even motion-reduce:transition-none", closed && "pl-[calc((var(--size-control)-(--spacing(4.5)))/2)]")}
      >
        <SearchIcon />
      </InputGroupAddon>
      {closed && (
        <button
          ref={opener}
          type="button"
          aria-label={props["aria-label"] ?? "Search"}
          aria-expanded={false}
          disabled={disabled}
          onFocus={expand}
          onClick={expand}
          className="absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      <InputGroupInput
        ref={input}
        type="search"
        role="searchbox"
        autoComplete="off"
        value={text}
        disabled={disabled}
        aria-busy={loading || undefined}
        tabIndex={closed ? -1 : undefined}
        onChange={(event) => set(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && text) {
            event.preventDefault()
            set("")
          } else if (event.key === "Escape" && expandable) {
            event.preventDefault()
            setExpanded(false)
            closing.current = true
            requestAnimationFrame(() => opener.current?.focus())
          }
          onKeyDown?.(event)
        }}
        onBlur={(event) => {
          if (expandable && !text) setExpanded(false)
          onBlur?.(event)
        }}
        className={cn("[&::-webkit-search-cancel-button]:appearance-none", closed && "opacity-0")}
        {...props}
      />
      {!closed && (loading || text || shortcut) && (
        <InputGroupAddon align="inline-end">
          {text && matches !== undefined && total !== undefined && (
            <span
              data-slot="search-input-count"
              aria-live="polite"
              className="shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums"
            >
              {matches} of {total}
            </span>
          )}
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
