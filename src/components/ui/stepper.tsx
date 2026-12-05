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
// Children (added) sit under the description, 8 below it: the step's own
// action, a button or two, for a checklist where the current step is done
// from the list itself.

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

// The classes with no orientation prefix draw a step down (vertical, and
// responsive while narrow); the horizontal and wide responsive prefixes
// turn it across.
//
// A step: down, the mark column (24) then the text 10 to its right, one
// mark to the next 75 (--size-step); across, the marks row then the text 10
// under it, every step the same width, the text starting at the mark's
// left edge.
// The line's end colour, --step-line-to: the line leaves in its own step's
// colour and fades to the track, unless it leaves a done step for one that
// was reached too (done or error), when it runs solid.
const stepLayout = [
  "group/step relative flex gap-2.5 [counter-increment:step] min-h-(--size-step) last:min-h-0",
  "[--step-line-to:var(--track)] data-[status=done]:[&:has(+[data-status=done],+[data-status=error])]:[--step-line-to:var(--foreground)]",
  "group-data-[orientation=horizontal]/stepper:min-h-0 group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col",
  "group-data-[orientation=responsive]/stepper:basis-full",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:min-h-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:grow @2xl/stepper:group-data-[orientation=responsive]/stepper:basis-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:flex-col",
]

// The mark and the line that leaves it: a 24 column down, a full row across.
const stepTrack = [
  "flex w-6 shrink-0 flex-col items-center",
  "group-data-[orientation=horizontal]/stepper:w-full group-data-[orientation=horizontal]/stepper:flex-row",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:w-full @2xl/stepper:group-data-[orientation=responsive]/stepper:flex-row",
]

// The line: 2 thick, round ends, 4 from each mark. It leaves in its step's
// colour (the text colour from a done step, the red tint from an error, the
// track from the rest) and ends in --step-line-to.
const stepLine = [
  "w-0.5 flex-1 my-1 rounded-full bg-linear-to-b from-track to-(--step-line-to) group-last/step:hidden",
  "group-data-[status=done]/step:from-foreground group-data-[status=error]/step:from-destructive/10 dark:group-data-[status=error]/step:from-destructive/20",
  "group-data-[orientation=horizontal]/stepper:h-0.5 group-data-[orientation=horizontal]/stepper:w-auto group-data-[orientation=horizontal]/stepper:mx-1 group-data-[orientation=horizontal]/stepper:my-0 group-data-[orientation=horizontal]/stepper:bg-linear-to-r",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:h-0.5 @2xl/stepper:group-data-[orientation=responsive]/stepper:w-auto @2xl/stepper:group-data-[orientation=responsive]/stepper:mx-1 @2xl/stepper:group-data-[orientation=responsive]/stepper:my-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:bg-linear-to-r",
]

// Marks: rounded squares, 24, corner 4, a 1px border, the content centred.
const markTone: Record<StepStatus, string> = {
  done: "border-foreground bg-foreground text-background",
  current: "border-control-edge bg-track text-muted-foreground",
  upcoming: "border-control-edge text-muted-foreground",
  error: "border-destructive-ink bg-destructive/10 font-medium text-destructive-ink dark:bg-destructive/20",
}

function StepperItem({
  status = "upcoming",
  title,
  description,
  className,
  children,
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
      className={cn(stepLayout, className)}
      {...props}
    >
      <span className={cn(stepTrack)}>
        <span
          data-slot="stepper-mark"
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-sm border text-xs tabular-nums",
            markTone[status],
            plainMark,
            (status === "current" || status === "upcoming") && "before:content-[counter(step)]",
            status === "error" && "before:content-['!']"
          )}
        >
          {status === "done" && <CheckIcon className="size-3.5" />}
          <span className="sr-only group-data-[look=plain]/stepper:hidden">{statusText[status]}: </span>
        </span>
        <span aria-hidden data-slot="stepper-line" className={cn(stepLine, plainLine)} />
      </span>
      <span className={cn(stepText)}>
        <span
          data-slot="stepper-title"
          className={cn(
            status === "upcoming" ? "text-muted-foreground" : "font-medium",
            status === "error" && "text-destructive-ink",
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
        {children && (
          <span data-slot="stepper-content" className="mt-2 flex flex-wrap items-center gap-2">
            {children}
          </span>
        )}
      </span>
    </li>
  )
}

// The plain look: no squares. Each mark is the Slider's major ruler tick
// (slider.tsx, tickClass): 1 by 7, square ends, in the quiet grey, upright
// across and lying down down, where down it sits on the title's first
// line (11 from the step's top). The line runs in the track colour from
// the tick to the next one, 4 from each; down it reaches 7 into the next
// step, to stop 4 above that step's tick. The number moves before the
// title, in a 24 column, regular in the quiet grey, tabular; the title at
// 500 in the text colour; the description at 13 under the title, past the
// number column. No status read out (a plain step leaves status unset).
const plainMark = [
  "group-data-[look=plain]/stepper:mt-2.75 group-data-[look=plain]/stepper:h-px group-data-[look=plain]/stepper:w-(--size-tick) group-data-[look=plain]/stepper:rounded-none group-data-[look=plain]/stepper:border-0 group-data-[look=plain]/stepper:bg-muted-foreground group-data-[look=plain]/stepper:before:hidden group-data-[look=plain]/stepper:[&>svg]:hidden",
  "group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:mt-0 group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:h-(--size-tick) group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:w-px",
  "@2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:mt-0 @2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:h-(--size-tick) @2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:w-px",
]
const plainLine = [
  "group-data-[look=plain]/stepper:-mb-1.75 group-data-[look=plain]/stepper:bg-none group-data-[look=plain]/stepper:bg-track",
  "group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:mb-0 group-data-[look=plain]/stepper:group-data-[orientation=horizontal]/stepper:bg-none",
  "@2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:mb-0 @2xl/stepper:group-data-[look=plain]/stepper:group-data-[orientation=responsive]/stepper:bg-none",
]
const plainTitle = [
  "group-data-[look=plain]/stepper:flex group-data-[look=plain]/stepper:font-medium group-data-[look=plain]/stepper:text-foreground",
  "group-data-[look=plain]/stepper:before:w-6 group-data-[look=plain]/stepper:before:shrink-0 group-data-[look=plain]/stepper:before:font-normal group-data-[look=plain]/stepper:before:text-muted-foreground group-data-[look=plain]/stepper:before:tabular-nums group-data-[look=plain]/stepper:before:content-[counter(step)]",
]
const plainDescription = "group-data-[look=plain]/stepper:pl-6 group-data-[look=plain]/stepper:text-sm"

// The text: title to description 2. Down, 4 lower than the mark so the
// title's first line sits on its middle, and 20 clear of the next step if
// it runs long; across, 16 clear of the next step's text.
const stepText = [
  "flex min-w-0 flex-col gap-0.5 pt-1 pb-5 group-last/step:pb-0",
  "group-data-[orientation=horizontal]/stepper:pt-0 group-data-[orientation=horizontal]/stepper:pb-0 group-data-[orientation=horizontal]/stepper:pr-4",
  "@2xl/stepper:group-data-[orientation=responsive]/stepper:pt-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:pb-0 @2xl/stepper:group-data-[orientation=responsive]/stepper:pr-4",
]

export { Stepper, StepperItem, type StepStatus }
