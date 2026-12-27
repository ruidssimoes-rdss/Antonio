import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Flashcard: one word to recall, on one plain card (320 tall at
// least, 384 from 640; corners 24): the word at the figure step in the middle, a
// quiet line under it, and a listen button 44 in the top corner. media, when
// a picture helps, fills the top of the card, with the word under it and
// never over it. revealed adds the answer under a thin rule: the meaning,
// then a sentence with its translation; the card grows if it needs to. The
// app puts its own buttons under it (Show meaning; Again, Hard, Got it). The
// answer is announced when it shows.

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
      className={cn("relative flex min-h-80 flex-col overflow-hidden rounded-3xl border border-(--raised-edge) bg-card text-center sm:min-h-96", className)}
    >
      {media && <div className="relative min-h-40 flex-1 *:absolute *:inset-0 *:size-full *:object-cover">{media}</div>}
      {onListen && (
        <Button variant={media ? "outline" : "ghost"} size="icon-xl" className="absolute end-3 top-3 z-10" aria-label={listenLabel.replace("{term}", term)} onClick={onListen}>
          <VolumeIcon />
        </Button>
      )}
      <div className={cn("flex flex-col justify-center gap-1 p-6", !media && "flex-1 pt-14")}>
        <p lang={lang} className="text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) wrap-break-word weight-display text-foreground">{term}</p>
        {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
      </div>
      <div aria-live="polite">
        {revealed && (
          <div className="mx-6 border-t py-6">
            <p className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium text-foreground">{meaning}</p>
            {example && (
              <p className="mt-1 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">
                <span lang={lang} className="text-foreground">{example.text}</span> {example.translation}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export { Flashcard }
