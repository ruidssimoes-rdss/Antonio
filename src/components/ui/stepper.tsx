import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"

// Stepper: the steps of a flow and where it stands. Each step is done,
// current, upcoming or in error, with a title and an optional description.
// Horizontal puts the steps in a row with a line between marks; vertical
// stacks them with the line running down, like Timeline. Steps number
// themselves. The current step carries aria-current="step", and each mark
// says its state to screen readers.
// Orientation "responsive" answers the Stepper's own width: vertical while
// narrow (a phone), horizontal from 672px. Look "plain" is for steps that
// explain rather than track (how booking works, on a site): every step has
// the same mark, a ruler tick as the Slider draws its steps, the step's
// number before its title, the title in the text colour and the description
// in the body size; no status, so StepperItem's status can be left out.

type StepperOrientation = "horizontal" | "vertical" | "responsive"

type StepStatus = "done" | "current" | "upcoming" | "error"

const statusText: Record<StepStatus, string> = {
  done: "Done",
  current: "Current step",
  upcoming: "Not started",
  error: "Needs attention",
}

function Stepper({
  orientation = "horizontal",
  look = "default",
  className,
  ...props
}: React.ComponentProps<"ol"> & { orientation?: StepperOrientation; look?: "default" | "plain" }) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      data-look={look}
      className={cn(
        "group/stepper flex text-sm [counter-reset:step]",
        orientation === "horizontal" && "w-full flex-row",
        orientation === "vertical" && "flex-col",
        // Responsive: the list is its own size container; the steps take a
        // full row each while narrow, and share the row from 672px.
        orientation === "responsive" && "@container/stepper w-full flex-row flex-wrap",
        className
      )}
      {...props}
    />
  )
}

// Where a step sits and where its line runs, for every orientation.
const stepLayout = [
  "group/step relative flex [counter-increment:step]",
  // Horizontal: equal columns, the line runs from this mark to the next.
  "group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:gap-2 group-data-[orientation=horizontal]/stepper:pr-4",
  "group-data-[orientation=horizontal]/stepper:before:absolute group-data-[orientation=horizontal]/stepper:before:top-3 group-data-[orientation=horizontal]/stepper:before:right-2 group-data-[orientation=horizontal]/stepper:before:left-8 group-data-[orientation=horizontal]/stepper:before:h-px",
  // Vertical: the mark on the start side, the line runs down to the next.
  "group-data-[orientation=vertical]/stepper:gap-3 group-data-[orientation=vertical]/stepper:pb-5 group-data-[orientation=vertical]/stepper:last:pb-0",
  "group-data-[orientation=vertical]/stepper:before:absolute group-data-[orientation=vertical]/stepper:before:top-8 group-data-[orientation=vertical]/stepper:before:bottom-1 group-data-[orientation=vertical]/stepper:before:left-3 group-data-[orientation=vertical]/stepper:before:w-px",
  // Responsive: vertical while narrow, horizontal from 672px.
  "group-data-[orientation=responsive]/stepper:basis-full group-data-[orientation=responsive]/stepper:gap-3 group-data-[orientation=responsive]/stepper:pb-5 group-data-[orientation=responsive]/stepper:last:pb-0",
  "group-data-[orientation=responsive]/stepper:before:absolute group-data-[orientation=responsive]/stepper:before:top-8 group-data-[orientation=responsive]/stepper:before:bottom-1 group-data-[orientation=responsive]/stepper:before:left-3 group-data-[orientation=responsive]/stepper:before:w-px",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:grow @2xl/stepper:group-data-[orientation=responsive]/stepper:basis-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:flex-col @2xl/stepper:group-data-[orientation=responsive]/stepper:gap-2 @2xl/stepper:group-data-[orientation=responsive]/stepper:pr-4 @2xl/stepper:group-data-[orientation=responsive]/stepper:pb-0",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:before:top-3 @2xl/stepper:group-data-[orientation=responsive]/stepper:before:right-2 @2xl/stepper:group-data-[orientation=responsive]/stepper:before:bottom-auto @2xl/stepper:group-data-[orientation=responsive]/stepper:before:left-8 @2xl/stepper:group-data-[orientation=responsive]/stepper:before:h-px @2xl/stepper:group-data-[orientation=responsive]/stepper:before:w-auto",
]

const markTone: Record<StepStatus, string> = {
  done: "bg-primary text-primary-foreground",
  current: "border border-foreground text-foreground font-medium",
  upcoming: "border border-control-edge text-muted-foreground",
  error: "bg-destructive/10 text-destructive-ink font-medium dark:bg-destructive/20",
}

function StepperItem({
  status = "upcoming",
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  status?: StepStatus
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        stepLayout,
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
          plainMark,
          (status === "current" || status === "upcoming") && "before:content-[counter(step)]",
          status === "error" && "before:content-['!']"
        )}
      >
        {status === "done" && <CheckIcon className="size-3.5" />}
        <span className="sr-only group-data-[look=plain]/stepper:hidden">{statusText[status]}: </span>
      </span>
      <span className={stepText}>
        <span
          data-slot="stepper-title"
          className={cn(
            "font-medium",
            status === "upcoming" && "font-normal text-muted-foreground",
            status === "error" && "text-destructive",
            plainTitle
          )}
        >
          {title}
        </span>
        {description && (
          <span data-slot="stepper-description" className={cn("text-xs text-muted-foreground", plainDescription)}>
            {description}
          </span>
        )}
      </span>
    </li>
  )
}

// The plain look, from the Stepper: no circles. Each mark is the Slider's
// major ruler tick (slider.tsx, tickClass): a 1 by 7 rectangle, square
// ends, in muted text, across the step's line (upright beside a line that
// runs across, lying down beside one that runs down), centred in the mark's
// 24 box so nothing else moves. The number moves before the title, in muted
// tabular figures; the title at weight 500 in the text colour, the
// description in the body size, no status read out (a plain step leaves
// status unset, so none is current).
const plainMark = [
  "group-data-[look=plain]/stepper:rounded-none group-data-[look=plain]/stepper:border-0 group-data-[look=plain]/stepper:before:hidden",
  "group-data-[look=plain]/stepper:after:bg-muted-foreground group-data-[look=plain]/stepper:after:content-['']",
  "group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:after:h-(--size-tick) group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:after:w-px",
  "group-data-[look=plain]/stepper:group-data-[orientation=vertical]/stepper:after:h-px group-data-[look=plain]/stepper:group-data-[orientation=vertical]/stepper:after:w-(--size-tick)",
  "group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:after:h-px group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:after:w-(--size-tick)",
  "@2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:after:h-(--size-tick) @2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:after:w-px",
]
const plainTitle = [
  "group-data-[look=plain]/stepper:font-medium group-data-[look=plain]/stepper:text-foreground",
  "group-data-[look=plain]/stepper:before:mr-2 group-data-[look=plain]/stepper:before:font-normal group-data-[look=plain]/stepper:before:text-muted-foreground group-data-[look=plain]/stepper:before:tabular-nums group-data-[look=plain]/stepper:before:content-[counter(step)]",
]
const plainDescription = "group-data-[look=plain]/stepper:text-sm"

// The text beside or under a mark: a little lower beside it, so the title
// lines up with the number.
const stepText =
  "flex min-w-0 flex-col gap-0.5 group-data-[orientation=vertical]/stepper:pt-1 group-data-[orientation=responsive]/stepper:pt-1 @2xl/stepper:group-data-[orientation=responsive]/stepper:pt-0"

export { Stepper, StepperItem, type StepStatus }
