"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Truncate: long text cut to fit. Truncate clamps to a number of lines and
// offers Show more and Show less, only when the text is longer than that.
// TruncateLine cuts one line with an ellipsis; when it is cut, a Tooltip
// shows the full text and the line joins the Tab order so the keyboard can
// reach it. Screen readers always get the full text.

// Whether the element's content is cut, rechecked when its size changes.
// While `paused`, the last answer stands.
function useIsCut<E extends HTMLElement>(axis: "x" | "y", watch: unknown, paused = false) {
  const ref = React.useRef<E>(null)
  const [cut, setCut] = React.useState(false)

  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element || paused) return
    const check = () =>
      setCut(axis === "y" ? element.scrollHeight > element.clientHeight + 1 : element.scrollWidth > element.clientWidth + 1)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(element)
    return () => observer.disconnect()
  }, [axis, watch, paused])

  return [ref, cut] as const
}

function Truncate({
  lines = 3,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { lines?: number }) {
  const [open, setOpen] = React.useState(false)
  // Measured only while clamped, so Show less keeps its button (and focus).
  const [ref, cut] = useIsCut<HTMLParagraphElement>("y", lines, open)
  const id = React.useId()

  return (
    <div data-slot="truncate" className={cn("flex flex-col items-start gap-1 text-sm", className)} {...props}>
      <p
        ref={ref}
        id={id}
        className="leading-5"
        style={open ? undefined : { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines, overflow: "hidden" }}
      >
        {children}
      </p>
      {cut && (
        <Button
          variant="link"
          size="xs"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="h-auto px-0 text-muted-foreground hover:text-foreground"
        >
          {open ? "Show less" : "Show more"}
        </Button>
      )}
    </div>
  )
}

function TruncateLine({
  className,
  children,
  tooltip,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  children: string
  // Where the full text opens, for a list that needs it somewhere else.
  tooltip?: Pick<React.ComponentProps<typeof TooltipContent>, "side" | "align" | "collisionAvoidance" | "collisionPadding" | "className">
}) {
  const [ref, cut] = useIsCut<HTMLSpanElement>("x", children)

  // The Tooltip is always there and only switched off while the line fits,
  // so the line is never remounted.
  return (
    <Tooltip disabled={!cut}>
      <TooltipTrigger
        render={
          <span
            ref={ref}
            data-slot="truncate-line"
            tabIndex={cut ? 0 : undefined}
            className={cn(
              "block min-w-0 truncate rounded-sm text-sm outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid",
              className
            )}
            {...props}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent {...tooltip} className={cn("max-w-sm", tooltip?.className)}>
        {children}
      </TooltipContent>
    </Tooltip>
  )
}

export { Truncate, TruncateLine }
