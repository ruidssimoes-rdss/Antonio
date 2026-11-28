"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowUpIcon, CheckIcon, ChevronDownIcon, StopIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupTextarea } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

// Prompt Box: the composer for an AI chat. A textarea that grows with its
// text up to 160px, attach and model slots on the left, Send on the right
// (Stop while the model runs). Enter sends, Shift Enter breaks the line.
// While running, a tray sits on top of the box and says what the model is
// doing, one line at a time, with the Dots spinner, a step count and a
// disclosure for every step so far. The tray hangs above the box, outside
// the flow, so it never moves the field or the page: only its wrapper's
// height opens (300, even curve) and it folds away when the model is idle.
// Reduced motion: the tray and the step list show and hide at once, the
// line only fades.
function PromptBox({
  onSend,
  onStop,
  running = false,
  steps = [],
  attach,
  model,
  placeholder = "Ask anything",
  "aria-label": ariaLabel = "Message",
  className,
}: {
  onSend: (text: string) => void
  onStop?: () => void
  running?: boolean
  // Every step so far; the last is the one running now.
  steps?: string[]
  attach?: React.ReactNode
  model?: React.ReactNode
  placeholder?: string
  "aria-label"?: string
  className?: string
}) {
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const listId = React.useId()
  const showTray = running && steps.length > 0
  const current = steps[steps.length - 1]

  function send() {
    const message = text.trim()
    if (!message || running) return
    onSend(message)
    setText("")
  }

  return (
    <div data-slot="prompt-box" className={cn("relative w-full", className)}>
      {/* The tray: hangs above the box, grows upward. */}
      <div
        data-slot="prompt-box-tray"
        data-open={showTray ? "" : undefined}
        className={cn(
          "absolute inset-x-3 bottom-full grid transition-[grid-template-rows,opacity] duration-move ease-even motion-reduce:transition-none",
          showTray ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        )}
        aria-hidden={!showTray}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="rounded-t-lg border border-b-0 bg-muted text-xs">
            <div
              id={listId}
              className={cn(
                "grid transition-[grid-template-rows] duration-move ease-even motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <ol className="min-h-0 overflow-hidden" aria-label="Steps done">
                {/* The steps done so far; the current one is the line below. */}
                {steps.slice(0, -1).map((step, i) => (
                  <li key={`${i}${step}`} className="flex h-7 items-center gap-2 border-b px-2.5 text-muted-foreground">
                    <CheckIcon className="size-3.5" />
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex h-7 items-center gap-2 px-2.5">
              <Spinner className="size-3.5" aria-hidden="true" />
              <span role="status" className="min-w-0 flex-1 truncate">
                <span key={current} className="animate-in fade-in-0 duration-quick ease-drum">
                  {current}
                </span>
              </span>
              <span className="text-muted-foreground tabular-nums">
                Step {steps.length}
              </span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-expanded={open}
                aria-controls={listId}
                aria-label={open ? "Hide steps" : "Show all steps"}
                tabIndex={showTray ? 0 : -1}
                onClick={() => setOpen((value) => !value)}
                className="-mr-1 text-muted-foreground"
              >
                <ChevronDownIcon
                  className={cn("transition-transform duration-quick ease-even motion-reduce:transition-none", !open && "rotate-180")}
                />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <InputGroup className="relative rounded-xl bg-background dark:bg-background">
        <InputGroupTextarea
          aria-label={ariaLabel}
          placeholder={placeholder}
          value={text}
          rows={1}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            send()
          }}
          className="max-h-40 min-h-10 px-3 pt-2.5"
        />
        <InputGroupAddon align="block-end" className="gap-1 px-2 pb-2">
          {attach}
          {model}
          {running ? (
            <Button size="icon" aria-label="Stop" onClick={onStop} className="ml-auto">
              <StopIcon />
            </Button>
          ) : (
            // aria-disabled, not disabled: Input Group greys itself when it holds a disabled control.
            <Button
              size="icon"
              aria-label="Send"
              aria-disabled={!text.trim() || undefined}
              onClick={send}
              className="ml-auto aria-disabled:opacity-50"
            >
              <ArrowUpIcon />
            </Button>
          )}
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export { PromptBox }
