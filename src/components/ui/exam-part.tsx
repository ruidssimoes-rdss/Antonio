"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronDownIcon, LockIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { QuestionDisc } from "@/components/ui/question"

// Exam Part: one part of an exam (Listening, Reading, Writing) as a section
// of one scrolling page. done: folds to one row on a thin rule, a filled
// disc with a tick, the part's name and a line ("Handed in · 10 of 10
// answered"), opening again on tap. current: a quiet line ("Part 2 of 3"),
// the name as a heading at 24, the text to work from as a paper card
// floating in the flow (passage, its body at 16 on 26 in ink), then its
// questions (a QuestionList with upcoming "folded"), then foot (Hand in
// the part, where a phone has no room for it in the sticky row). locked: a
// dimmed row with a lock, the name and when it opens. Parts are 40 apart.

const examPartLabels = { name: "Part {n} · {title}", eyebrow: "Part {n} of {of}" }

function ExamPart({
  n,
  of,
  title,
  state,
  line,
  passage,
  foot,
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
  passage?: { title: React.ReactNode; description?: React.ReactNode; paragraphs: string[]; lang?: string }
  // Under the questions of the current part: Hand in on a phone.
  foot?: React.ReactNode
  // {n} the part, {of} the parts, {title} its name.
  labels?: Partial<typeof examPartLabels>
}) {
  const fill = (text: string) => text.replace("{n}", String(n)).replace("{of}", String(of)).replace("{title}", title)
  const labels = { ...examPartLabels, ...labelsProp }
  const [open, setOpen] = React.useState(false)
  const id = React.useId()

  if (state === "done")
    return (
      <section data-slot="exam-part" data-state="done" className={cn("flex flex-col border-b", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 flex-wrap items-center gap-x-3 gap-y-1 py-3 text-start"
        >
          <QuestionDisc result="right" />
          <span className="flex-1 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-foreground">{fill(labels.name)}</span>
          {line && <span className="text-sm text-muted-foreground max-sm:order-last max-sm:basis-full max-sm:ps-8">{line}</span>}
          <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform duration-quick motion-reduce:transition-none", open && "rotate-180")} />
        </button>
        <div id={id} hidden={!open} className="pb-6">{children}</div>
      </section>
    )

  if (state === "locked")
    return (
      <section data-slot="exam-part" data-state="locked" className={cn("flex min-h-14 flex-wrap items-center gap-x-3 gap-y-1 border-y py-3 opacity-60", className)} {...props}>
        <LockIcon className="size-5 text-muted-foreground" />
        <h2 className="flex-1 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-foreground">{fill(labels.name)}</h2>
        {line && <p className="text-sm text-muted-foreground max-sm:basis-full max-sm:ps-8">{line}</p>}
      </section>
    )

  return (
    <section data-slot="exam-part" data-state="current" aria-current="step" className={cn("flex flex-col gap-5 pt-8", className)} {...props}>
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">{fill(labels.eyebrow)}</p>
        <h2 className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground">{title}</h2>
      </div>
      {passage && (
        <div data-slot="exam-part-passage" className="rounded-xl border border-popover-border bg-popover p-5 shadow-paper">
          <p className="text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground">{passage.title}</p>
          {passage.description && <p className="mt-1 text-sm text-muted-foreground">{passage.description}</p>}
          <div lang={passage.lang} className="mt-4 flex flex-col gap-3 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-foreground">
            {passage.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      )}
      {children}
      {foot && <div data-slot="exam-part-foot" className="flex flex-wrap gap-2 [&>[data-slot=button]]:h-11 [&>[data-slot=button]]:px-5 [&>[data-slot=button]]:text-copy">{foot}</div>}
    </section>
  )
}

// ExamScoreList: an exam's parts after it is handed in, as rows 64 tall on
// thin rules: the number, the name at 17 and a line, a Progress line and
// the score, or a Waiting Badge for a part still being marked.

type ExamScore = { name: string; line?: string; score?: string; value?: number }

function ExamScoreList({ parts, waitingLabel = "Waiting", className }: { parts: ExamScore[]; waitingLabel?: string; className?: string }) {
  return (
    <ol data-slot="exam-score-list" className={cn("flex flex-col border-b", className)}>
      {parts.map((p, at) => (
        <li key={p.name} className="flex min-h-16 items-center gap-4 border-t py-3">
          <span className="w-8 text-sm text-muted-foreground tabular-nums">{at + 1}</span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground">{p.name}</span>
            {p.line && <span className="mt-0.5 truncate text-sm text-muted-foreground">{p.line}</span>}
          </div>
          {p.value !== undefined ? <Progress value={p.value} aria-label={p.name} className="w-20 sm:w-32" /> : <Badge look="status" tone="neutral">{waitingLabel}</Badge>}
          {p.value !== undefined && <span className="w-14 text-end text-sm text-muted-foreground tabular-nums">{p.score}</span>}
        </li>
      ))}
    </ol>
  )
}

export { ExamPart, ExamScoreList, type ExamScore }
