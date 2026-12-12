"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronDownIcon, LockIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

// Exam Part: one part of an exam (Listening, Reading, Writing) as a section
// of one scrolling page. done: folds to one framed row, a tick, the part's
// name and a line ("Handed in · 10 of 10 answered"), opening again on tap.
// current: an eyebrow ("Part 2 of 3"), the name as a heading, the text to
// work from as a paper card floating in the flow (passage), then its
// questions (a QuestionList with upcoming "folded"). locked: a dashed row
// with its number, name and when it opens. Parts are 40 apart.

const examPartLabels = { name: "Part {n} · {title}", eyebrow: "Part {n} of {of}" }

function ExamPart({
  n,
  of,
  title,
  state,
  line,
  passage,
  labels: labelsProp,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  n: number
  of: number
  title: string
  state: "done" | "current" | "locked"
  line?: React.ReactNode
  passage?: { title: React.ReactNode; description?: React.ReactNode; paragraphs: string[] }
  // {n} the part, {of} the parts, {title} its name.
  labels?: Partial<typeof examPartLabels>
}) {
  const fill = (text: string) => text.replace("{n}", String(n)).replace("{of}", String(of)).replace("{title}", title)
  const labels = { ...examPartLabels, ...labelsProp }
  const [open, setOpen] = React.useState(false)
  const id = React.useId()

  if (state === "done")
    return (
      <section data-slot="exam-part" data-state="done" className={cn("flex flex-col gap-4", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-3 rounded-lg border px-4 py-3 text-start"
        >
          <CheckIcon className="size-4 text-success-ink" />
          <span className="flex flex-1 flex-col">
            <span className="text-sm font-medium text-foreground">{fill(labels.name)}</span>
            {line && <span className="text-xs text-muted-foreground">{line}</span>}
          </span>
          <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform duration-quick motion-reduce:transition-none", open && "rotate-180")} />
        </button>
        <div id={id} hidden={!open}>{children}</div>
      </section>
    )

  if (state === "locked")
    return (
      <section data-slot="exam-part" data-state="locked" className={cn("flex items-center gap-3 rounded-lg border border-dashed px-4 py-3", className)} {...props}>
        <LockIcon className="size-4 text-muted-foreground" />
        <div className="flex flex-1 flex-col">
          <h2 className="text-sm font-medium text-foreground">{fill(labels.name)}</h2>
          {line && <p className="text-xs text-muted-foreground">{line}</p>}
        </div>
      </section>
    )

  return (
    <section data-slot="exam-part" data-state="current" aria-current="step" className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-muted-foreground">{fill(labels.eyebrow)}</p>
        <h2 className="text-base font-medium text-foreground">{title}</h2>
      </div>
      {passage && (
        <Card look="paper">
          <CardHeader>
            <CardTitle>{passage.title}</CardTitle>
            {passage.description && <CardDescription>{passage.description}</CardDescription>}
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm leading-6 text-muted-foreground">
            {passage.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </CardContent>
        </Card>
      )}
      {children}
    </section>
  )
}

// ExamScoreList: an exam's parts after it is handed in, as rows on thin
// rules: the number, the name and a line, a Progress line and the score,
// or a Waiting Badge for a part still being marked.

type ExamScore = { name: string; line?: string; score?: string; value?: number }

function ExamScoreList({ parts, waitingLabel = "Waiting", className }: { parts: ExamScore[]; waitingLabel?: string; className?: string }) {
  return (
    <ol data-slot="exam-score-list" className={cn("flex flex-col border-b", className)}>
      {parts.map((p, at) => (
        <li key={p.name} className="flex items-center gap-4 border-t py-4">
          <span className="w-4 text-xs text-muted-foreground tabular-nums">{at + 1}</span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-medium text-foreground">{p.name}</span>
            {p.line && <span className="truncate text-xs text-muted-foreground">{p.line}</span>}
          </div>
          {p.value !== undefined ? <Progress value={p.value} aria-label={p.name} className="w-20 sm:w-40" /> : <Badge look="status" tone="neutral">{waitingLabel}</Badge>}
          <span className="w-16 text-end text-sm text-muted-foreground tabular-nums">{p.score}</span>
        </li>
      ))}
    </ol>
  )
}

export { ExamPart, ExamScoreList, type ExamScore }
