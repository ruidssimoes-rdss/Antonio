"use client"

import * as React from "react"
import { cn } from "cn"

// Image Compare: two images, before and after, stacked; the before image is
// cut at the handle. Drag anywhere on it (pointer or touch) to move the
// handle, or focus the handle: Arrow keys move it 5 percent, Home and End to
// either edge. Horizontal by default (before on the left), vertical with
// before on top. The handle is the Slider thumb on a 1px line. Corner labels
// say which side is which. Nothing animates: the cut follows the hand.

function ImageCompare({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  orientation = "horizontal",
  defaultPosition = 50,
  className,
  "aria-label": ariaLabel = "Before and after",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  before: React.ReactNode
  after: React.ReactNode
  beforeLabel?: string
  afterLabel?: string
  orientation?: "horizontal" | "vertical"
  defaultPosition?: number
}) {
  const vertical = orientation === "vertical"
  const [position, setPosition] = React.useState(defaultPosition)
  const box = React.useRef<HTMLDivElement>(null)
  const handle = React.useRef<HTMLDivElement>(null)

  function moveTo(clientX: number, clientY: number) {
    const rect = box.current?.getBoundingClientRect()
    if (!rect) return
    const ratio = vertical ? (clientY - rect.top) / rect.height : (clientX - rect.left) / rect.width
    setPosition(Math.max(0, Math.min(100, ratio * 100)))
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    moveTo(event.clientX, event.clientY)
    handle.current?.focus({ preventScroll: true })
    event.preventDefault()
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    moveTo(event.clientX, event.clientY)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const back = vertical ? "ArrowUp" : "ArrowLeft"
    const forward = vertical ? "ArrowDown" : "ArrowRight"
    let next: number | null = null
    if (event.key === back || event.key === (vertical ? "ArrowLeft" : "ArrowDown")) next = position - 5
    if (event.key === forward || event.key === (vertical ? "ArrowRight" : "ArrowUp")) next = position + 5
    if (event.key === "Home") next = 0
    if (event.key === "End") next = 100
    if (next === null) return
    event.preventDefault()
    setPosition(Math.max(0, Math.min(100, Math.round(next))))
  }

  const cut = vertical ? `inset(0 0 ${100 - position}% 0)` : `inset(0 ${100 - position}% 0 0)`
  const label = "pointer-events-none absolute rounded-md bg-background/80 px-2 py-0.5 text-xs text-foreground backdrop-blur-(--blur-glass)"

  return (
    <div
      ref={box}
      data-slot="image-compare"
      data-orientation={orientation}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      className={cn(
        "relative isolate aspect-[3/2] w-full overflow-hidden rounded-xl border select-none",
        vertical ? "cursor-row-resize touch-pan-x" : "cursor-col-resize touch-pan-y",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 [&>*]:size-full">{after}</div>
      <div className="absolute inset-0 [&>*]:size-full" style={{ clipPath: cut }}>
        {before}
      </div>

      <span aria-hidden="true" className={cn(label, "top-2 left-2")}>
        {beforeLabel}
      </span>
      <span aria-hidden="true" className={cn(label, vertical ? "bottom-2 left-2" : "top-2 right-2")}>
        {afterLabel}
      </span>

      {/* The line and the Slider thumb on it. */}
      <div
        aria-hidden="true"
        style={vertical ? { top: `${position}%` } : { left: `${position}%` }}
        className={cn(
          "pointer-events-none absolute bg-background shadow-thumb dark:bg-foreground",
          vertical ? "inset-x-0 h-px -translate-y-1/2" : "inset-y-0 w-px -translate-x-1/2"
        )}
      />
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-orientation={orientation}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)} percent ${beforeLabel.toLowerCase()}`}
        onKeyDown={onKeyDown}
        style={vertical ? { top: `${position}%` } : { left: `${position}%` }}
        className={cn(
          "group/handle absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center outline-none",
          vertical ? "left-1/2" : "top-1/2"
        )}
      >
        <span
          className={cn(
            "flex items-center justify-center rounded-thumb bg-background shadow-thumb group-focus-visible/handle:outline-(length:--size-focus) group-focus-visible/handle:outline-offset-1 group-focus-visible/handle:outline-ring group-focus-visible/handle:outline-solid dark:bg-foreground",
            vertical ? "h-3.5 w-(--size-thumb)" : "h-(--size-thumb) w-3.5"
          )}
        >
          <span className={cn("bg-control-edge", vertical ? "h-px w-2" : "h-2 w-px")} />
        </span>
      </div>
    </div>
  )
}

export { ImageCompare }
