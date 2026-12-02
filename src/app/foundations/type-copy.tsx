"use client"

import { useCopied } from "@/components/ui/copy-button"

// A class in the Type page's Styles table: a click copies it (useCopied,
// the site's copy code). "Copied" takes its place for 1.5 seconds, in the
// same cell of a grid so nothing moves.
function CopyClass({ value }: { value: string }) {
  const { copied, copy } = useCopied()
  return (
    <button
      type="button"
      aria-label={`${value}. Copy`}
      onClick={() => void copy(value)}
      className="grid cursor-pointer rounded-xs text-left font-mono text-xs outline-none hover:text-muted-foreground focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid"
    >
      <span className={copied ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}>{value}</span>
      <span aria-hidden="true" className={copied ? "col-start-1 row-start-1 text-muted-foreground" : "invisible col-start-1 row-start-1"}>
        Copied
      </span>
      <span aria-live="polite" className="sr-only">
        {copied ? `${value} copied to the clipboard` : ""}
      </span>
    </button>
  )
}

export { CopyClass }
