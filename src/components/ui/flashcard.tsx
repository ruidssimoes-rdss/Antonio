import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Separator } from "@/components/ui/separator"

// Flashcard: one word to recall, as a tall card with two cards stacked
// behind it (the rest of the pile). A picture fills it (Halftone Field in
// the brand by default), and a paper card sits at its foot with the word at
// 24, a listen button and a quiet line. revealed adds the answer under a
// dotted rule: the meaning, then a sentence with its translation. The app
// puts its own buttons beside it (Show meaning; Again, Hard, Got it).
// The answer is announced when it shows.

const brandField = "[--field-ink:var(--primary)] [--field-paper:color-mix(in_oklab,var(--primary)_80%,var(--background))]"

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
    <div data-slot="flashcard" data-revealed={revealed || undefined} className={cn("relative", className)}>
      <div aria-hidden="true" className="absolute inset-x-6 -bottom-3 h-full rounded-xl border bg-card" />
      <div aria-hidden="true" className="absolute inset-x-3 -bottom-1.5 h-full rounded-xl border bg-card" />
      <Card className="relative">
        <CardContent>
          <div className={cn("relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg p-4", !media && brandField)}>
            {media ?? <HalftoneField seed={term} speed={0} className="absolute inset-0" />}
            <Card look="paper" className="relative w-full">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle lang={lang} className="text-2xl leading-8">{term}</CardTitle>
                  {onListen && (
                    <Button variant="ghost" size="icon" aria-label={listenLabel.replace("{term}", term)} onClick={onListen}>
                      <VolumeIcon />
                    </Button>
                  )}
                </div>
                {detail && <CardDescription>{detail}</CardDescription>}
              </CardHeader>
              <div aria-live="polite">
                {revealed && (
                  <CardContent className="flex flex-col gap-3">
                    <Separator look="dotted" />
                    <p className="text-base font-medium text-foreground">{meaning}</p>
                    {example && (
                      <p className="text-sm text-muted-foreground">
                        <span lang={lang} className="text-foreground">{example.text}</span> {example.translation}
                      </p>
                    )}
                  </CardContent>
                )}
              </div>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export { Flashcard }
