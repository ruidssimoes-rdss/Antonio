"use client"

import * as React from "react"
import { cn } from "cn"

import { ScrollTicks } from "@/components/ui/scroll-progress"

const textareaClass =
  "flex min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"

// Two modes, both 64px at least:
// fixed: holds its height and has a resize handle at the corner.
// grow: grows with its text up to 160px, then scrolls with António's ticks
//   (Scroll Progress); no handle. className goes on the box around it. The
//   right padding is always there, so the text never rewraps when the ticks
//   come in.
// With no mode it is the stock shadcn textarea, which grows with no limit
// (Input Group's textarea uses it).
function Textarea({
  className,
  mode,
  ...props
}: React.ComponentProps<"textarea"> & { mode?: "fixed" | "grow" }) {
  const [area, setArea] = React.useState<HTMLTextAreaElement | null>(null)

  if (mode === "grow") {
    return (
      <div data-slot="textarea-box" className={cn("relative w-full", className)}>
        <textarea
          ref={setArea}
          data-slot="textarea"
          data-mode="grow"
          className={cn(
            textareaClass,
            "field-sizing-content max-h-40 resize-none overflow-y-auto pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
          {...props}
        />
        <ScrollTicks target={area} corner="var(--radius-lg)" className="absolute inset-y-0 right-0 w-1.5" />
      </div>
    )
  }

  return (
    <textarea
      data-slot="textarea"
      data-mode={mode}
      className={cn(
        textareaClass,
        mode === "fixed" ? "h-16 field-sizing-fixed resize-y" : "field-sizing-content",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
