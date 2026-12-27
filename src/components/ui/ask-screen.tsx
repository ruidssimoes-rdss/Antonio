"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

// Ask Screen: where a conversation begins. The composer stands in the middle
// under one question, with a few things to ask below it. Once something is
// asked it settles at the foot, 400 on the drum curve, and the conversation
// takes the room above. The composer is one and the same all along, so the
// words and the focus stay in it.
function AskScreen({
  title,
  suggestions = [],
  onSuggest,
  composer,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  // The question over the composer, while nothing is asked.
  title: React.ReactNode
  // Things to ask, in the words a person would use.
  suggestions?: string[]
  onSuggest?: (text: string) => void
  // The Prompt Box.
  composer: React.ReactNode
}) {
  const list = React.useRef<HTMLDivElement>(null)
  const asked = React.Children.count(children) > 0
  React.useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [children])
  return (
    <div data-slot="ask-screen" data-asked={asked || undefined} className={cn("group/ask flex h-full min-h-0 flex-col px-4 pb-4", className)} {...props}>
      <div ref={list} className="min-h-0 grow-[.0001] basis-0 overflow-y-auto transition-[flex-grow] duration-theme ease-drum group-data-asked/ask:grow motion-reduce:transition-none">
        <div className="mx-auto flex w-full max-w-140 flex-col gap-4 pt-6 pb-4">{children}</div>
      </div>
      {!asked && (
        <div className="flex flex-1 flex-col items-center justify-end pb-5">
          <h1 className="text-center text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) font-(--weight-display)">{title}</h1>
        </div>
      )}
      <div className="mx-auto w-full max-w-140">{composer}</div>
      {!asked && (
        <div className="flex flex-1 flex-wrap content-start justify-center gap-2 pt-3">
          {suggestions.map((text) => (
            <Button key={text} variant="secondary" onClick={() => onSuggest?.(text)}>
              {text}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

export { AskScreen }
