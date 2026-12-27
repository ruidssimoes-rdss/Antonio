"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronDownIcon, ChevronUpIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Diff: what changed between two texts, word by word. Inline shows one text
// with removed words struck through and added words tinted; side by side
// shows Before and After in two panes. DiffValue shows one value's change:
// the old one struck through and muted, the new one beside it.
// del and ins carry the meaning for screen readers; the tints use the
// destructive and success tokens at low strength, and the text stays readable.

type Part = { kind: "same" | "removed" | "added"; text: string }

// Words and the spaces between them, so spacing survives the diff.
function tokens(text: string) {
  return text.split(/(\s+)/).filter(Boolean)
}

// Longest common subsequence over words. Texts here are short, so the
// simple table is enough.
function diffWords(before: string, after: string): Part[] {
  const a = tokens(before)
  const b = tokens(after)
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }
  const parts: Part[] = []
  const push = (kind: Part["kind"], text: string) => {
    const last = parts[parts.length - 1]
    if (last && last.kind === kind) last.text += text
    else parts.push({ kind, text })
  }
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      push("same", a[i])
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      push("removed", a[i++])
    } else {
      push("added", b[j++])
    }
  }
  while (i < a.length) push("removed", a[i++])
  while (j < b.length) push("added", b[j++])
  return parts
}

// Night lifts both one step: a stronger fill and text tinted toward its hue,
// under the Night ceiling and above 4.5:1 on its fill. Day is unchanged.
const removed =
  "rounded-sm bg-destructive/15 text-foreground line-through decoration-destructive/70 dark:bg-destructive/30 dark:text-[color-mix(in_oklch,var(--destructive)_40%,var(--foreground))] dark:decoration-destructive"
const added =
  "rounded-sm bg-success/15 [del+&]:ml-1 text-foreground no-underline dark:bg-success/30 dark:text-[color-mix(in_oklch,var(--success)_40%,var(--foreground))]"

function Parts({ parts, show }: { parts: Part[]; show: Part["kind"][] }) {
  return (
    <>
      {parts
        .filter((part) => show.includes(part.kind))
        .map((part, index) =>
          part.kind === "removed" ? (
            <del key={index} className={removed}>
              {part.text}
            </del>
          ) : part.kind === "added" ? (
            <ins key={index} className={added}>
              {part.text}
            </ins>
          ) : (
            <React.Fragment key={index}>{part.text}</React.Fragment>
          )
        )}
    </>
  )
}

function Diff({
  before,
  after,
  layout = "inline",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  before: string
  after: string
  layout?: "inline" | "split"
}) {
  const parts = React.useMemo(() => diffWords(before, after), [before, after])

  if (layout === "inline") {
    return (
      <div data-slot="diff" data-layout="inline" className={cn("rounded-xl p-3 text-sm/6 ring-1 ring-border", className)} {...props}>
        <Parts parts={parts} show={["same", "removed", "added"]} />
      </div>
    )
  }

  return (
    <div data-slot="diff" data-layout="split" className={cn("grid grid-cols-2 gap-3", className)} {...props}>
      <section aria-label="Before" className="flex flex-col gap-1.5">
        <p className="text-xs text-muted-foreground">Before</p>
        <div className="h-full rounded-xl p-3 text-sm/6 ring-1 ring-border">
          <Parts parts={parts} show={["same", "removed"]} />
        </div>
      </section>
      <section aria-label="After" className="flex flex-col gap-1.5">
        <p className="text-xs text-muted-foreground">After</p>
        <div className="h-full rounded-xl p-3 text-sm/6 ring-1 ring-border">
          <Parts parts={parts} show={["same", "added"]} />
        </div>
      </section>
    </div>
  )
}

function DiffValue({ from, to, className }: { from: React.ReactNode; to: React.ReactNode; className?: string }) {
  return (
    <span data-slot="diff-value" className={cn("inline-flex items-baseline gap-1.5 tabular-nums", className)}>
      <del className="text-muted-foreground line-through">
        <span className="sr-only">Was </span>
        {from}
      </del>
      <ins className="text-foreground no-underline">
        <span className="sr-only">, now </span>
        {to}
      </ins>
    </span>
  )
}

// Diff Review: a text someone (or an assistant) rewrote, read first as the
// finished text. Each change is a thin underline on the new words, so it can
// be read straight through and still says where it was touched. Choosing one
// (a click, or the arrows in the foot) opens it where it sits: the old words
// struck through and quiet, the new ones on the success tint, and over the
// foot the reason for it with Undo and Keep. Changes that share only a word
// or two between them are one change, so a rewritten sentence is one answer
// and not six. Nothing floats over the words being judged. by says who
// rewrote it. The last button takes the text as it stands and ends the
// review (action). Once answered a change is plain text again and the next
// one opens by itself; for five seconds the foot offers to take the answer
// back.
type Edit = { id: number; from: string; to: string }
type Piece = string | Edit

