"use client"

import * as React from "react"
import { cn } from "cn"

import { AnimatedCopyCapture } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

// Copy Button: puts a value on the clipboard. The copy icon turns into the
// copied icon for 1.5 seconds (with text, Copy reads Copied): copy to
// capture, the front square moving into four corner brackets (Animated
// Icon's result swap), then a 100 fade back; a polite live region says it
// was copied. Snippet is a one line command in
// mono with a Copy Button at its end.

// "Copied" lasts 1.5 seconds everywhere: Copy Button, Code Block, the
// Library code panel and a block page's Copy prompt all use this helper.
function useCopied(duration = 1500) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = React.useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value)
      } catch {
        return
      }
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), duration)
    },
    [duration]
  )
  return { copied, copy }
}

function CopyButton({
  value,
  label = "Copy",
  showLabel = false,
  variant = "ghost",
  size,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "children" | "onClick"> & {
  value: string
  label?: string
  showLabel?: boolean
}) {
  const { copied, copy } = useCopied()
  return (
    <>
      <Button
        data-slot="copy-button"
        data-copied={copied || undefined}
        variant={variant}
        size={size ?? (showLabel ? "default" : "icon")}
        aria-label={showLabel ? undefined : label}
        className={cn(!showLabel && variant === "ghost" && "text-muted-foreground hover:text-foreground", className)}
        onClick={() => void copy(value)}
        {...props}
      >
        <AnimatedCopyCapture done={copied} data-icon={showLabel ? "inline-start" : undefined} />
        {showLabel && (
          // Both words in one cell, the one not showing invisible, so the
          // button keeps the longer word's width and nothing beside it moves.
          <span className="inline-grid *:[grid-area:1/1]">
            <span className={cn(copied && "invisible")}>{label}</span>
            <span className={cn(!copied && "invisible")}>Copied</span>
          </span>
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to the clipboard" : ""}
      </span>
    </>
  )
}

function Snippet({ command, prompt = "$", className }: { command: string; prompt?: string; className?: string }) {
  return (
    <div
      data-slot="snippet"
      className={cn(
        "flex h-8 w-full min-w-0 items-center gap-2 rounded-lg border border-transparent bg-muted pr-0.5 pl-3 font-mono text-xs",
        className
      )}
    >
      <span aria-hidden="true" className="text-muted-foreground select-none">
        {prompt}
      </span>
      <code className="min-w-0 flex-1 truncate">{command}</code>
      <CopyButton value={command} label="Copy command" />
    </div>
  )
}

export { CopyButton, Snippet, useCopied }
