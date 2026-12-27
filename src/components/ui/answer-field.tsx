"use client"

import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QuestionFeedback } from "@/components/ui/question"

// Answer Field: the typed answer for a Question. A field and Check in one
// row; once checked, the field takes the result's edge and a tinted box
// under it says so. Marking is kind: case, spaces and end punctuation never
// count, any answer in accept is right, and one that is wrong only on its
// accents is "almost", with the letters to fix underlined in the answer.
// The app keeps the score; onResult tells it what the learner got. An app
// with marking of its own passes mark: it gets the answer given and the
// right one, and says right, almost or wrong, with a note if it likes;
// undefined leaves that answer to the marking here.
// AnswerScene sets up a reply: a quiet line for the scene, then the line
// being answered as a bubble with its own listen button.

type AnswerMark = "right" | "almost" | "wrong"
// points: what it is worth, 0 to 1, where a test adds them up.
type AnswerVerdict = { mark: AnswerMark; note?: React.ReactNode; points?: number }
type AnswerMarker = (value: string, answer: string) => AnswerMark | AnswerVerdict | undefined

const plain = (text: string) =>
  text
    .toLocaleLowerCase()
    .replace(/[.,!?;:¡¿«»"“”]/g, "")
    .replace(/\s+/g, " ")
    .trim()
const bare = (text: string) => plain(text).normalize("NFD").replace(/\p{M}/gu, "")

function markAnswer(value: string, answer: string, accept: string[] = []): AnswerMark {
  const all = [answer, ...accept]
  if (all.some((one) => plain(one) === plain(value))) return "right"
  if (all.some((one) => bare(one) === bare(value))) return "almost"
  return "wrong"
}

// The app's marking first, then the one here.
function judgeAnswer(value: string, answer: string, accept?: string[], marker?: AnswerMarker): AnswerVerdict {
  const own = marker?.(value, answer)
  if (own) return typeof own === "string" ? { mark: own } : own
  return { mark: markAnswer(value, answer, accept) }
}

// The answer with the letters the learner had differently underlined.
function AnswerDiff({ answer, value }: { answer: string; value: string }) {
  const typed = [...value]
  // A letter too many or too few moves the rest along, so there is nothing to compare.
  if (plain(value).length !== plain(answer).length) return answer
  return (
    <>
      {[...answer].map((letter, at) => (
        <span
          key={at}
          className={cn(
            typed[at] !== undefined &&
              typed[at].toLocaleLowerCase() !== letter.toLocaleLowerCase() &&
              "underline decoration-warning-ink decoration-2 underline-offset-4"
          )}
        >
          {letter}
        </span>
      ))}
    </>
  )
}

const defaultLabels = {
  check: "Check",
  placeholder: "Your answer",
  field: "Your answer",
  right: "Right.",
  almost: "Almost.",
  wrong: "Not quite.",
  accent: "Mind the accent.",
  answerIs: "The answer is:",
}

function AnswerField({
  answer,
  accept,
  mark: marker,
  why,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  onResult,
  lang,
  labels: labelsProp,
  className,
}: {
  answer: string
  accept?: string[]
  // The app's own marking, in place of the one here.
  mark?: AnswerMarker
  // Why the answer is what it is: shown once checked.
  why?: React.ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  onResult?: (mark: AnswerMark, value: string) => void
  // The language the learner types in, for spelling and voice input.
  lang?: string
  labels?: Partial<typeof defaultLabels>
  className?: string
}) {
  const labels = { ...defaultLabels, ...labelsProp }
  const [valueState, setValueState] = React.useState(defaultValue)
  const [checkedState, setCheckedState] = React.useState(defaultChecked)
  const value = valueProp ?? valueState
  const checked = checkedProp ?? checkedState
  const verdict = checked ? judgeAnswer(value, answer, accept, marker) : undefined
  const mark = verdict?.mark
  const id = React.useId()

  const setValue = (next: string) => {
    if (valueProp === undefined) setValueState(next)
    onValueChange?.(next)
  }
  const check = () => {
    if (!value.trim() || checked) return
    if (checkedProp === undefined) setCheckedState(true)
    onCheckedChange?.(true)
    onResult?.(judgeAnswer(value, answer, accept, marker).mark, value)
  }

  return (
    <div data-slot="answer-field" data-mark={mark} className={cn("flex flex-col gap-4", className)}>
      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          check()
        }}
      >
        <Input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          readOnly={checked}
          placeholder={labels.placeholder}
          aria-label={labels.field}
          aria-describedby={mark ? id : undefined}
          aria-invalid={mark === "wrong" || undefined}
          lang={lang}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className={cn(
            "h-12 rounded-xl px-4 text-base md:text-[length:var(--text-body)]",
            "data-[slot=input]:read-only:not-disabled:bg-transparent data-[slot=input]:read-only:not-disabled:not-focus-visible:border-input",
            mark === "right" && "data-[slot=input]:read-only:not-disabled:not-focus-visible:border-success-ink",
            mark === "almost" && "data-[slot=input]:read-only:not-disabled:not-focus-visible:border-warning-ink"
          )}
        />
        <Button type="submit" variant="secondary" className="h-12 rounded-xl px-5 text-[length:var(--text-copy)] leading-(--text-copy--line-height)" disabled={!value.trim() || checked}>
          {labels.check}
        </Button>
      </form>
      {mark && (
        <div id={id} data-slot="answer-field-result">
          <QuestionFeedback result={mark} title={labels[mark]}>
            {mark === "right" ? (
              <>{verdict?.note}{verdict?.note && why ? " " : null}{why}</>
            ) : (
              <div className="flex flex-col gap-1">
                <p>{mark === "almost" ? (verdict?.note ?? labels.accent) : labels.answerIs}</p>
                <p lang={lang} className="text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium">
                  {mark === "almost" ? <AnswerDiff answer={answer} value={value} /> : answer}
                </p>
                {mark === "wrong" && verdict?.note && <p>{verdict.note}</p>}
                {why && <p className="text-muted-foreground">{why}</p>}
              </div>
            )}
          </QuestionFeedback>
        </div>
      )}
    </div>
  )
}

function AnswerScene({
  scene,
  line,
  lang,
  onListen,
  listenLabel = "Listen",
  className,
}: {
  // Who says it and what the learner should answer, in their own language.
  scene?: React.ReactNode
  // The line being answered, in the language being learnt.
  line: string
  lang?: string
  onListen?: () => void
  listenLabel?: string
  className?: string
}) {
  return (
    <div data-slot="answer-scene" className={cn("flex flex-col gap-3", className)}>
      {scene && <p className="text-sm text-muted-foreground">{scene}</p>}
      <div className="flex w-fit items-center gap-1 rounded-xl rounded-ss-sm bg-muted py-1.5 ps-4 pe-1.5">
        <q lang={lang} className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium text-foreground before:content-none after:content-none">
          {line}
        </q>
        {onListen && (
          <Button variant="ghost" size="icon-sm" aria-label={`${listenLabel}: ${line}`} onClick={onListen}>
            <VolumeIcon />
          </Button>
        )}
      </div>
    </div>
  )
}

export { AnswerField, AnswerScene, judgeAnswer, markAnswer, type AnswerMark, type AnswerMarker, type AnswerVerdict }