const words = (text: string) => text.split(/\s+/).filter(Boolean).length

function editsOf(before: string, after: string): Piece[] {
  const parts = diffWords(before, after)
  const pieces: Piece[] = []
  let edit: Edit | null = null
  let count = 0
  parts.forEach((part, index) => {
    if (part.kind !== "same") {
      if (!edit) pieces.push((edit = { id: count++, from: "", to: "" }))
      if (part.kind === "removed") edit.from += part.text
      else edit.to += part.text
      return
    }
    // A word or two between two changes belongs to both.
    if (edit && index < parts.length - 1 && words(part.text) <= 2 && !part.text.includes("\n")) {
      edit.from += part.text
      edit.to += part.text
      return
    }
    edit = null
    pieces.push(part.text)
  })
  return pieces
}

// Paragraphs, split where the text around the changes has a blank line.
function paragraphsOf(pieces: Piece[]) {
  const out: Piece[][] = [[]]
  for (const piece of pieces) {
    if (typeof piece !== "string") {
      out[out.length - 1].push(piece)
      continue
    }
    piece.split(/\n{2,}/).forEach((text, index) => {
      if (index > 0) out.push([])
      if (text) out[out.length - 1].push(text)
    })
  }
  return out
}

const diffReviewLabels = {
  keep: "Keep",
  undo: "Undo",
  previous: "Previous change",
  next: "Next change",
  total: "{total} changes",
  one: "1 change",
  count: "{at} of {total}",
  again: "Show changes",
  kept: "Kept",
  undone: "Undone",
  back: "Take back",
  becomes: "{from} becomes {to}",
  nothing: "nothing",
}

type Answer = "kept" | "undone"

