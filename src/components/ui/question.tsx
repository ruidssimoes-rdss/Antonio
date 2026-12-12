"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronDownIcon, CloseIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

// Question: practice and exams as one scrolling page, not one question per
// screen. QuestionList holds them on thin rules under a sticky head (the
// title, a Progress line and the count). Each Question is in one of three
// states. open: the one to answer now, its number in ink, its kind as an
// eyebrow, then whatever the app puts in (a prompt, Radio Group cards, a
// QuestionGap, an Input, the Check button). answered: it folds to one line,
// the number, the prompt cut to fit, the answer in the success or
// destructive ink (from 640) and a tick or a cross; a tap opens it again to
// see why; result "almost" (a slip of an accent or a letter) shows the
// answer and its tick in the warning ink. waiting: what comes later. With upcoming "shown" (the default)
// it shows dimmed and inert, so the whole page can be read ahead; with
// upcoming "folded" it is one quiet line with its number and kind, for
// exams where reading ahead is not wanted.
// QuestionGap is the fill the gap kind: the sentence with its gap drawn as
// a line, the choices as outline buttons under it; once checked, the word
// sits in the gap in the success ink. QuestionFeedback is the line under a
// checked answer.

type QuestionUpcoming = "shown" | "folded"
const UpcomingContext = React.createContext<QuestionUpcoming>("shown")

function QuestionList({
  title,
  value,
  count,
  upcoming = "shown",
  sticky = true,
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
}) {
  return (
    <UpcomingContext.Provider value={upcoming}>
      <section data-slot="question-list" className={cn("flex flex-col", className)} {...props}>
        {title && (
          <div data-slot="question-list-head" className={cn("z-10 flex items-center gap-4 bg-background py-3", sticky && "sticky top-0")}>
            <p className="min-w-0 truncate text-sm font-medium text-foreground">{title}</p>
            {value !== undefined && <Progress value={value} aria-label="Done" className="ms-auto w-24 sm:w-40" />}
            {count && <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{count}</span>}
          </div>
        )}
        <ol className="flex flex-col border-b">{children}</ol>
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
          className="flex w-full items-center gap-3 py-3 text-start"
        >
          <span className="w-5 text-xs text-muted-foreground tabular-nums">{n}</span>
          <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{prompt}</span>
          {answer && (
            <span className={cn("text-sm whitespace-nowrap max-sm:hidden", result === "almost" ? "text-warning-ink" : right ? "text-success-ink" : "text-destructive-ink")}>{answer}</span>
          )}
          {result === "almost" ? (
            <CheckIcon className="size-4 text-warning-ink" role="img" aria-hidden={false} aria-label={labels.almost ?? "Almost"} />
          ) : right ? (
            <CheckIcon className="size-4 text-success-ink" aria-label={labels.right} />
          ) : (
            <CloseIcon className="size-4 text-destructive-ink" aria-label={labels.wrong} />
          )}
          <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform duration-quick motion-reduce:transition-none", again && "rotate-180")} />
        </button>
        <div id={id} hidden={!again} className="flex flex-col gap-4 ps-8 pb-6">{children}</div>
      </li>
    )
  }

  if (state === "waiting" && upcoming === "folded") {
    return (
      <li data-slot="question" data-state="waiting" className={cn("flex items-center gap-3 border-t py-3", className)} {...props}>
        <span className="w-5 text-xs text-muted-foreground tabular-nums">{n}</span>
        <span className="flex-1 text-xs text-muted-foreground">{kind}</span>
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
      className={cn("flex gap-3 border-t py-6", waiting && "opacity-50", className)}
      {...props}
    >
      <span className={cn("w-5 pt-0.5 text-sm tabular-nums", waiting ? "text-muted-foreground" : "font-medium text-foreground")}>{n}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <p className="text-xs font-medium text-muted-foreground">{kind}</p>
        {waiting && prompt && <p className="text-sm font-medium text-foreground">{prompt}</p>}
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
      <p className="text-lg leading-9 text-foreground">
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
            className={cn(checked && choice === answer && "border-success-ink text-success-ink")}
          >
            {choice}
          </Button>
        ))}
      </div>
    </div>
  )
}

function QuestionFeedback({ result, title, children }: { result: "right" | "almost" | "wrong"; title: string; children?: React.ReactNode }) {
  return (
    <div data-slot="question-feedback" role="status" className="flex items-start gap-2">
      {result === "wrong" ? (
        <CloseIcon className="mt-0.5 size-4 shrink-0 text-destructive-ink" />
      ) : (
        <CheckIcon className={cn("mt-0.5 size-4 shrink-0", result === "almost" ? "text-warning-ink" : "text-success-ink")} />
      )}
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{title}</span> {children}
      </p>
    </div>
  )
}

export { Question, QuestionList, QuestionGap, QuestionFeedback, type QuestionUpcoming }
