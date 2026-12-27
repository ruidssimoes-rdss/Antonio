"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion } from "@/components/ui/use-motion"

// Pocket Magazine: short pieces to read in the hand, one after another. The
// title is as large as the page, a bar with the time left comes in as you go,
// and pulling past the end opens the next one. Reader is for a book or a
// lesson; this is for pieces of three or four minutes.
// The next piece is also a button. Reduced motion: it is simply there.

type MagazinePiece = {
  // Two short words, one to a line.
  title: [string, string]
  by: string
  media?: React.ReactNode
  picture: string
  minutes: number
  text: string[]
}

const magazineLabels = { left: "{count} min left", length: "{count} min", finished: "Finished", next: "Next", letGo: "Let go to open" }

function PocketMagazine({ pieces, labels: given, onChange, className, ...props }: Omit<React.ComponentProps<"article">, "children" | "onChange"> & { pieces: MagazinePiece[]; labels?: Partial<typeof magazineLabels>; onChange?: (index: number) => void }) {
  const labels = { ...magazineLabels, ...given }
  const [at, setAt] = React.useState(0)
  const [read, setRead] = React.useState(0)
  const [pull, setPull] = React.useState(0)
  const [leaving, setLeaving] = React.useState(false)
  const page = React.useRef<HTMLDivElement>(null)
  const picture = React.useRef<HTMLImageElement>(null)
  const from = React.useRef<number | null>(null)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const [piece, after] = [pieces[at], pieces[(at + 1) % pieces.length]]
  const ended = () => {
    const box = page.current
    return Boolean(box) && box!.scrollTop + box!.clientHeight >= box!.scrollHeight - 2
  }
  const next = () => {
    if (leaving) return
    setPull(0)
    setLeaving(true)
    timer.current = window.setTimeout(
      () => {
        const index = (at + 1) % pieces.length
        setAt(index)
        setRead(0)
        page.current?.scrollTo({ top: 0 })
        setLeaving(false)
        onChange?.(index)
      },
      prefersReducedMotion(page.current) ? 0 : 400
    )
  }
  const big = "block font-medium whitespace-pre"
  const bigSize = { fontSize: "min(24cqw, 5rem)", lineHeight: 0.88, letterSpacing: "-0.06em" }
  return (
    <article data-slot="pocket-magazine" className={cn("@container relative h-140 w-full max-w-84 overflow-hidden rounded-3xl bg-card ring-1 ring-(--raised-edge)", className)} {...props}>
      <div aria-hidden="true" className={cn("absolute inset-x-0 top-0 z-10 flex h-12 items-center justify-between bg-card px-5 text-sm transition-[translate] duration-move ease-drum motion-reduce:transition-none", read <= 0.12 && "-translate-y-full")}>
        <span>{piece.title.join(" ")}</span>
        <span className="text-muted-foreground tabular-nums">{read > 0.94 ? labels.finished : labels.left.replace("{count}", String(Math.max(1, Math.round((1 - read) * piece.minutes))))}</span>
        <span style={{ width: `${read * 100}%` }} className="absolute bottom-0 left-0 h-0.5 bg-foreground" />
      </div>
      <div
        ref={page}
        tabIndex={0}
        role="region"
        aria-label={piece.title.join(" ")}
        onScroll={(event) => {
          const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
          setRead(clamp(scrollTop / Math.max(1, scrollHeight - clientHeight), 0, 1))
          if (picture.current && !prefersReducedMotion(event.currentTarget)) picture.current.style.transform = `translateY(${scrollTop * 0.28}px) scale(1.12)`
        }}
        onTouchStart={(event) => {
          from.current = event.touches[0].clientY
        }}
        onTouchMove={(event) => {
          const y = event.touches[0].clientY
          if (ended() && from.current !== null) setPull(clamp((from.current - y) * 0.5, 0, 110))
          else from.current = y
        }}
        onTouchEnd={() => (pull > 60 ? next() : setPull(0))}
        style={{ transform: leaving ? "translateY(-100%)" : pull ? `translateY(${-pull}px)` : undefined }}
        className={cn("no-scrollbar h-full overflow-y-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", !pull && (leaving || read > 0.9) && "transition-transform duration-theme ease-drum motion-reduce:transition-none")}
      >
        <h3 style={bigSize} className={cn(big, "px-5 pt-6")}>
          {piece.title.join("\n")}
        </h3>
        <p className="flex items-center gap-2 p-5 text-sm">
          {piece.media}
          {piece.by}
          <span className="ml-auto text-muted-foreground">{labels.length.replace("{count}", String(piece.minutes))}</span>
        </p>
        <div className="mx-3 h-72 overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={picture} src={piece.picture} alt="" className="size-full scale-112 object-cover" />
        </div>
        <div className="flex flex-col gap-4 px-5 pt-6 pb-10">
          {piece.text.map((paragraph, i) => (
            <p key={i} className={i ? "text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground" : "text-[length:var(--text-lead)] leading-(--text-lead--line-height)"}>
              {paragraph}
            </p>
          ))}
        </div>
        <button type="button" onClick={next} className="block h-32 w-full overflow-hidden border-t px-5 pt-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
          <span className="block pb-2 text-sm text-muted-foreground">{pull > 60 ? labels.letGo : labels.next}</span>
          <span style={bigSize} className={big}>
            {after.title[0]}
          </span>
        </button>
      </div>
    </article>
  )
}

export { PocketMagazine }
export type { MagazinePiece }
