"use client"

import { useCopied } from "@/components/ui/copy-button"

// A code chip in a specimen row: Geist Mono 12 on the muted fill, corner 4,
// 20 tall. A click copies it; "Copied" takes its place for 1.5 seconds in
// the same cell, so nothing moves. copy false draws it as plain text (a
// size like 13/16 that is nothing to paste).
function SpecChip({ value, copy = true }: { value: string; copy?: boolean }) {
  const { copied, copy: write } = useCopied()
  const look = "inline-grid h-5 items-center rounded-sm bg-muted px-1.5 font-mono text-xs whitespace-nowrap text-muted-foreground"
  if (!copy) return <span className={look}>{value}</span>
  return (
    <button
      type="button"
      aria-label={`${value}. Copy`}
      onClick={() => void write(value)}
      className={`${look} cursor-pointer outline-none hover:bg-selected hover:text-foreground focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid`}
    >
      <span className={copied ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}>{value}</span>
      <span aria-hidden="true" className={copied ? "col-start-1 row-start-1 text-center" : "invisible col-start-1 row-start-1"}>
        Copied
      </span>
      <span aria-live="polite" className="sr-only">
        {copied ? `${value} copied to the clipboard` : ""}
      </span>
    </button>
  )
}

export { SpecChip }
