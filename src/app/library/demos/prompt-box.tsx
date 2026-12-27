"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { PaperclipIcon } from "@/components/icons"
import { InlineSelect, InlineSelectContent, InlineSelectItem, InlineSelectTrigger, InlineSelectValue } from "@/components/ui/inline-select"
import { PromptBox } from "@/components/ui/prompt-box"

import { AskScreenExample } from "./relatives"
import { Row } from "./row"

// A scripted run in the Maré team: each step shows for a moment, then the
// answer arrives.
const script = ["Reading 3 files", "Searching bookings", "Checking Saturday's swell", "Writing"]
const answer =
  "Saturday 5 Dec has 14 lessons booked across Ericeira and Peniche. Swell in Peniche is over 3 m, so the 4 beginner lessons there should move to Sunday."

function PromptBoxDemo() {
  const [question, setQuestion] = React.useState<string | null>(null)
  const [steps, setSteps] = React.useState<string[]>([])
  const [running, setRunning] = React.useState(false)
  const [reply, setReply] = React.useState<string | null>(null)
  const [model, setModel] = React.useState("Thorough")
  const timers = React.useRef<number[]>([])

  const clear = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }
  React.useEffect(() => clear, [])

  function run(text: string) {
    clear()
    setQuestion(text)
    setReply(null)
    setSteps([script[0]])
    setRunning(true)
    script.forEach((_, i) => {
      if (i === 0) return
      timers.current.push(window.setTimeout(() => setSteps(script.slice(0, i + 1)), i * 1100))
    })
    timers.current.push(
      window.setTimeout(() => {
        setRunning(false)
        setReply(answer)
      }, script.length * 1100)
    )
  }

  function stop() {
    clear()
    setRunning(false)
    setReply("Stopped.")
  }

  return (
    <>
      <Row label="Default">
        <div className="flex h-96 w-lg max-w-full flex-col justify-end gap-4">
          <div className="flex flex-col gap-3 text-sm">
            {question && <p className="ml-auto max-w-[80%] rounded-xl bg-secondary px-3 py-2">{question}</p>}
            {reply && <p className="max-w-[90%] animate-in fade-in-0 duration-quick ease-drum">{reply}</p>}
          </div>
          <div className="pt-24">
            <PromptBox
              aria-label="Message the Maré assistant"
              placeholder="Ask about bookings, lessons or payouts"
              running={running}
              steps={steps}
              onSend={run}
              onStop={stop}
              attach={
                <Button variant="ghost" size="icon" aria-label="Attach files">
                  <PaperclipIcon />
                </Button>
              }
              model={
                <InlineSelect value={model} onValueChange={(value) => value && setModel(value)}>
                  <InlineSelectTrigger aria-label={`Model, ${model}`} className="mx-0 text-muted-foreground">
                    <InlineSelectValue />
                  </InlineSelectTrigger>
                  <InlineSelectContent>
                    <InlineSelectItem value="Quick">Quick</InlineSelectItem>
                    <InlineSelectItem value="Thorough">Thorough</InlineSelectItem>
                  </InlineSelectContent>
                </InlineSelect>
              }
            />
          </div>
          <p className="text-xs text-muted-foreground">Try: Which Saturday lessons should move?</p>
        </div>
      </Row>
      <AskScreenExample />
    </>
  )
}

export { PromptBoxDemo }
