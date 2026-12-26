"use client"

import * as React from "react"
import { cn } from "cn"

import { XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

// Action Bar: floats at the bottom of its container while rows are picked.
// It shows the count, the actions for the picked rows and a close button that
// clears the selection. Escape inside the bar clears it too. The container
// must be positioned (relative). It fades in over 150ms with a 4px rise and
// out over 100ms; reduced motion keeps only the fade. clearLabel names the
// close button for screen readers ("Clear selection" by default; a save bar
// says "Discard changes").
// summary (added) takes the count's place with something to press, such as
// a Popover's trigger listing what changed; the count is still announced.
// In App Shell, pass it as floating: it then sits over the content's foot,
// clear of the scroll and its edge fade.

function ActionBar({
  count,
  onClear,
  noun = "selected",
  clearLabel = "Clear selection",
  summary,
  closeButton = true,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  count: number
  onClear: () => void
  noun?: string
  clearLabel?: string
  summary?: React.ReactNode
  // Added: false leaves out the close button when the bar's own actions
  // already clear it (Reset beside Save); Escape still clears.
  closeButton?: boolean
  children?: React.ReactNode
}) {
  const open = count > 0
  return (
    <div
      role="toolbar"
      aria-label="Actions for the selected rows"
      aria-hidden={!open || undefined}
      inert={!open}
      data-slot="action-bar"
      data-open={open || undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClear()
      }}
      className={cn(
        "absolute inset-x-3 bottom-3 z-10 mx-auto flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-popover-border bg-popover p-1.5 pl-3 text-sm text-popover-foreground shadow-paper",
        "invisible opacity-0 transition-[opacity,translate,visibility] duration-overlay ease-even motion-safe:not-data-open:translate-y-1",
        "data-open:visible data-open:opacity-100 data-open:duration-quick data-open:ease-drum",
        summary != null && "pl-1.5",
        className
      )}
      {...props}
    >
      <span aria-live="polite" className={cn("pr-1.5 whitespace-nowrap tabular-nums", summary && "sr-only")}>
        {open ? `${count} ${noun}` : ""}
      </span>
      {summary}
      <Separator orientation="vertical" className="my-1 data-vertical:self-stretch" />
      {children}
      {closeButton && (
        <Button variant="ghost" size="icon" aria-label={clearLabel} onClick={onClear}>
          <XIcon />
        </Button>
      )}
    </div>
  )
}

export { ActionBar }
