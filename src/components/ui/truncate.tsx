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
// cut (added) says where the ellipsis goes: keep what tells lines apart.
//   end (default): the start matters, as in titles and messages.
//   middle: both ends matter, as in file names; the tail (the last part of
//     the name and its extension) always shows.
//   start: the end matters, as in paths; the file at the end always shows.
// TruncateText is the cut alone, with no Tooltip and no Tab stop, for text
// that already sits inside a button, a link or a row with its own focus.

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

type TruncateCut = "end" | "middle" | "start"

// The part a middle cut always shows: the last part of the name with its
// extension ("-signed.pdf"), or the last word of plain text, never more
// than half the text. keep, when set, is the number of characters instead.
function middleTail(text: string, keep?: number) {
  if (keep != null) return keep > 0 ? text.slice(-Math.min(keep, text.length - 1)) : ""
  const half = Math.floor(text.length / 2)
  const extension = /\.[A-Za-z0-9]{1,6}$/.exec(text)?.[0] ?? ""
  const stem = text.slice(0, text.length - extension.length)
  const part = /[-_ .\/][^-_ .\/]*$/.exec(stem)?.[0] ?? ""
  let tail = part.length > 0 && part.length <= 12 ? part + extension : stem.slice(-6) + extension
  if (!extension && !part) tail = stem.slice(-8)
  return tail.length > half ? text.slice(-Math.max(extension.length, Math.min(half, 8))) : tail
}

// A middle cut in two parts: the head gives way, the tail always shows.
function cutParts(text: string, cut: TruncateCut, keep?: number) {
  if (cut !== "middle") return { head: text, tail: "" }
  const tail = middleTail(text, keep)
  return { head: text.slice(0, text.length - tail.length), tail }
}

function TruncateText({
  children,
  cut = "end",
  keep,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  children: string
  cut?: TruncateCut
  // Characters a middle cut keeps at the end, when the default does not fit.
  keep?: number
}) {
  if (cut === "middle") {
    const { head, tail } = cutParts(children, cut, keep)
    return (
      <span data-slot="truncate-text" data-cut="middle" className={cn("flex min-w-0", className)} {...props}>
        <span className="sr-only">{children}</span>
        <span aria-hidden="true" data-truncate-head="" className="min-w-0 truncate whitespace-pre">
          {head}
        </span>
        <span aria-hidden="true" className="shrink-0 whitespace-pre">
          {tail}
        </span>
      </span>
    )
  }
  if (cut === "start") {
    // Laid out right to left so the ellipsis lands at the start; the text
    // itself stays left to right, so slashes and dots stay where they are.
    return (
      <span data-slot="truncate-text" data-cut="start" dir="rtl" className={cn("block min-w-0 truncate text-left", className)} {...props}>
        <bdi dir="ltr">{children}</bdi>
      </span>
    )
  }
  return (
    <span data-slot="truncate-text" data-cut="end" className={cn("block min-w-0 truncate", className)} {...props}>
      {children}
    </span>
  )
}

function TruncateLine({
  className,
  children,
  tooltip,
  cut = "end",
  keep,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  children: string
  // Where the ellipsis goes; end by default.
  cut?: TruncateCut
  // Characters a middle cut keeps at the end, when the default does not fit.
  keep?: number
  // Where the full text opens, for a list that needs it somewhere else.
  tooltip?: Pick<React.ComponentProps<typeof TooltipContent>, "side" | "align" | "collisionAvoidance" | "collisionPadding" | "className">
}) {
  const [ref, lineCut] = useIsCut<HTMLSpanElement>("x", `${cut}:${keep}:${children}`)
  const middle = cut === "middle"
  // A middle cut is measured on its head, the part that gives way.
  const [headRef, headCut] = useIsCut<HTMLSpanElement>("x", `${cut}:${keep}:${children}`, !middle)
  const isCut = middle ? headCut : lineCut

  // The Tooltip is always there and only switched off while the line fits,
  // so the line is never remounted.
  return (
    <Tooltip disabled={!isCut}>
      <TooltipTrigger
        render={
          <span
            ref={ref}
            data-slot="truncate-line"
            data-cut={cut}
            dir={cut === "start" ? "rtl" : undefined}
            tabIndex={isCut ? 0 : undefined}
            className={cn(
              "block min-w-0 truncate rounded-sm text-sm outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid",
              middle && "flex",
              cut === "start" && "text-left",
              className
            )}
            {...props}
          />
        }
      >
        {middle ? (
          <>
            <span className="sr-only">{children}</span>
            <span ref={headRef} aria-hidden="true" data-truncate-head="" className="min-w-0 truncate whitespace-pre">
              {cutParts(children, "middle", keep).head}
            </span>
            <span aria-hidden="true" className="shrink-0 whitespace-pre">
              {cutParts(children, "middle", keep).tail}
            </span>
          </>
        ) : cut === "start" ? (
          <bdi dir="ltr">{children}</bdi>
        ) : (
          children
        )}
      </TooltipTrigger>
      <TooltipContent {...tooltip} className={cn("max-w-sm", tooltip?.className)}>
        {children}
      </TooltipContent>
    </Tooltip>
  )
}

export { Truncate, TruncateLine, TruncateText, type TruncateCut }
