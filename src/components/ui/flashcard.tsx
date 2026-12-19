import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Scene } from "@/components/ui/scene"

// Flashcard: one word to recall, as a picture (Scene in the brand by
// default, or media) 4 by 5 on a phone and 5 by 4 from 640, corners 24,
// with a paper card floating at its foot: the word at 32, a listen button
// 40 and a quiet line. revealed adds the answer under a thin rule: the
// meaning at 20, then a sentence with its translation. The app puts its own
// buttons under it (Show meaning; Again, Hard, Got it). The answer is
// announced when it shows.

function Flashcard({
  term,
  detail,
  meaning,
  example,
  revealed = false,
  media,
  onListen,
  listenLabel = "Listen to {term}",
  lang = "pt-PT",
  className,
}: {
  term: string
  detail?: React.ReactNode
  meaning: React.ReactNode
  example?: { text: string; translation: React.ReactNode }
  revealed?: boolean
  media?: React.ReactNode
  onListen?: () => void
  listenLabel?: string
  lang?: string
  className?: string
}) {
  return (
    <div
      data-slot="flashcard"
      data-revealed={revealed || undefined}
      className={cn("relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl p-4 sm:aspect-[5/4]", className)}
    >
      {media ? <div className="absolute inset-0 [&>*]:size-full [&>*]:object-cover">{media}</div> : <Scene seed={term} className="absolute inset-0" />}
      <div className="relative rounded-2xl border border-popover-border bg-popover p-5 shadow-paper">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p lang={lang} className="text-[length:var(--text-book-title-sm)] leading-(--text-book-title-sm--line-height) tracking-(--text-book-title-sm--letter-spacing) font-medium text-foreground">{term}</p>
            {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
          </div>
          {onListen && (
            <Button variant="ghost" size="icon" className="size-10" aria-label={listenLabel.replace("{term}", term)} onClick={onListen}>
              <VolumeIcon />
            </Button>
          )}
        </div>
        <div aria-live="polite">
          {revealed && (
            <div className="mt-4 border-t pt-4">
              <p className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium text-foreground">{meaning}</p>
              {example && (
                <p className="mt-1 text-[length:var(--text-touch)] leading-(--text-touch--line-height) text-muted-foreground">
                  <span lang={lang} className="text-foreground">{example.text}</span> {example.translation}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { Flashcard }
