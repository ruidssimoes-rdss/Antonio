"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronDownIcon, CloseIcon, TriangleAlertIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

// Question: practice and exams as one scrolling page, not one question per
// screen. QuestionList holds them on thin rules under a sticky head (the
// title, then a Progress line or, with marks, one dash per question in its
// result's colour, the count, and an end slot for a Timer or Hand in; with
// no questions in it, the head alone is a sticky row for a whole exam). Each
// Question is in one of three states. open: the one to answer now, its
// number in ink, its kind as a quiet line, then whatever the app puts in
// (a QuestionPrompt at 20, QuestionChoice rows, a QuestionGap, an Answer
// Field, the Check button). answered: it folds to one line, the number, the
// prompt cut to fit, the answer in the success or destructive ink (from 640)
// and a filled disc with a tick or a cross (no disc and a quiet answer
// without a result, in an exam not yet marked); a tap opens it again to see
// why;
// result "almost" (a slip of an accent or a letter) shows the answer and its
// disc in the warning colour. waiting: what comes later. With upcoming
// "shown" (the default) it shows dimmed and inert, so the whole page can be
// read ahead; with upcoming "folded" it is one quiet line with its number
// and kind, for exams where reading ahead is not wanted.
// QuestionChoice is the choose one kind: framed rows 48 tall with a key A to
// D (keys 1 to 9 pick too); once checked, the right row fills with the
// success tint and a tick, a wrong pick with the destructive tint and a
// cross, the rest rest. QuestionGap is the fill the gap kind: the sentence
// with its gap drawn as a line, the choices as outline buttons 40 tall under
// it; once checked, the word sits in the gap in the success ink.
// QuestionFeedback is the tinted box under a checked answer.

type QuestionUpcoming = "shown" | "folded"
const UpcomingContext = React.createContext<QuestionUpcoming>("shown")

