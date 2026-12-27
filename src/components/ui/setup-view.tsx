"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

// Setup View: setting something up while looking at it. A question stands on
// one side and the app itself on the other, and the view moves in on the part
// that the answer changes, so people see what they are choosing. At the end
// it steps back and shows the whole.
// Put SetupPart round each part of the picture, with the step it belongs to.
// The picture is a picture: it is hidden from a screen reader and the keyboard.
// Reduced motion: the view stays whole and only the other parts step back.

type SetupStep = { id: string; question: string; answer?: React.ReactNode; zoom?: number; at?: string }

const SetupContext = React.createContext<string | null>(null)
const setupViewLabels = { next: "Next", back: "Back", done: "Done" }

function SetupView({
  steps,
  onDone,
  labels: given,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  // at is where to look, as a CSS place ("0% 0%"), and zoom how close. A last
  // step with no zoom shows the whole.
  steps: SetupStep[]
  onDone?: () => void
  labels?: Partial<typeof setupViewLabels>
}) {
  const labels = { ...setupViewLabels, ...given }
  const [index, setIndex] = React.useState(0)
  const step = steps[index]
  const last = index === steps.length - 1
  return (
    <div data-slot="setup-view" className={cn("@container/setup overflow-hidden rounded-xl bg-muted", className)} {...props}>
      <div className="flex h-full flex-col @2xl/setup:flex-row">
        <div className="flex flex-col gap-4 p-6 @2xl/setup:w-72 @2xl/setup:shrink-0 @2xl/setup:justify-center @2xl/setup:p-8">
          <div key={step.id} className="flex min-h-28 flex-col gap-4 animate-in fade-in-0 slide-in-from-bottom-2 duration-move ease-drum motion-reduce:animate-none @2xl/setup:min-h-0">
            <h3 className="text-heading font-(--weight-display)">{step.question}</h3>
            {step.answer}
          </div>
          <div className="flex gap-2">
            {index > 0 && (
              <Button variant="ghost" onClick={() => setIndex(index - 1)}>
                {labels.back}
              </Button>
            )}
            <Button onClick={() => (last ? onDone?.() : setIndex(index + 1))}>{last ? labels.done : labels.next}</Button>
          </div>
        </div>
        <div className="relative min-h-72 flex-1 overflow-hidden">
          <div
            inert
            aria-hidden="true"
            style={{ transform: `scale(${step.zoom ?? 1})`, transformOrigin: step.at ?? "50% 50%" }}
            className="absolute inset-x-6 top-2 -bottom-4 overflow-hidden rounded-xl bg-card ring-1 ring-(--raised-edge) transition-transform duration-1000 ease-drum @2xl/setup:-right-6 @2xl/setup:left-0 @2xl/setup:top-10 motion-reduce:transform-none"
          >
            <SetupContext.Provider value={step.zoom ? step.id : null}>{children}</SetupContext.Provider>
          </div>
        </div>
      </div>
    </div>
  )
}

function SetupPart({ step, className, ...props }: React.ComponentProps<"div"> & { step: string }) {
  const current = React.useContext(SetupContext)
  return <div data-slot="setup-part" className={cn("transition-opacity duration-theme ease-even", current && current !== step && "opacity-25", className)} {...props} />
}

export { SetupPart, SetupView, setupViewLabels }
export type { SetupStep }
