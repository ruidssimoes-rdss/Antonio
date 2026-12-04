import * as React from "react"
import { cn } from "cn"

// Status Dot: an 8px dot in one of the four status tones or neutral, alone
// or with a label. It never pulses (António's motion rules). A dot without a
// label needs an aria-label, since the colour alone says nothing to a screen
// reader.
// fill says how far along a thing is: "ring", a 1.5 edge in its tone with
// nothing inside, not started; "half", its left half filled, in progress;
// "solid" (the default), done. The shape says it as well as the colour, so it survives
// greyscale.

const tones = {
  neutral: "bg-muted-foreground",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  destructive: "bg-destructive",
} as const

type StatusTone = keyof typeof tones

const edges = {
  neutral: "border-muted-foreground",
  success: "border-success",
  info: "border-info",
  warning: "border-warning",
  destructive: "border-destructive",
} as const

const halves = {
  neutral: "bg-[linear-gradient(90deg,var(--muted-foreground)_50%,transparent_50%)]",
  success: "bg-[linear-gradient(90deg,var(--success)_50%,transparent_50%)]",
  info: "bg-[linear-gradient(90deg,var(--info)_50%,transparent_50%)]",
  warning: "bg-[linear-gradient(90deg,var(--warning)_50%,transparent_50%)]",
  destructive: "bg-[linear-gradient(90deg,var(--destructive)_50%,transparent_50%)]",
} as const

type StatusFill = "solid" | "ring" | "half"

function StatusDot({
  tone = "neutral",
  fill = "solid",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { tone?: StatusTone; fill?: StatusFill }) {
  const dot = (
    <span
      aria-hidden="true"
      className={cn(
        "size-2 shrink-0 rounded-full",
        fill === "solid" ? tones[tone] : cn("border-(length:--size-dot-ring)", edges[tone], fill === "half" && halves[tone])
      )}
    />
  )
  if (!children) {
    return (
      <span
        role="img"
        data-slot="status-dot"
        data-tone={tone}
        data-fill={fill}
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
      data-fill={fill}
      className={cn("inline-flex items-center gap-1.5 text-sm text-foreground", className)}
      {...props}
    >
      {dot}
      {children}
    </span>
  )
}

export { StatusDot, type StatusTone, type StatusFill }
