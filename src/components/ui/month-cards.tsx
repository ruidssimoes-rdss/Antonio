"use client"

import * as React from "react"
import { cn } from "cn"

import { CloseIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Month Cards: a month where a day that holds something shows its picture.
// Pressed, the day itself grows into its details over the month, and folds
// back into its place. Calendar is for picking a date and Schedule for the
// hours; this is for looking forward to things.
// Escape folds it. Reduced motion: it opens and closes at once.

type MonthEvent = { day: number; title: string; time?: string; picture: string; children?: React.ReactNode }

const opening = { duration: 400, easing: "cubic-bezier(.25, 1.05, .35, 1)", fill: "both" } as const

function MonthCards({
  month,
  events,
  today,
  weekStart = 1,
  locale = "en-GB",
  closeLabel = "Close",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // Any date in the month.
  month: Date
  events: MonthEvent[]
  // The number of today, when it is in this month.
  today?: number
  // 0 for Sunday, 1 for Monday.
  weekStart?: number
  locale?: string
  closeLabel?: string
}) {
  const [open, setOpen] = React.useState<MonthEvent | null>(null)
  const [seen, setSeen] = React.useState<number[]>([])
  const root = React.useRef<HTMLDivElement>(null)
  const card = React.useRef<HTMLDivElement>(null)
  const from = React.useRef<HTMLElement | null>(null)
  const [year, index] = [month.getFullYear(), month.getMonth()]
  const days = new Date(year, index + 1, 0).getDate()
  const lead = (new Date(year, index, 1).getDay() - weekStart + 7) % 7
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow" })
  const name = new Intl.DateTimeFormat(locale, { month: "long" }).format(month)

  // Where the day stands, as the part of the card that shows.
  const frames = React.useCallback(() => {
    const cell = from.current?.getBoundingClientRect()
    const box = card.current?.getBoundingClientRect()
    if (!cell || !box) return null
    const inset = `inset(${cell.top - box.top}px ${box.right - cell.right}px ${box.bottom - cell.bottom}px ${cell.left - box.left}px round 8px)`
    return [{ clipPath: inset }, { clipPath: "inset(0px 0px 0px 0px round 12px)" }]
  }, [])

  React.useLayoutEffect(() => {
    if (!open || !card.current) return
    const steps = frames()
    if (steps && !prefersReducedMotion(card.current)) card.current.animate(steps, opening)
    card.current.querySelector("button")?.focus({ preventScroll: true })
  }, [open, frames])

  const close = () => {
    if (!open) return
    const done = () => {
      setSeen((list) => [...list, open.day])
      setOpen(null)
      from.current?.focus({ preventScroll: true })
    }
    const steps = frames()
    if (!steps || !card.current || prefersReducedMotion(card.current)) return done()
    card.current.animate(steps.reverse(), { ...opening, duration: 300 }).onfinish = done
  }

  return (
    <div ref={root} data-slot="month-cards" className={cn("relative w-full rounded-xl bg-card p-4 ring-1 ring-(--raised-edge)", className)} {...props}>
      <div inert={Boolean(open)} className={cn("transition-opacity duration-move ease-even", open && "opacity-30")}>
        <h3 className="pb-3 text-sm font-medium first-letter:uppercase">{name}</h3>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="pb-1 text-center text-xs text-muted-foreground">
              {weekday.format(new Date(2023, 0, 1 + weekStart + i))}
            </span>
          ))}
          {Array.from({ length: days }, (_, i) => {
            const day = i + 1
            const event = events.find((item) => item.day === day)
            const place = i === 0 ? { gridColumnStart: lead + 1 } : undefined
            if (!event)
              return (
                <span key={day} style={place} className={cn("aspect-square p-1.5 text-xs", day === today && "rounded-lg bg-secondary font-medium")}>
                  {day}
                </span>
              )
            return (
              <button
                key={day}
                type="button"
                style={place}
                aria-label={`${day} ${name}, ${event.title}`}
                onClick={(click) => {
                  from.current = click.currentTarget
                  setOpen(event)
                }}
                className="relative aspect-square overflow-hidden rounded-lg p-1.5 text-left text-xs text-on-scrim outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={event.picture} alt="" className="absolute inset-0 size-full object-cover" />
                <span className="absolute inset-0 bg-linear-to-b from-scrim to-transparent" />
                <span className="absolute top-1.5 left-1.5">{day}</span>
                {!seen.includes(day) && <span className="absolute right-1.5 bottom-1.5 size-1.5 rounded-full bg-on-scrim" />}
              </button>
            )
          })}
        </div>
      </div>
      {open && (
        <div
          ref={card}
          role="dialog"
          aria-label={open.title}
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="absolute inset-3 flex flex-col overflow-hidden rounded-xl bg-popover text-sm text-popover-foreground"
        >
          <div className="relative min-h-24 flex-1 overflow-hidden text-on-scrim">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.picture} alt="" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-scrim to-transparent" />
            <span className="absolute bottom-3 left-4 text-figure font-(--weight-display)">{open.day}</span>
            <Button size="icon" variant="surface" aria-label={closeLabel} onClick={close} className="absolute top-3 right-3">
              <CloseIcon />
            </Button>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <div>
              <p className="text-lead">{open.title}</p>
              {open.time && <p className="text-muted-foreground">{open.time}</p>}
            </div>
            {open.children}
          </div>
        </div>
      )}
    </div>
  )
}

export { MonthCards }
export type { MonthEvent }
