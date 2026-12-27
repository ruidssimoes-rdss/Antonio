"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { Progress } from "@/components/ui/progress"
import { QuestionDisc } from "@/components/ui/question"

// Course Outline: the lessons of a chapter (or the chapters of a course) as
// rows 64 tall on thin rules. Each row: its number, its title at 17 and a
// quiet line (time, questions), and an end. done: a filled disc with a
// tick. current: the number in the brand, the title at weight 500, a
// Progress line in place of the quiet line when given, and the app's
// action at the end (Continue). next: as done, without the disc. locked:
// the row dimmed and "Locked" at the end unless the app gives its own end
// ("After 3.4"). Each title can be a link (href); the current row carries
// aria-current.
// look "route" is the parts of one chapter as stops on a line, with no
// rules: a filled dot is done, the current one is in the brand with a soft
// ring, the next are outlined. Numbers are not drawn. meta is the line under
// the title (the title in the other language, with metaLang) and end the
// time. fold closes the stops behind one row that says where you are; it
// opens on a press, and with fold.until "md" the stops stand open on their
// own from 768.

type CourseOutlineItem = {
  id: string
  number: string
  title: string
  meta?: string
  metaLang?: string
  status: "done" | "current" | "next" | "locked"
  // The current row: how far, 0 to 100.
  progress?: number
  href?: string
  end?: React.ReactNode
}

type CourseOutlineFold = {
  // Where you are: the part's name, and "Part 3 of 5".
  title: string
  note?: string
  defaultOpen?: boolean
  // From 768 the stops always show, and the row that folds them leaves.
  until?: "md"
}

function CourseOutline({
  items,
  look = "rows",
  fold,
  doneLabel = "Done",
  lockedLabel = "Locked",
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & {
  items: CourseOutlineItem[]
  look?: "rows" | "route"
  // look "route": close the stops behind one row.
  fold?: CourseOutlineFold
  doneLabel?: string
  lockedLabel?: string
}) {
  const [open, setOpen] = React.useState(fold?.defaultOpen ?? false)
  const id = React.useId()

  if (look === "route") {
    const stops = (
      <ol
        id={id}
        data-slot="course-outline"
        data-look="route"
        className={cn("flex flex-col", fold && "border-t pt-4 pb-1", fold && !open && (fold.until ? "max-md:hidden" : "hidden"), fold?.until && "md:border-t-0 md:pt-0", !fold && className)}
        {...props}
      >
        {items.map((item) => {
          const current = item.status === "current"
          const locked = item.status === "locked"
          const Title = item.href && !locked ? "a" : "span"
          return (
            <li key={item.id} data-status={item.status} aria-current={current ? "step" : undefined} className={cn("group/stop relative flex gap-3 rounded-lg has-focus-visible:ring-3 has-focus-visible:ring-ring/50", locked && "opacity-50")}>
              <span aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center gap-1 pt-1.75">
                <span className={cn("size-2.5 shrink-0 rounded-full", item.status === "done" ? "bg-foreground" : current ? "bg-primary ring-4 ring-primary/20" : "border-2 border-control-edge")} />
                <span className="-mb-1 w-px flex-1 bg-border group-last/stop:hidden" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col pb-5 group-last/stop:pb-2">
                <Title href={Title === "a" ? item.href : undefined} className={cn("wrap-break-word text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium text-foreground outline-none", Title === "a" && "after:absolute after:inset-0 hover:underline hover:underline-offset-4")}>
                  {item.title}
                  {item.status === "done" && <span className="sr-only">, {doneLabel}</span>}
                </Title>
                {item.meta && <span lang={item.metaLang} className="text-sm text-muted-foreground">{item.meta}</span>}
              </div>
              {(item.end || locked) && <span className="relative z-10 shrink-0 pt-0.5 text-sm text-muted-foreground tabular-nums">{item.end ?? lockedLabel}</span>}
            </li>
          )
        })}
      </ol>
    )
    if (!fold) return stops
    return (
      <div data-slot="course-outline-fold" className={className}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((was) => !was)}
          className={cn("flex w-full items-center justify-between gap-3 rounded-lg py-4 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/50", fold.until && "md:hidden")}
        >
          <span className="flex min-w-0 flex-col">
            <span className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium text-foreground">{fold.title}</span>
            {fold.note && <span className="text-sm text-muted-foreground tabular-nums">{fold.note}</span>}
          </span>
          <ChevronDownIcon className={cn("size-4.5 shrink-0 text-muted-foreground transition-transform duration-quick motion-reduce:transition-none", open && "rotate-180")} />
        </button>
        {stops}
      </div>
    )
  }

  return (
    <ol data-slot="course-outline" className={cn("flex flex-col border-b", className)} {...props}>
      {items.map((item) => {
        const current = item.status === "current"
        const locked = item.status === "locked"
        const Title = item.href && !locked ? "a" : "span"
        return (
          <li key={item.id} data-status={item.status} aria-current={current ? "step" : undefined} className={cn("relative flex min-h-16 items-center gap-4 border-t py-3", locked && "opacity-50")}>
            <span className={cn("w-8 shrink-0 text-sm tabular-nums", current ? "font-medium text-primary" : "text-muted-foreground")}>{item.number}</span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Title href={Title === "a" ? item.href : undefined} className={cn("wrap-break-word text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground", current && "font-medium", Title === "a" && "after:absolute after:inset-0 hover:underline hover:underline-offset-4")}>{item.title}</Title>
              {current && item.progress !== undefined ? (
                <Progress value={item.progress} aria-label={item.title} className="mt-1 max-w-48" />
              ) : item.meta ? (
                <span className="text-sm text-muted-foreground">{item.meta}</span>
              ) : null}
            </div>
            <div className="relative z-10 flex items-center gap-2">
              {item.status === "done" && <QuestionDisc result="right" label={doneLabel} />}
              {item.end ?? (locked && <span className="text-xs text-muted-foreground">{lockedLabel}</span>)}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { CourseOutline, type CourseOutlineItem }
