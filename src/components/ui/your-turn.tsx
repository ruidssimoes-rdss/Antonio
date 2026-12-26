"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, RotateCwIcon, VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Your Turn: the pause where a teacher waits for an answer said out loud.
// The ring starts full and empties, the seconds left inside it. Three states
// of one height, so nothing jumps: waiting (an edge), counting (solid ink)
// and answer (a quiet fill, the words to compare with).
// The app keeps the time and passes what is left. "Your turn" is said to a
// screen reader when the count starts; the seconds are not.
// size "line" is the same thing as one line of a transcript.

type YourTurnState = "waiting" | "counting" | "answer"

const yourTurnLabels = {
  title: "Your turn",
  wait: "{n} seconds",
  say: "Say it out loud",
  show: "Show answer",
  listen: "Listen to the answer",
  again: "Try again",
}

function Ring({ left, of, small, on }: { left: number; of: number; small?: boolean; on: boolean }) {
  const r = small ? 10.5 : 20.5
  const box = small ? 24 : 44
  const part = Math.max(0, Math.min(1, left / of))
  return (
    <span className={cn("relative flex shrink-0 items-center justify-center", small ? "size-6" : "size-11")} aria-hidden="true">
      <svg viewBox={`0 0 ${box} ${box}`} fill="none" className="absolute inset-0 size-full -rotate-90">
        <circle cx={box / 2} cy={box / 2} r={r} stroke="currentColor" strokeWidth={small ? 2 : 3} opacity={0.22} />
        {on && (
          <circle cx={box / 2} cy={box / 2} r={r} stroke="currentColor" strokeWidth={small ? 2 : 3} strokeLinecap="round" pathLength={100} strokeDasharray={`${part * 100} 100`} className="transition-[stroke-dasharray] duration-quick ease-linear motion-reduce:transition-none" />
        )}
      </svg>
      <span className={cn("font-medium tabular-nums", small ? "text-xs" : "text-[length:var(--text-lead)] leading-6")}>{Math.ceil(left)}</span>
    </span>
  )
}

function YourTurn({
  state = "waiting",
  seconds,
  left = seconds,
  answer,
  translation,
  lang = "pt-PT",
  size = "default",
  onShowAnswer,
  onListen,
  onAgain,
  labels: labelsProp,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  state?: YourTurnState
  seconds: number
  left?: number
  answer?: React.ReactNode
  translation?: React.ReactNode
  lang?: string
  size?: "default" | "line"
  onShowAnswer?: () => void
  onListen?: () => void
  onAgain?: () => void
  labels?: Partial<typeof yourTurnLabels>
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const labels = { ...yourTurnLabels, ...labelsProp }
  const counting = state === "counting"
  const said = <span role="status" className="sr-only">{counting ? `${labels.title}. ${labels.say}` : ""}</span>
  if (size === "line")
    return (
      <div
        data-slot="your-turn"
        data-state={state}
        className={cn("inline-flex h-11 items-center gap-2.5 rounded-full ps-2.5 pe-4 text-[length:var(--text-copy)] font-medium", counting ? "bg-primary text-primary-foreground" : "ring-1 ring-border ring-inset", state === "answer" && "text-muted-foreground", className)}
        {...props}
      >
        {state === "answer" ? <CheckIcon className="m-1 size-4" /> : <Ring small left={left} of={seconds} on={counting} />}
        {labels.title}
        {said}
      </div>
    )
  return (
    <div
      ref={root}
      tabIndex={-1}
      data-slot="your-turn"
      data-state={state}
      className={cn(
        "flex min-h-19 items-center gap-3 rounded-xl p-4 outline-none",
        state === "waiting" && "ring-1 ring-border ring-inset",
        counting && "bg-primary text-primary-foreground",
        state === "answer" && "bg-(--ground-fill,var(--background)) ring-1 ring-border ring-inset",
        className
      )}
      {...props}
    >
      {said}
      {state === "answer" ? (
        <>
          {onListen && <Button variant="secondary" size="icon-xl" className="shrink-0 rounded-full" aria-label={labels.listen} onClick={onListen}>
            <VolumeIcon className="size-5" />
          </Button>}
          <div className="flex min-w-0 flex-1 flex-col">
            <span lang={lang} className="text-[length:var(--text-lead)] leading-6 font-medium">{answer}</span>
            <span className="text-[length:var(--text-copy)] leading-5 text-muted-foreground">{translation}</span>
          </div>
          {onAgain && <Button variant="ghost" size="icon-xl" className="shrink-0" aria-label={labels.again} onClick={onAgain}>
            <RotateCwIcon className="size-5" />
          </Button>}
        </>
      ) : (
        <>
          <Ring left={left} of={seconds} on={counting} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[length:var(--text-lead)] leading-6 font-medium">{labels.title}</span>
            <span className={cn("text-[length:var(--text-copy)] leading-5", counting ? "opacity-75" : "text-muted-foreground")}>{counting ? labels.say : labels.wait.replace("{n}", String(seconds))}</span>
          </div>
          <Button variant={counting ? "ghost" : "outline"} className={cn("h-11 shrink-0 px-3 text-[length:var(--text-touch)]", counting && "text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground")} onClick={() => {
              onShowAnswer?.()
              // The button goes away with the question: focus stays here.
              root.current?.focus()
            }}>
            {labels.show}
          </Button>
        </>
      )}
    </div>
  )
}

export { YourTurn, yourTurnLabels, type YourTurnState }
