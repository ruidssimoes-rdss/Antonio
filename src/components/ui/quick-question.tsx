"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"

// Quick Question: one question with two or three plain words for an answer.
// It drops from the top edge of the page or a window, opens when it is
// pointed at or pressed, takes the answer, thanks and leaves on its own.
// Escape sends it away unanswered. Ask once, and never again about the same
// thing. Place it in a frame that is relative.
// Reduced motion: it fades in and out where it stands.

function QuickQuestion({
  question,
  answers,
  open = true,
  onAnswer,
  onOpenChange,
  thanks = "Thanks, noted",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  question: string
  // Two or three, in order.
  answers: string[]
  open?: boolean
  onAnswer?: (answer: string) => void
  // Called with false once it has left, answered or not.
  onOpenChange?: (open: boolean) => void
  thanks?: string
}) {
  const [wide, setWide] = React.useState(false)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [thanked, setThanked] = React.useState(false)
  const timers = React.useRef<number[]>([])
  React.useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  const later = (run: () => void, ms: number) => timers.current.push(window.setTimeout(run, ms))
  const leave = () => {
    onOpenChange?.(false)
    later(() => {
      setWide(false)
      setPicked(null)
      setThanked(false)
    }, 400)
  }
  const pick = (answer: string) => {
    if (picked) return
    setPicked(answer)
    onAnswer?.(answer)
    later(() => setThanked(true), 300)
    later(leave, 2000)
  }
  const expanded = wide && !thanked
  return (
    <div
      data-slot="quick-question"
      role="group"
      aria-label={question}
      inert={!open}
      onPointerEnter={(event) => event.pointerType === "mouse" && setWide(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && !picked && setWide(false)}
      onKeyDown={(event) => event.key === "Escape" && leave()}
      className={cn(
        "absolute top-0 left-1/2 z-10 grid -translate-x-1/2 overflow-hidden rounded-b-2xl bg-foreground text-sm text-background transition-[grid-template-columns,translate,opacity] duration-theme ease-spring motion-reduce:transition-opacity",
        !open && "-translate-y-full opacity-0 motion-reduce:translate-y-0",
        className
      )}
      {...props}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setWide(true)}
        className="flex h-11 items-center justify-center gap-2 px-6 whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <span key={thanked ? "thanks" : "question"} aria-live="polite" className="flex items-center gap-2 animate-in fade-in-0 duration-quick motion-reduce:animate-none">
          {thanked && <CheckIcon className="size-4" />}
          {thanked ? thanks : question}
        </span>
      </button>
      <div inert={!expanded} className={cn("grid transition-[grid-template-rows,opacity] duration-theme ease-spring motion-reduce:transition-none", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
        <div className="min-h-0 overflow-hidden">
          <div className="flex w-72 max-w-full gap-2 px-3 pb-3">
            {answers.map((answer) => (
              <button
                key={answer}
                type="button"
                aria-pressed={picked === answer}
                onClick={() => pick(answer)}
                className="h-11 flex-1 rounded-xl bg-background/15 outline-none transition-colors duration-quick hover:bg-background/25 focus-visible:ring-3 focus-visible:ring-background/50 aria-pressed:bg-background aria-pressed:text-foreground"
              >
                {answer}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export { QuickQuestion }