function DiffReview({
  before,
  after,
  title,
  by,
  reasons,
  action = "Done",
  actionAll = action,
  onAction,
  onAnswer,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children" | "onChange"> & {
  before: string
  after: string
  // What the text is: "Your draft, made shorter".
  title?: React.ReactNode
  // Who rewrote it, said beside the title: "Assistant".
  by?: React.ReactNode
  // Why each change was made, in the order they come.
  reasons?: string[]
  // The last button once every change is answered, and while some are open.
  action?: string
  actionAll?: string
  // The text as answered; a change still open is kept.
  onAction?: (text: string) => void
  onAnswer?: (text: string) => void
  labels?: Partial<typeof diffReviewLabels>
}) {
  const labels = { ...diffReviewLabels, ...given }
  const pieces = React.useMemo(() => editsOf(before, after), [before, after])
  const edits = pieces.filter((piece): piece is Edit => typeof piece !== "string")
  const [answers, setAnswers] = React.useState<Record<number, Answer>>({})
  const [current, setCurrent] = React.useState<number | null>(null)
  const last = React.useRef<HTMLButtonElement>(null)
  const [recent, setRecent] = React.useState<{ id: number; value: Answer } | null>(null)
  React.useEffect(() => {
    if (!recent) return
    const timer = window.setTimeout(() => setRecent(null), 5000)
    return () => window.clearTimeout(timer)
  }, [recent])
  // Another text starts again.
  const [from, setFrom] = React.useState(pieces)
  if (from !== pieces) {
    setFrom(pieces)
    setAnswers({})
    setCurrent(null)
    setRecent(null)
  }
  const open = edits.filter(({ id }) => !answers[id])
  const lit = open.find(({ id }) => id === current)
  const textOf = (all: Record<number, Answer>) => pieces.map((piece) => (typeof piece === "string" ? piece : all[piece.id] === "undone" ? piece.from : piece.to)).join("")

  function answer(value: Answer) {
    if (!lit) return
    const next = { ...answers, [lit.id]: value }
    const rest = open.filter(({ id }) => id !== lit.id)
    setAnswers(next)
    setRecent({ id: lit.id, value })
    // Undo and Keep leave with the last change, so focus goes to what is left.
    if (!rest.length) last.current?.focus({ preventScroll: true })
    setCurrent((rest.find(({ id }) => id > lit.id) ?? rest[0])?.id ?? null)
    onAnswer?.(textOf(next))
  }

  function takeBack() {
    if (!recent) return
    const next = Object.fromEntries(Object.entries(answers).filter(([id]) => Number(id) !== recent.id)) as Record<number, Answer>
    setAnswers(next)
    setCurrent(recent.id)
    setRecent(null)
    onAnswer?.(textOf(next))
  }

  function step(delta: number) {
    const at = open.findIndex(({ id }) => id === current)
    setCurrent(open[at < 0 ? (delta > 0 ? 0 : open.length - 1) : (at + delta + open.length) % open.length].id)
  }

  const fill = (words: string) => words.replace("{at}", String((lit?.id ?? 0) + 1)).replace("{total}", String(lit ? edits.length : open.length))
  const count = fill(lit ? labels.count : open.length === 1 ? labels.one : labels.total)
  const said = (text: string) => text.trim() || labels.nothing

  return (
    <section data-slot="diff-review" className={cn("@container/diff-review flex flex-col rounded-xl ring-1 ring-border", className)} {...props}>
      {(title || by) && (
        <p className="flex justify-between gap-3 px-4 pt-3.5 text-sm text-muted-foreground">
          <span>{title}</span>
          {by && <span className="shrink-0">{by}</span>}
        </p>
      )}
      <div className="flex flex-col gap-4 px-4 pt-3 pb-5 text-lead leading-7">
        {paragraphsOf(pieces).map((parts, index) => (
          <p key={index} className="whitespace-pre-line">
            {parts.map((part, at) =>
              typeof part === "string" ? (
                <React.Fragment key={at}>{part}</React.Fragment>
              ) : (
                <DiffReviewChange key={at} edit={part} answer={answers[part.id]} lit={lit?.id === part.id} onPick={() => setCurrent(lit?.id === part.id ? null : part.id)} />
              )
            )}
          </p>
        ))}
      </div>
      {lit && (
        <div data-slot="diff-review-answer" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 border-t py-2 ps-4 pe-2 text-sm animate-in fade-in-0 duration-quick ease-even motion-reduce:animate-none">
          <p aria-live="polite" className="min-w-40 flex-1 py-1">
            <span className="sr-only">{labels.becomes.replace("{from}", said(lit.from)).replace("{to}", said(lit.to))}. </span>
            {reasons?.[lit.id]}
          </p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" onClick={() => answer("undone")}>
              {labels.undo}
            </Button>
            <Button variant="outline" onClick={() => answer("kept")}>
              {labels.keep}
            </Button>
          </div>
        </div>
      )}
      {/* In a message that scrolls, the foot stays in reach. */}
      <div className="sticky bottom-0 flex min-h-11 items-center gap-1 rounded-b-xl border-t bg-background py-2 pe-2 ps-4">
        {open.length ? (
          <>
            <span className="pe-1 text-sm whitespace-nowrap text-muted-foreground tabular-nums">{count}</span>
            <Button size="icon-sm" variant="ghost" className="@max-3xs/diff-review:hidden" aria-label={labels.previous} onClick={() => step(-1)}>
              <ChevronUpIcon />
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label={labels.next} onClick={() => step(1)}>
              <ChevronDownIcon />
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            className="-ms-2.5 text-muted-foreground"
            onClick={() => {
              setAnswers({})
              setCurrent(0)
            }}
          >
            {labels.again}
          </Button>
        )}
        {recent && (
          <span key={recent.id} className="flex items-center gap-1 ps-2 text-sm text-muted-foreground animate-in fade-in-0 duration-quick motion-reduce:animate-none">
            <span className="@max-sm/diff-review:hidden">{recent.value === "kept" ? labels.kept : labels.undone}</span>
            <Button variant="ghost" onClick={takeBack}>
              {labels.back}
            </Button>
          </span>
        )}
        <Button ref={last} className="ms-auto" onClick={() => onAction?.(textOf(answers))}>
          {open.length ? actionAll : action}
        </Button>
      </div>
    </section>
  )
}

function DiffReviewChange({ edit, answer, lit, onPick }: { edit: Edit; answer?: Answer; lit: boolean; onPick: () => void }) {
  if (answer) return <span className="animate-in fade-in-0 duration-move ease-even motion-reduce:animate-none">{answer === "kept" ? edit.to : edit.from}</span>
  // The spaces around a change stay outside its tint.
  const inner = [edit.from.trim(), edit.to.trim()]
  const edge = edit.to || edit.from
  return (
    <>
      {/^\s/.test(edge) && " "}
      <span
        role="button"
        tabIndex={0}
        aria-current={lit || undefined}
        data-slot="diff-review-change"
        onClick={onPick}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return
          event.preventDefault()
          onPick()
        }}
        className="group/change cursor-pointer rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {inner[0] && (lit || !inner[1]) && <del className="text-muted-foreground line-through decoration-muted-foreground/50 group-aria-current/change:decoration-current">{inner[0]}</del>}
        {inner[0] && inner[1] && lit && " "}
        {inner[1] && (
          <ins
            className={cn(
              "text-foreground transition-colors duration-quick ease-even motion-reduce:transition-none",
              lit ? "rounded-sm bg-success/20 box-decoration-clone px-0.5 no-underline dark:bg-success/35" : "underline decoration-success/50 decoration-1 underline-offset-4 group-hover/change:decoration-success group-hover/change:decoration-2"
            )}
          >
            {inner[1]}
          </ins>
        )}
      </span>
      {/\s$/.test(edge) && " "}
    </>
  )
}

export { Diff, DiffReview, DiffValue, diffReviewLabels, diffWords }
