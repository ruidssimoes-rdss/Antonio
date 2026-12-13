import * as React from "react"
import { cn } from "cn"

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

type CourseOutlineItem = {
  id: string
  number: string
  title: string
  meta?: string
  status: "done" | "current" | "next" | "locked"
  // The current row: how far, 0 to 100.
  progress?: number
  href?: string
  end?: React.ReactNode
}

function CourseOutline({
  items,
  doneLabel = "Done",
  lockedLabel = "Locked",
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & { items: CourseOutlineItem[]; doneLabel?: string; lockedLabel?: string }) {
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
              <Title href={Title === "a" ? item.href : undefined} className={cn("truncate text-[length:var(--text-book)] leading-(--text-book--line-height) leading-6 text-foreground", current && "font-medium", Title === "a" && "after:absolute after:inset-0 hover:underline hover:underline-offset-4")}>{item.title}</Title>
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
