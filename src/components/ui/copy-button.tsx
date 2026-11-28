"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, CopyIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Copy Button: puts a value on the clipboard. The copy icon turns into a
// tick for 1.5 seconds (with text, Copy reads Copied), fading in over 150ms;
// a polite live region says it was copied. Snippet is a one line command in
// mono with a Copy Button at its end.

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
  const Icon = copied ? CheckIcon : CopyIcon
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
        <Icon
          key={copied ? "copied" : "copy"}
          data-icon={showLabel ? "inline-start" : undefined}
          className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-quick"
        />
        {showLabel && (copied ? "Copied" : label)}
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
        "flex h-8 w-full min-w-0 items-center gap-2 rounded-lg border bg-muted pr-0.5 pl-3 font-mono text-xs",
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

export { CopyButton, Snippet }
