import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"
import { Progress } from "@/components/ui/progress"

// Course Outline: the lessons of a chapter (or the chapters of a course) as
// rows on thin rules. Each row: its number, its title and a quiet line
// (time, questions), and an end. done: a tick. current: the title and
// number in ink, a Progress line in place of the quiet line, and the app's
// action at the end (Continue). next: the title in grey. locked: the title
// in grey and a note at the end (a Badge: "After 3.4"). Each title can be a
// link (href); the current row carries aria-current.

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
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & { items: CourseOutlineItem[]; doneLabel?: string }) {
  return (
    <ol data-slot="course-outline" className={cn("flex flex-col border-b", className)} {...props}>
      {items.map((item) => {
        const current = item.status === "current"
        const quiet = item.status === "next" || item.status === "locked"
        const Title = item.href ? "a" : "span"
        return (
          <li key={item.id} aria-current={current ? "step" : undefined} className="flex items-center gap-3 border-t py-4">
            <span className={cn("w-7 shrink-0 text-xs tabular-nums", current ? "font-medium text-foreground" : "text-muted-foreground")}>{item.number}</span>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Title href={item.href} className={cn("truncate text-sm", quiet ? "text-muted-foreground" : "font-medium text-foreground")}>{item.title}</Title>
              {current && item.progress !== undefined ? (
                <Progress value={item.progress} aria-label={item.title} className="max-w-48" />
              ) : item.meta ? (
                <span className="text-xs text-muted-foreground">{item.meta}</span>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              {item.status === "done" && <CheckIcon className="size-4 text-success-ink" aria-label={doneLabel} />}
              {item.end}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { CourseOutline, type CourseOutlineItem }
