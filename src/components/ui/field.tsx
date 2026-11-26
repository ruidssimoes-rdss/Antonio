"use client"

import * as React from "react"
import { cn } from "cn"

// A field with its label inside the box. Use it with Input or with a Select
// trigger, and give the control the same id as `htmlFor`.
// A field with no visible label uses plain Input instead.
function Field({
  label,
  htmlFor,
  error,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label: string
  htmlFor: string
  error?: string
}) {
  function focusControl(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement
    if (target.closest("input, button, label")) return
    event.currentTarget
      .querySelector<HTMLElement>(
        "[data-slot='input'], [data-slot='select-trigger']"
      )
      ?.focus()
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      <div
        data-slot="field"
        data-invalid={error ? "" : undefined}
        onClick={focusControl}
        className="flex cursor-text flex-col gap-2.5 rounded-md border border-input p-2.5 has-disabled:pointer-events-none has-disabled:opacity-50"
      >
        <label htmlFor={htmlFor} className="text-xs font-medium text-label">
          {label}
        </label>
        {children}
      </div>
      {error ? (
        <p id={`${htmlFor}-error`} className="px-2.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export { Field }