function QuestionList({
  title,
  value,
  count,
  upcoming = "shown",
  sticky = true,
  marks,
  end,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  // Without a title there is no head: a review of answers.
  title?: React.ReactNode
  // Done so far, 0 to 100.
  value?: number
  // "4 of 8".
  count?: React.ReactNode
  upcoming?: QuestionUpcoming
  sticky?: boolean
  // One dash per question in place of the Progress line.
  marks?: QuestionMark[]
  // After the count: a Timer, a Hand in button.
  end?: React.ReactNode
}) {
  return (
    <UpcomingContext.Provider value={upcoming}>
      <section data-slot="question-list" className={cn("flex flex-col", className)} {...props}>
        {(title || marks) && (
          <div data-slot="question-list-head" className={cn("z-10 flex min-h-14 items-center gap-4 bg-background py-3", sticky && "sticky top-0", !children && "border-b")}>
            {title && <p className={cn("min-w-0 truncate text-sm font-medium text-foreground", marks && "max-md:hidden")}>{title}</p>}
            {marks ? (
              <QuestionMarks marks={marks} className="flex-1" />
            ) : (
              value !== undefined && <Progress value={value} aria-label="Done" className="ms-auto w-24 sm:w-40" />
            )}
            {count && <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums">{count}</span>}
            {end && <div className="flex shrink-0 items-center gap-2">{end}</div>}
          </div>
        )}
        {children && <ol className="flex flex-col border-b">{children}</ol>}
      </section>
    </UpcomingContext.Provider>
  )
}

function Question({
  n,
  kind,
  prompt,
  state,
  result,
  answer,
  labels = { right: "Right", wrong: "Wrong" },
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "prompt"> & {
  n: number
  kind: string
  // The question in one line: shown when it is answered or waiting.
  prompt?: React.ReactNode
  state: "open" | "answered" | "waiting"
  result?: "right" | "almost" | "wrong"
  answer?: React.ReactNode
  labels?: { right: string; wrong: string; almost?: string }
}) {
  const upcoming = React.useContext(UpcomingContext)
  const [again, setAgain] = React.useState(false)
  const id = React.useId()

  if (state === "answered") {
    const right = result !== "wrong"
    return (
      <li data-slot="question" data-state="answered" data-result={result} className={cn("border-t", className)} {...props}>
        <button
          type="button"
          aria-expanded={again}
          aria-controls={id}
          onClick={() => setAgain((open) => !open)}
          className="flex min-h-12 w-full items-center gap-3 py-3 text-start"
        >
          <span className="w-5 text-sm text-muted-foreground tabular-nums">{n}</span>
          <span className="min-w-0 flex-1 truncate text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{prompt}</span>
          {answer && (
            <span className={cn("text-[length:var(--text-copy)] leading-(--text-copy--line-height) whitespace-nowrap max-sm:hidden", !result ? "text-muted-foreground" : result === "almost" ? "text-warning-ink" : right ? "text-success-ink" : "text-destructive-ink")}>{answer}</span>
          )}
          {result && <QuestionDisc result={result} label={result === "almost" ? (labels.almost ?? "Almost") : right ? labels.right : labels.wrong} />}
          <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform duration-quick motion-reduce:transition-none", again && "rotate-180")} />
        </button>
        <div id={id} hidden={!again} className="flex flex-col gap-4 ps-8 pb-6">{children}</div>
      </li>
    )
  }

  if (state === "waiting" && upcoming === "folded") {
    return (
      <li data-slot="question" data-state="waiting" className={cn("flex min-h-12 items-center gap-3 border-t py-3", className)} {...props}>
        <span className="w-5 text-sm text-muted-foreground tabular-nums">{n}</span>
        <span className="flex-1 text-sm text-muted-foreground">{kind}</span>
      </li>
    )
  }

  const waiting = state === "waiting"
  return (
    <li
      data-slot="question"
      data-state={state}
      aria-current={waiting ? undefined : "step"}
      inert={waiting}
      className={cn("flex gap-3 border-t py-8", waiting && "opacity-45", className)}
      {...props}
    >
      <span className={cn("w-5 pt-0.5 text-sm tabular-nums", waiting ? "text-muted-foreground" : "font-medium text-foreground")}>{n}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <p className="-mb-3.5 text-sm text-muted-foreground">{kind}</p>
        {waiting && prompt && <QuestionPrompt>{prompt}</QuestionPrompt>}
        {children}
      </div>
    </li>
  )
}

function QuestionGap({
  before,
  after,
  choices,
  value,
  onValueChange,
  checked = false,
  answer,
  className,
}: {
  before: React.ReactNode
  after?: React.ReactNode
  choices: string[]
  value?: string
  onValueChange?: (value: string) => void
  // Once checked, the right word fills the gap and the other choices rest.
  checked?: boolean
  answer?: string
  className?: string
}) {
  const shown = checked ? answer : value
  const right = checked && value === answer
  return (
    <div data-slot="question-gap" className={cn("flex flex-col gap-4", className)}>
      <p className="text-[length:var(--text-lead)] leading-10 text-foreground">
        {before}{" "}
        <span
          className={cn(
            "inline-flex min-w-20 justify-center border-b-2 px-1",
            checked ? (right ? "border-success-ink text-success-ink" : "border-destructive-ink text-destructive-ink") : shown ? "border-foreground" : "border-control-edge"
          )}
        >
          {shown ?? " "}
        </span>
        {after}
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choices">
        {choices.map((choice) => (
          <Button
            key={choice}
            variant="outline"
            aria-pressed={value === choice}
            disabled={checked && choice !== answer}
            onClick={() => onValueChange?.(choice)}
            className={cn("h-10 px-4 text-[length:var(--text-copy)] leading-(--text-copy--line-height)", checked && choice === answer && "border-success-ink text-success-ink")}
          >
            {choice}
          </Button>
        ))}
      </div>
    </div>
  )
}

function QuestionFeedback({ result, title, children }: { result: "right" | "almost" | "wrong"; title: string; children?: React.ReactNode }) {
  const Icon = result === "wrong" ? CloseIcon : result === "almost" ? TriangleAlertIcon : CheckIcon
  return (
    <div
      data-slot="question-feedback"
      data-result={result}
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-2xl p-4",
        result === "right" && "bg-success-subtle",
        result === "almost" && "bg-warning-subtle",
        result === "wrong" && "bg-[color-mix(in_oklab,var(--destructive)_9%,var(--background))]"
      )}
    >
      <Icon className={cn("mt-0.5 size-5 shrink-0", tone[result])} />
      <div className="min-w-0 text-[length:var(--text-copy)] leading-(--text-copy--line-height)">
        <p className={cn("font-medium", tone[result])}>{title}</p>
        {children && <div className="mt-1 text-foreground">{children}</div>}
      </div>
    </div>
  )
}

const tone = { right: "text-success-ink", almost: "text-warning-ink", wrong: "text-destructive-ink" }

