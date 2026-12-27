"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

// Short Steps: one question at a time, for making something new in three to
// five. The bar over it is the way back: every step already passed can be
// pressed, and nothing typed is lost, because all of them stay in the page.
// The next step comes in from the side it lies on. Stepper is for a flow
// with pages of its own; this fits a Dialog or a card.
// Reduced motion: the steps change at once.

type ShortStep = { label: string; content: React.ReactNode; ready?: boolean }

const shortStepsLabels = { next: "Next", done: "Done", kept: "Kept as you go" }

function ShortSteps({
  steps,
  onDone,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"form">, "children" | "onSubmit"> & {
  // ready is false while a step cannot be left.
  steps: ShortStep[]
  onDone: () => void
  labels?: Partial<typeof shortStepsLabels>
}) {
  const labels = { ...shortStepsLabels, ...given }
  const [at, setAt] = React.useState(0)
  const [from, setFrom] = React.useState(0)
  const root = React.useRef<HTMLFormElement>(null)
  const blocked = steps[at]?.ready === false
  const go = (next: number) => {
    setFrom(at)
    setAt(next)
    // Straight to the question, without moving the page.
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-current] :is(input, textarea, select, button)")?.focus({ preventScroll: true }))
  }
  return (
    <form
      ref={root}
      data-slot="short-steps"
      onSubmit={(event) => {
        event.preventDefault()
        if (blocked) return
        if (at < steps.length - 1) go(at + 1)
        else onDone()
      }}
      className={cn("flex w-full flex-col text-sm", className)}
      {...props}
    >
      <ol className="flex gap-1.5">
        {steps.map(({ label }, i) => (
          <li key={label} className="flex-1">
            <button
              type="button"
              disabled={i > at}
              aria-current={i === at ? "step" : undefined}
              onClick={() => go(i)}
              className={cn("w-full rounded-sm text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50", i !== at && "text-muted-foreground")}
            >
              <span className="block h-0.5 overflow-hidden rounded-full bg-secondary">
                <span className={cn("block h-full origin-left bg-foreground transition-transform duration-move ease-drum motion-reduce:transition-none", i > at && "scale-x-0")} />
              </span>
              <span className="flex h-9 items-center truncate">{label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="grid flex-1 items-center py-6">
        {steps.map(({ label, content }, i) => (
          <div
            key={label}
            role="group"
            aria-label={label}
            data-current={i === at || undefined}
            inert={i !== at}
            className={cn("col-start-1 row-start-1 min-w-0", i !== at ? "invisible" : cn("animate-in fade-in-0 duration-move ease-drum motion-reduce:animate-none", at > from ? "slide-in-from-right-6" : at < from && "slide-in-from-left-6"))}
          >
            {content}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-muted-foreground">{labels.kept}</span>
        <Button type="submit" disabled={blocked}>
          {at < steps.length - 1 ? labels.next : labels.done}
        </Button>
      </div>
    </form>
  )
}

export { ShortSteps, shortStepsLabels }
export type { ShortStep }
