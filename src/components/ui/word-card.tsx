import * as React from "react"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Word Card: one word to learn, as a small card: the word as the title, a
// listen button at its end (ghost, 28 square) and the meaning under it.
// Set them two across in a lesson's word section. The listen button's name
// says the word ("Listen to a onda").

function WordCard({
  term,
  meaning,
  onListen,
  listenLabel = "Listen to {term}",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "children"> & {
  term: string
  meaning: React.ReactNode
  onListen?: () => void
  listenLabel?: string
}) {
  return (
    <Card size="sm" data-slot="word-card" className={className} {...props}>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle lang="pt-PT">{term}</CardTitle>
          {onListen && (
            <Button variant="ghost" size="icon" className="-my-1" aria-label={listenLabel.replace("{term}", term)} onClick={onListen}>
              <VolumeIcon />
            </Button>
          )}
        </div>
        <CardDescription>{meaning}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export { WordCard }
