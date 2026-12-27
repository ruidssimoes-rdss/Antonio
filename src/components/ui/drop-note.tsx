"use client"

import * as React from "react"
import { cn } from "cn"

import { ArrowUpIcon, CloseIcon, PencilIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Spring, clamp, prefersReducedMotion, readToken, usePaint } from "@/components/ui/use-motion"

// Drop Note: a way to write to the people behind a page. A drop of ink
// gathers at the top edge, falls, lands at the foot and waits; pressed, it
// opens into a small note. Sent, the note goes up and a new drop falls.
// It fills its frame, which has to be relative, and lets the page under it
// be used. Escape closes the note and keeps what was written.
// Reduced motion: the drop is there from the start and nothing falls.

const drop = 26
const foot = 24
const dropNoteLabels = { open: "Write to us", close: "Close", send: "Send", note: "Your note", placeholder: "What should we fix?" }

function DropNote({
  onSend,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  onSend: (text: string) => void
  labels?: Partial<typeof dropNoteLabels>
}) {
  const labels = { ...dropNoteLabels, ...given }
  const [state, setState] = React.useState<"falling" | "resting" | "open" | "sent">("falling")
  const [text, setText] = React.useState("")
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const field = React.useRef<HTMLTextAreaElement>(null)
  const button = React.useRef<HTMLButtonElement>(null)
  const fall = React.useRef({ y: new Spring(0, 90, 9), squash: new Spring(1, 260, 9), time: 0, landed: false })
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  usePaint(canvas, (c, w, h, dt) => {
    if (state === "open" || state === "sent") return
    const it = fall.current
    const floor = h - foot - drop
    if (prefersReducedMotion(c.canvas) && !it.landed) {
      it.landed = true
      it.y.jump(floor)
      setState("resting")
    }
    it.time += dt
    c.fillStyle = readToken(c.canvas, "--foreground")
    if (!it.landed && it.time < 0.9) {
      // It gathers at the edge first.
      const grown = it.time / 0.9
      c.beginPath()
      c.ellipse(w / 2, 0, 44 + 10 * grown, 30 * grown * grown, 0, 0, 7)
      c.fill()
      return
    }
    if (!it.landed) {
      it.y.v += 1500 * dt
      it.y.x += it.y.v * dt
      if (it.y.x >= floor) {
        it.landed = true
        it.y.x = it.y.to = floor
        it.y.v *= -0.32
        it.squash.x = 0.62
        setState("resting")
      }
    } else {
      it.y.to = floor
      it.y.step(dt)
    }
    const y = it.y.x
    const neck = clamp(1 - y / 170, 0, 1)
    if (neck > 0 && !it.landed) {
      c.beginPath()
      c.moveTo(w / 2 - 50 * neck, 0)
      c.quadraticCurveTo(w / 2 - 6 * neck, y * 0.4, w / 2 - 14 * neck - 4, y)
      c.lineTo(w / 2 + 14 * neck + 4, y)
      c.quadraticCurveTo(w / 2 + 6 * neck, y * 0.4, w / 2 + 50 * neck, 0)
      c.fill()
    }
    const tall = it.landed ? it.squash.step(dt) : 1 + clamp(it.y.v / 3500, 0, 0.3)
    c.save()
    c.translate(w / 2, y + (it.landed ? drop * (1 - tall) : 0))
    c.scale(1 / tall, tall)
    c.beginPath()
    c.arc(0, 0, drop, 0, 7)
    c.fill()
    c.restore()
  })

  const open = state === "open"
  const close = () => {
    setState("resting")
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }))
  }
  return (
    <div data-slot="drop-note" data-state={state} className={cn("pointer-events-none absolute inset-0 z-10 overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <div
          className={cn(
            "pointer-events-auto relative overflow-hidden text-background transition-[width,height,border-radius,translate] duration-theme ease-spring motion-reduce:transition-none",
            open ? "h-46 w-72 rounded-2xl bg-foreground" : "size-13 rounded-3xl",
            state === "sent" && "-translate-y-160 bg-foreground ease-even",
            state === "falling" && "invisible"
          )}
        >
          {open ? (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                if (!text.trim()) return field.current?.focus()
                onSend(text.trim())
                setText("")
                setState("sent")
                timer.current = window.setTimeout(() => {
                  fall.current = { y: new Spring(0, 90, 9), squash: new Spring(1, 260, 9), time: 0, landed: false }
                  setState("falling")
                }, 900)
              }}
              onKeyDown={(event) => event.key === "Escape" && close()}
              className="flex h-46 w-72 flex-col p-3 animate-in fade-in-0 duration-move motion-reduce:animate-none"
            >
              <textarea
                ref={field}
                autoFocus
                aria-label={labels.note}
                placeholder={labels.placeholder}
                value={text}
                onChange={(event) => setText(event.target.value)}
                className="min-h-0 flex-1 resize-none bg-transparent p-1 text-base outline-none placeholder:text-background/60 md:text-sm"
              />
              <span className="flex justify-between">
                <Button type="button" variant="ghost" size="icon-lg" aria-label={labels.close} onClick={close} className="text-background hover:bg-background/15 hover:text-background">
                  <CloseIcon />
                </Button>
                <Button type="submit" size="lg" variant="ghost" className="bg-background text-foreground hover:bg-background/90 hover:text-foreground">
                  {labels.send}
                  <ArrowUpIcon />
                </Button>
              </span>
            </form>
          ) : (
            <button
              ref={button}
              type="button"
              aria-label={labels.open}
              onClick={() => setState("open")}
              className="flex size-13 items-center justify-center rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-background/60 focus-visible:ring-inset"
            >
              {state === "resting" && <PencilIcon className="size-5 animate-in fade-in-0 duration-move motion-reduce:animate-none" />}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export { DropNote, dropNoteLabels }
