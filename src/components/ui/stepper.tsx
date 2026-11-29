import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"

// Stepper: the steps of a flow and where it stands. Each step is done,
// current, upcoming or in error, with a title and an optional description.
// Horizontal puts the steps in a row with a line between marks; vertical
// stacks them with the line running down, like Timeline. Steps number
// themselves. The current step carries aria-current="step", and each mark
// says its state to screen readers.

type StepStatus = "done" | "current" | "upcoming" | "error"

const statusText: Record<StepStatus, string> = {
  done: "Done",
  current: "Current step",
  upcoming: "Not started",
  error: "Needs attention",
}

function Stepper({
  orientation = "horizontal",
  className,
  ...props
}: React.ComponentProps<"ol"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        "group/stepper flex text-sm [counter-reset:step]",
        orientation === "horizontal" ? "w-full flex-row" : "flex-col",
        className
      )}
      {...props}
    />
  )
}

const markTone: Record<StepStatus, string> = {
  done: "bg-primary text-primary-foreground",
  current: "border border-foreground text-foreground font-medium",
  upcoming: "border border-control-edge text-muted-foreground",
  error: "bg-destructive/10 text-destructive-ink font-medium dark:bg-destructive/20",
}

function StepperItem({
  status,
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  status: StepStatus
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "group/step relative flex [counter-increment:step]",
        // Horizontal: equal columns, the line runs from this mark to the next.
        "group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:gap-2 group-data-[orientation=horizontal]/stepper:pr-4",
        "group-data-[orientation=horizontal]/stepper:before:absolute group-data-[orientation=horizontal]/stepper:before:top-3 group-data-[orientation=horizontal]/stepper:before:right-2 group-data-[orientation=horizontal]/stepper:before:left-8 group-data-[orientation=horizontal]/stepper:before:h-px",
        // Vertical: the mark on the start side, the line runs down to the next.
        "group-data-[orientation=vertical]/stepper:gap-3 group-data-[orientation=vertical]/stepper:pb-5 group-data-[orientation=vertical]/stepper:last:pb-0",
        "group-data-[orientation=vertical]/stepper:before:absolute group-data-[orientation=vertical]/stepper:before:top-8 group-data-[orientation=vertical]/stepper:before:bottom-1 group-data-[orientation=vertical]/stepper:before:left-3 group-data-[orientation=vertical]/stepper:before:w-px",
        // A done step's line is drawn in the text colour; the rest in the border colour.
        "before:bg-border data-[status=done]:before:bg-foreground last:before:hidden",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-mark"
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full text-xs tabular-nums",
          markTone[status],
          (status === "current" || status === "upcoming") && "before:content-[counter(step)]",
          status === "error" && "before:content-['!']"
        )}
      >
        {status === "done" && <CheckIcon className="size-3.5" />}
        <span className="sr-only">{statusText[status]}: </span>
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 group-data-[orientation=vertical]/stepper:pt-1">
        <span
          data-slot="stepper-title"
          className={cn(
            "font-medium",
            status === "upcoming" && "font-normal text-muted-foreground",
            status === "error" && "text-destructive"
          )}
        >
          {title}
        </span>
        {description && (
          <span data-slot="stepper-description" className="text-xs text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </li>
  )
}

export { Stepper, StepperItem, type StepStatus }
