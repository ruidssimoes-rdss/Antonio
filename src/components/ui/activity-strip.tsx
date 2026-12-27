"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, CircleDashedIcon } from "@/components/icons"
import { Spinner } from "@/components/ui/spinner"

// Activity Strip: what is running, on a strip that hangs from the top edge of
// a window or a page. It is as wide as its words, and the width follows them
// from one step to the next. Pressed, it opens into every step so far, with
// what came of each. Place it in a frame that is relative, or in the body.

type ActivityStep = { label: string; result?: React.ReactNode }

function ActivityStrip({
  steps,
  current,
  doneLabel,
  open: given,
  onOpenChange,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  steps: ActivityStep[]
  // The step at work; as many as there are steps when all are done.
  current: number
  // Said once all of it is done.
  doneLabel: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [inner, setInner] = React.useState(false)
  const open = given ?? inner
  const line = React.useRef<HTMLSpanElement>(null)
  const list = React.useRef<HTMLSpanElement>(null)
  const [size, setSize] = React.useState({ line: 180, list: 0 })
  const done = current >= steps.length
  const words = done ? doneLabel : steps[current]?.label
  React.useLayoutEffect(() => {
    const read = () => setSize({ line: line.current?.offsetWidth ?? 180, list: list.current?.offsetHeight ?? 0 })
    const watch = new ResizeObserver(read)
    if (line.current) watch.observe(line.current)
    if (list.current) watch.observe(list.current)
    return () => watch.disconnect()
  }, [words])
  return (
    <button
      type="button"
      data-slot="activity-strip"
      aria-expanded={open}
      onClick={() => {
        setInner(!open)
        onOpenChange?.(!open)
      }}
      style={{ width: open ? 288 : size.line, height: open ? 40 + size.list : 40 }}
      className={cn(
        "absolute top-0 left-1/2 z-10 max-w-[calc(100%-(--spacing(8)))] -translate-x-1/2 overflow-hidden rounded-b-2xl bg-foreground text-left text-sm text-background outline-none transition-[width,height] duration-theme ease-spring focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span className="flex justify-center">
        <span ref={line} key={words} role="status" className="flex h-10 shrink-0 items-center gap-2 px-5 whitespace-nowrap animate-in fade-in-0 slide-in-from-bottom-2 duration-move ease-drum motion-reduce:animate-none">
          {done ? <CheckIcon className="size-4" /> : <Spinner aria-hidden="true" />}
          {words}
        </span>
      </span>
      <span ref={list} className={cn("block w-72 max-w-full px-4 pb-2 transition-opacity duration-quick ease-even", !open && "opacity-0")} aria-hidden={!open}>
        {steps.map((step, i) => (
          <span key={step.label} className={cn("flex min-h-9 items-center gap-2 border-t border-background/15 py-2", i > current && "opacity-50")}>
            {i < current ? <CheckIcon className="size-4 shrink-0" /> : <CircleDashedIcon className="size-4 shrink-0" />}
            <span className="min-w-0 flex-1">{step.label}</span>
            {i < current && <span className="opacity-70">{step.result}</span>}
          </span>
        ))}
      </span>
    </button>
  )
}

export { ActivityStrip }
export type { ActivityStep }
