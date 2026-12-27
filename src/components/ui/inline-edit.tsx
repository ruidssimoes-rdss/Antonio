"use client"

import * as React from "react"
import { cn } from "cn"

import { PencilIcon } from "@/components/icons"
import { Spinner } from "@/components/ui/spinner"

// Text that becomes a field on click or Enter. Enter or leaving the field
// saves, Escape puts the old text back. onSave may be async: the field shows
// a spinner while it runs, and a returned message keeps the field open with
// the message under it. Two sizes: title and body; text and field share one
// box, so nothing shifts when it switches.

type InlineEditProps = {
  value?: string
  defaultValue?: string
  onSave?: (value: string) => string | void | Promise<string | void>
  size?: "title" | "body"
  // "end": the text ends at the row's edge, for a value across from its name.
  align?: "start" | "end"
  placeholder?: string
  saving?: boolean
  error?: string
  defaultEditing?: boolean
  className?: string
  "aria-label": string
}

const box = {
  title: "h-9 px-2 text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) tracking-(--text-page-title--letter-spacing)",
  body: "h-(--size-control) px-2 text-sm",
}

function InlineEdit({
  value,
  defaultValue = "",
  onSave,
  size = "body",
  align = "start",
  placeholder = "Empty",
  saving: forceSaving,
  error: forceError,
  defaultEditing = false,
  className,
  "aria-label": ariaLabel,
}: InlineEditProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const saved = value === undefined ? inner : value
  const [editing, setEditing] = React.useState(defaultEditing)
  const [draft, setDraft] = React.useState(saved)
  const [busy, setBusy] = React.useState(false)
  const [message, setMessage] = React.useState<string | undefined>()
  const field = React.useRef<HTMLInputElement>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const focusNext = React.useRef(false)
  const errorId = React.useId()
  const saving = forceSaving ?? busy
  const error = forceError ?? message

  React.useEffect(() => {
    if (!focusNext.current) return
    focusNext.current = false
    if (editing) field.current?.select()
    else trigger.current?.focus()
  }, [editing])

  function start() {
    setDraft(saved)
    setMessage(undefined)
    focusNext.current = true
    setEditing(true)
  }

  function stop(refocus: boolean) {
    focusNext.current = refocus
    setEditing(false)
  }

  async function save(refocus: boolean) {
    if (saving) return
    if (draft === saved) return stop(refocus)
    setBusy(true)
    const result = await onSave?.(draft)
    setBusy(false)
    if (typeof result === "string") {
      setMessage(result)
      field.current?.focus()
      return
    }
    if (value === undefined) setInner(draft)
    setMessage(undefined)
    stop(refocus)
  }

  if (!editing) {
    return (
      <button
        ref={trigger}
        type="button"
        data-slot="inline-edit"
        aria-label={`${ariaLabel}: ${saved || placeholder}. Edit`}
        onClick={start}
        className={cn(
          "group/inline-edit -mx-2 flex w-full min-w-0 items-center gap-2 rounded-lg text-left transition-colors duration-quick hover:bg-accent motion-reduce:transition-none",
          box[size],
          size === "title" && "font-medium",
          align === "end" && "flex-row-reverse text-end",
          className
        )}
      >
        <span className={cn("min-w-0 flex-1 truncate", !saved && "text-muted-foreground")}>{saved || placeholder}</span>
        <PencilIcon className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-quick group-hover/inline-edit:opacity-100 group-focus-visible/inline-edit:opacity-100 motion-reduce:transition-none [@media(hover:none)]:opacity-100" />
      </button>
    )
  }

  return (
    <div data-slot="inline-edit" className={cn("-mx-2 flex w-full min-w-0 flex-col gap-1.5", className)}>
      <div className="relative flex items-center">
        <input
          ref={field}
          aria-label={ariaLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-busy={saving || undefined}
          readOnly={saving}
          value={draft}
          placeholder={placeholder}
          onChange={(event) => {
            setDraft(event.target.value)
            if (message) setMessage(undefined)
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              void save(true)
            } else if (event.key === "Escape") {
              event.preventDefault()
              setMessage(undefined)
              stop(true)
            }
          }}
          onBlur={() => {
            if (!error) void save(false)
          }}
          className={cn(
            "w-full min-w-0 rounded-lg border border-field-focus bg-transparent ring-3 ring-halo outline-none placeholder:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-destructive/20 read-only:text-muted-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
            box[size],
            size === "title" ? "font-medium" : "max-md:pointer-coarse:text-base",
            align === "end" && "text-end",
            saving && "pr-8"
          )}
        />
        {saving && <Spinner aria-label="Saving" className="absolute right-2.5 text-muted-foreground" />}
      </div>
      {error && (
        <p id={errorId} role="alert" className="px-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export { InlineEdit }
