import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// Word List: words to learn as rows 56 tall on thin rules. Each row: the word (17,
// in ink) with its kind beside it in the small grey ("fem.", "verb"), the
// meaning at 15, a status Badge (New, Learning, Known) and a listen button 40. From
// 640 the four sit in columns (the word 192 wide, the status 96); on a phone
// the meaning goes under the word, the status hides and listen stays at the
// row's end.
// SentenceList is the same rule look for sentences: the sentence at 17 in ink,
// its translation under it in grey, listen at the end. lang marks the
// language the words are in, so a screen reader says them in it.
// A word with href opens its own page: the word is the link, stretched over
// the row (the row takes the page hover), and listen stays its own button.
// Pass link for the app's own link component.

type WordListStatus = "new" | "learning" | "known"
type WordListItem = { id?: string; term: string; meaning: React.ReactNode; kind?: string; status?: WordListStatus; href?: string }

const statusTone = { new: "neutral", learning: "info", known: "success" } as const
const wordListLabels = { new: "New", learning: "Learning", known: "Known", listen: "Listen to {term}" }

function WordList({
  words,
  onListen,
  lang = "pt-PT",
  link: Link = "a",
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  words: WordListItem[]
  onListen?: (term: string) => void
  lang?: string
  // The element a word with href renders as: "a" or the app's link.
  link?: React.ElementType
  labels?: Partial<typeof wordListLabels>
}) {
  const labels = { ...wordListLabels, ...labelsProp }
  return (
    <ul data-slot="word-list" className={cn("flex flex-col border-b", className)} {...props}>
      {words.map((word) => (
        <li key={word.term} id={word.id} className={cn("flex min-h-14 items-center gap-4 border-t py-2.5", word.href && "relative transition-colors duration-quick hover:bg-muted motion-reduce:transition-none")}>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
            <div className="flex items-baseline gap-2 sm:w-48 sm:shrink-0">
              {word.href ? (
                <Link
                  href={word.href}
                  lang={lang}
                  className="text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {word.term}
                </Link>
              ) : (
                <span lang={lang} className="text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground">{word.term}</span>
              )}
              {word.kind && <span className="text-sm text-muted-foreground">{word.kind}</span>}
            </div>
            <span className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground sm:flex-1">{word.meaning}</span>
          </div>
          <div className="w-24 shrink-0 max-sm:hidden">
            {word.status && <Badge look="status" tone={statusTone[word.status]}>{labels[word.status]}</Badge>}
          </div>
          {onListen ? (
            <Button variant="ghost" size="icon" className="relative size-10" aria-label={labels.listen.replace("{term}", word.term)} onClick={() => onListen(word.term)}>
              <VolumeIcon />
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function SentenceList({
  sentences,
  onListen,
  lang = "pt-PT",
  listenLabel = "Listen",
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  sentences: { id?: string; text: string; translation: React.ReactNode }[]
  onListen?: (text: string) => void
  lang?: string
  listenLabel?: string
}) {
  return (
    <ul data-slot="sentence-list" className={cn("flex flex-col border-b", className)} {...props}>
      {sentences.map((s) => (
        <li key={s.text} id={s.id} className="flex items-center gap-4 border-t py-3">
          <div className="flex flex-1 flex-col gap-0.5">
            <span lang={lang} className="text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground">{s.text}</span>
            <span className="text-sm text-muted-foreground">{s.translation}</span>
          </div>
          {onListen && (
            <Button variant="ghost" size="icon" className="size-10" aria-label={listenLabel} onClick={() => onListen(s.text)}>
              <VolumeIcon />
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}

export { WordList, SentenceList, wordListLabels, type WordListItem, type WordListStatus }
