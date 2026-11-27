"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, CopyIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Description List: label and value pairs on dl markup. Vertical puts each
// label above its value; columns puts the labels in one column and the values
// in a second. No lines between rows: spacing separates them.

function DescriptionList({
  className,
  layout = "vertical",
  ...props
}: React.ComponentProps<"dl"> & { layout?: "vertical" | "columns" }) {
  return (
    <dl
      data-slot="description-list"
      data-layout={layout}
      className={cn(
        "group/description-list text-sm",
        layout === "vertical" ? "flex flex-col gap-4" : "grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-6 gap-y-3",
        className
      )}
      {...props}
    />
  )
}

function DescriptionItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="description-item"
      className={cn(
        "flex min-w-0 flex-col gap-1 group-data-[layout=columns]/description-list:col-span-2 group-data-[layout=columns]/description-list:grid group-data-[layout=columns]/description-list:grid-cols-subgrid group-data-[layout=columns]/description-list:items-center group-data-[layout=columns]/description-list:gap-1",
        className
      )}
      {...props}
    />
  )
}

function DescriptionTerm({ className, ...props }: React.ComponentProps<"dt">) {
  return <dt data-slot="description-term" className={cn("text-muted-foreground", className)} {...props} />
}

function DescriptionDetails({ className, ...props }: React.ComponentProps<"dd">) {
  return (
    <dd
      data-slot="description-details"
      className={cn("flex min-h-5 min-w-0 items-center gap-1.5 text-foreground", className)}
      {...props}
    />
  )
}

// A copy button for a value: the icon turns to a tick for 1.5 seconds and a
// polite live region says it was copied.
function DescriptionCopy({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label={`Copy ${label}`}
        className="text-muted-foreground hover:text-foreground"
        onClick={() => {
          void navigator.clipboard?.writeText(value)
          setCopied(true)
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setCopied(false), 1500)
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </>
  )
}

export { DescriptionList, DescriptionItem, DescriptionTerm, DescriptionDetails, DescriptionCopy }
