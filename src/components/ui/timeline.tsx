import * as React from "react"
import { cn } from "cn"

// Timeline: an activity feed grouped by day. Each entry has a mark (an
// Avatar, or a status dot for a status change), a line of text and a time.
// A thin line joins the marks of one day.

function Timeline({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline" className={cn("flex flex-col gap-6 text-sm", className)} {...props} />
}

function TimelineGroup({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { label: string }) {
  const id = React.useId()
  return (
    <section data-slot="timeline-group" aria-labelledby={id} className={cn("flex flex-col gap-3", className)} {...props}>
      <h3 id={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </h3>
      <ol className="flex flex-col">{children}</ol>
    </section>
  )
}

function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="timeline-item"
      className={cn(
        // The joining line runs from below this mark to the next one.
        "relative flex gap-3 pb-4 last:pb-0 before:absolute before:top-7 before:bottom-1 before:left-3 before:w-px before:-translate-x-1/2 before:bg-border last:before:hidden",
        className
      )}
      {...props}
    />
  )
}

// The mark column: 24px wide, so an Avatar size sm and a status dot line up.
function TimelineMark({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-mark"
      aria-hidden="true"
      className={cn("flex size-6 shrink-0 items-center justify-center", className)}
      {...props}
    />
  )
}

const tones = {
  neutral: "bg-muted-foreground",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  destructive: "bg-destructive",
} as const

// A status dot: 8px in a status tone, centred in the 24px mark.
function TimelineDot({ tone = "neutral", className }: { tone?: keyof typeof tones; className?: string }) {
  return (
    <span data-slot="timeline-dot" data-tone={tone} className={cn("flex size-6 items-center justify-center", className)}>
      <span className={cn("size-2 rounded-full", tones[tone])} />
    </span>
  )
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-content"
      className={cn("flex min-h-6 min-w-0 flex-1 items-baseline justify-between gap-4 pt-1", className)}
      {...props}
    />
  )
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-title"
      className={cn("min-w-0 text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground", className)}
      {...props}
    />
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="timeline-time"
      className={cn("shrink-0 text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Timeline, TimelineGroup, TimelineItem, TimelineMark, TimelineDot, TimelineContent, TimelineTitle, TimelineTime }
