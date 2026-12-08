"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

// A small mark and its invisible hit area, both measured from the page: the
// mark's own box, and its after: area (absolute, set by its insets around the
// padding box). The hit area is outlined in cobalt dashes, under the mark.
// Without an after: area the outline is the control's own box.

type Measured = { seen: { width: number; height: number }; hit: { top: number; left: number; width: number; height: number } }

const round = (value: number) => Math.round(value * 10) / 10

function measure(el: HTMLElement): Measured {
  const box = el.getBoundingClientRect()
  const after = getComputedStyle(el, "::after")
  const seen = { width: round(box.width), height: round(box.height) }
  // Offsets from the wrapper, which is the mark's offset parent.
  if (after.position !== "absolute") return { seen, hit: { top: el.offsetTop, left: el.offsetLeft, ...seen } }
  const [top, right, bottom, left] = [after.top, after.right, after.bottom, after.left].map((value) => parseFloat(value) || 0)
  return {
    seen,
    hit: {
      top: el.offsetTop + el.clientTop + top,
      left: el.offsetLeft + el.clientLeft + left,
      width: round(el.clientWidth - left - right),
      height: round(el.clientHeight - top - bottom),
    },
  }
}

function HitTarget({
  name,
  of,
  children,
  note,
}: {
  name: string
  // The mark inside children, as a selector.
  of: string
  children: ReactNode
  note: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const [measured, setMeasured] = useState<Measured | null>(null)

  useLayoutEffect(() => {
    const el = root.current?.querySelector<HTMLElement>(of)
    if (!el) return
    const update = () => setMeasured(measure(el))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    void document.fonts.ready.then(update)
    return () => observer.disconnect()
  }, [of])

  const hasArea = measured !== null && (measured.hit.width !== measured.seen.width || measured.hit.height !== measured.seen.height)
  const reading =
    measured === null
      ? " "
      : hasArea
        ? `${measured.seen.width === measured.seen.height ? measured.seen.width : `${measured.seen.width} by ${measured.seen.height}`} seen, ${measured.hit.width} by ${measured.hit.height} hit`
        : `${measured.seen.width} by ${measured.seen.height}`

  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-md border border-border p-5">
      <div className="flex h-18 items-center justify-center rounded-md border border-border bg-background">
        <div ref={root} className="relative flex">
          {measured && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-xs border border-dashed border-cobalt bg-cobalt-subtle"
              style={{
                top: measured.hit.top,
                left: measured.hit.left,
                width: measured.hit.width,
                height: measured.hit.height,
              }}
            />
          )}
          {children}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-5">
          <span className="font-medium">{name}</span> <span className="font-mono text-xs text-muted-foreground">{reading}</span>
        </p>
        {note}
      </div>
    </div>
  )
}

export { HitTarget }
