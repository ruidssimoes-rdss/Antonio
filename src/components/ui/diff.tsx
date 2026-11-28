import * as React from "react"
import { cn } from "cn"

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

export { Diff, DiffValue, diffWords }
