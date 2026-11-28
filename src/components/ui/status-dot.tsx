import * as React from "react"
import { cn } from "cn"

// Status Dot: an 8px dot in one of the four status tones or neutral, alone
// or with a label. It never pulses (António's motion rules). A dot without a
// label needs an aria-label, since the colour alone says nothing to a screen
// reader.

const tones = {
  neutral: "bg-muted-foreground",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  destructive: "bg-destructive",
} as const

type StatusTone = keyof typeof tones

function StatusDot({
  tone = "neutral",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { tone?: StatusTone }) {
  const dot = <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", tones[tone])} />
  if (!children) {
    return (
      <span
        role="img"
        data-slot="status-dot"
        data-tone={tone}
        className={cn("inline-flex size-2 shrink-0", className)}
        {...props}
      >
        {dot}
      </span>
    )
  }
  return (
    <span
      data-slot="status-dot"
      data-tone={tone}
      className={cn("inline-flex items-center gap-1.5 text-sm text-foreground", className)}
      {...props}
    >
      {dot}
      {children}
    </span>
  )
}

export { StatusDot, type StatusTone }
