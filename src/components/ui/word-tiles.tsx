"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { QuestionFeedback } from "@/components/ui/question"
import { judgeAnswer, type AnswerMark, type AnswerMarker } from "@/components/ui/answer-field"

// Word Tiles: build a sentence from words. The sentence sits in a framed
// box (dashed while empty), the words to pick from in a muted tray under it,
// with a few that do not belong. Tap a word to add it to the end, tap it in
// the sentence to send it back; its place in the tray stays, so nothing
// jumps. Check marks it like Answer Field (accents count as "almost", and
// mark brings the app's own marking), and the box takes the result's tint. Words come in sorted, so the order never
// gives the answer away.

const defaultLabels = {
  check: "Check",
  clear: "Clear",
  empty: "Tap the words in order",
  sentence: "Your sentence",
  words: "Words",
  right: "Right.",
  almost: "Almost.",
  wrong: "Not quite.",
  answerIs: "It is:",
}

function WordTiles({
  tiles,
  distractors = [],
  answer,
  accept,
  mark: marker,
  why,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  onResult,
  lang,
  labels: labelsProp,
  className,
}: {
  // The words of the answer, in any order.
  tiles: string[]
  distractors?: string[]
  // The sentence as it should read once the tiles are joined.
  answer?: string
  accept?: string[]
  // The app's own marking: the sentence built and the right one.
  mark?: AnswerMarker
  why?: React.ReactNode
  // The sentence so far, as indexes into the sorted words.
  value?: number[]
  defaultValue?: number[]
  onValueChange?: (value: number[]) => void
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  onResult?: (mark: AnswerMark, sentence: string) => void
  lang?: string
  labels?: Partial<typeof defaultLabels>
  className?: string
}) {
  const labels = { ...defaultLabels, ...labelsProp }
  const words = React.useMemo(
    () => [...tiles, ...distractors].sort((a, b) => a.localeCompare(b, lang)),
    [tiles, distractors, lang]
  )
  const [valueState, setValueState] = React.useState(defaultValue)
  const [checkedState, setCheckedState] = React.useState(defaultChecked)
  const built = valueProp ?? valueState
  const checked = checkedProp ?? checkedState
  const target = answer ?? tiles.join(" ")
  const sentence = built.map((at) => words[at]).join(" ")
  const verdict = checked ? judgeAnswer(sentence, target, accept, marker) : undefined
  const mark = verdict?.mark

  const setBuilt = (next: number[]) => {
    if (valueProp === undefined) setValueState(next)
    onValueChange?.(next)
  }
  const check = () => {
    if (!built.length || checked) return
    if (checkedProp === undefined) setCheckedState(true)
    onCheckedChange?.(true)
    onResult?.(judgeAnswer(sentence, target, accept, marker).mark, sentence)
  }

  return (
    <div data-slot="word-tiles" data-mark={mark} className={cn("flex flex-col gap-4", className)}>
      <div
        role="group"
        aria-label={labels.sentence}
        lang={lang}
        className={cn(
          "flex min-h-16 flex-wrap items-center gap-2 rounded-xl border p-3",
          !built.length && "border-dashed",
          mark === "right" && "border-success-ink bg-success-subtle",
          mark === "almost" && "border-warning-ink bg-warning-subtle",
          mark === "wrong" && "border-destructive-ink bg-destructive-subtle"
        )}
      >
        {built.map((at, place) => (
          <Button
            key={`${at}-${place}`}
            variant="outline"
            className="h-10 bg-background px-4 text-[length:var(--text-copy)] leading-(--text-copy--line-height)"
            disabled={checked}
            onClick={() => setBuilt(built.filter((_, other) => other !== place))}
          >
            {words[at]}
          </Button>
        ))}
        {!built.length && <span className="px-2 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{labels.empty}</span>}
      </div>
      <div role="group" aria-label={labels.words} lang={lang} className="flex flex-wrap gap-2 rounded-xl bg-muted p-3">
        {words.map((word, at) => (
          <Button
            key={`${word}-${at}`}
            variant="outline"
            className={cn("h-10 bg-background px-4 text-[length:var(--text-copy)] leading-(--text-copy--line-height)", built.includes(at) && "invisible")}
            disabled={checked || built.includes(at)}
            onClick={() => setBuilt([...built, at])}
          >
            {word}
          </Button>
        ))}
      </div>
      {!checked && (
        <div className="flex items-center gap-2">
          <Button className="h-11 px-5 text-[length:var(--text-copy)] leading-(--text-copy--line-height)" disabled={!built.length} onClick={check}>{labels.check}</Button>
          <Button variant="ghost" className="h-11 px-5 text-[length:var(--text-copy)] leading-(--text-copy--line-height)" disabled={!built.length} onClick={() => setBuilt([])}>{labels.clear}</Button>
        </div>
      )}
      {mark && (
        <QuestionFeedback result={mark} title={labels[mark]}>
          {mark === "right" ? <>{verdict?.note}{verdict?.note && why ? " " : null}{why}</> : <>{labels.answerIs} <span lang={lang} className="font-medium">{target}</span>{verdict?.note && <> {verdict.note}</>}{why && <span className="text-muted-foreground"> {why}</span>}</>}
        </QuestionFeedback>
      )}
    </div>
  )
}

export { WordTiles }