// The question itself, at the lead step, for the open question.
function QuestionPrompt({ className, lang, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="question-prompt" lang={lang} className={cn("text-[length:var(--text-lead)] leading-(--text-lead--line-height) font-medium text-foreground", className)} {...props} />
}

type QuestionMark = "right" | "almost" | "wrong" | "answered" | "open" | "todo"

// One dash per question: right, almost and wrong in their colours, the open one in the brand,
// answered in ink where nothing is marked yet.
function QuestionMarks({ marks, className, ...props }: React.ComponentProps<"div"> & { marks: QuestionMark[] }) {
  const done = marks.filter((m) => m === "right" || m === "almost" || m === "wrong" || m === "answered").length
  return (
    <div data-slot="question-marks" role="img" aria-label={`${done} of ${marks.length} answered`} className={cn("flex min-w-0 gap-1", className)} {...props}>
      {marks.map((mark, i) => (
        <span
          key={i}
          className={cn(
            "h-1.5 min-w-1 flex-1 rounded-full",
            mark === "right" && "bg-success",
            mark === "almost" && "bg-warning",
            mark === "wrong" && "bg-destructive",
            mark === "answered" && "bg-foreground",
            mark === "open" && "bg-primary",
            mark === "todo" && "bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]"
          )}
        />
      ))}
    </div>
  )
}

// A filled disc: a tick on success, a tick on warning (almost), a cross on destructive.
function QuestionDisc({ result, label, className }: { result: "right" | "almost" | "wrong"; label?: string; className?: string }) {
  return (
    <span
      data-slot="question-disc"
      role="img"
      aria-label={label}
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full text-background [&_svg]:size-3",
        result === "right" && "bg-success",
        result === "almost" && "bg-warning",
        result === "wrong" && "bg-destructive",
        className
      )}
    >
      {result === "wrong" ? <CloseIcon /> : <CheckIcon />}
    </span>
  )
}

function QuestionChoice({
  choices,
  value,
  onValueChange,
  checked = false,
  answer,
  labels = { yours: "Your answer" },
  name,
  className,
}: {
  choices: React.ReactNode[]
  // The index picked.
  value?: number
  onValueChange?: (value: number) => void
  // Once checked, the right row and a wrong pick show; the rest rest.
  checked?: boolean
  answer?: number
  labels?: { yours: string }
  name?: string
  className?: string
}) {
  const auto = React.useId()
  const group = name ?? auto
  return (
    <div
      data-slot="question-choice"
      role="radiogroup"
      className={cn("flex flex-col gap-2", className)}
      onKeyDown={(event) => {
        const n = Number(event.key)
        if (!checked && n >= 1 && n <= choices.length) onValueChange?.(n - 1)
      }}
    >
      {choices.map((choice, i) => {
        const right = checked && i === answer
        const wrong = checked && i === value && i !== answer
        const rest = checked && !right && !wrong
        const picked = !checked && i === value
        return (
          <label
            key={i}
            data-state={right ? "right" : wrong ? "wrong" : picked ? "picked" : undefined}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-foreground transition-colors duration-quick has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none",
              !checked && "hover:bg-accent",
              picked && "border-foreground",
              right && "border-success bg-success-subtle",
              wrong && "border-destructive bg-[color-mix(in_oklab,var(--destructive)_8%,var(--background))]",
              rest && "cursor-default opacity-60",
              !right && !wrong && !picked && "border-border"
            )}
          >
            <input
              type="radio"
              name={group}
              className="sr-only"
              checked={i === value}
              disabled={checked}
              onChange={() => onValueChange?.(i)}
            />
            <span
              aria-hidden
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-medium [&_svg]:size-3.5",
                right ? "border-success bg-success text-background" : wrong ? "border-destructive bg-destructive text-background" : picked ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground"
              )}
            >
              {right ? <CheckIcon /> : wrong ? <CloseIcon /> : String.fromCharCode(65 + i)}
            </span>
            <span className="flex-1">{choice}</span>
            {wrong && <span className="text-xs text-destructive-ink">{labels.yours}</span>}
          </label>
        )
      })}
    </div>
  )
}

export {
  Question,
  QuestionList,
  QuestionGap,
  QuestionFeedback,
  QuestionPrompt,
  QuestionMarks,
  QuestionDisc,
  QuestionChoice,
  type QuestionUpcoming,
  type QuestionMark,
}
