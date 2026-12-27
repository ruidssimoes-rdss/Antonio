"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import type { ChatItem } from "@/components/ui/chat-question"
import { ChatTest } from "@/components/ui/chat-test"

// Temporary: the chat in a full window dialog over a long page, with the numbers on screen.
const items: ChatItem[] = [
  { id: "a", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete."], answer: "Acordo às sete." },
  { id: "b", kind: "gap", say: "Já são oito horas.", text: "___ agora.", options: ["Saímos", "Saem"], answer: "Saímos" },
  { id: "c", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?" },
  { id: "d", kind: "write", say: "E a maré?", hint: "Say: the tide is rising.", answer: "A maré está a subir." },
  { id: "e", kind: "note", say: "O que fazes no sábado?", hint: "Write 10 to 20 words." },
]
const progress = { at: 2, answers: { a: "Acordo às sete.", b: "Saímos" } }

function Numbers() {
  const box = React.useRef<HTMLPreElement>(null)
  React.useEffect(() => {
    let frame = 0
    const log: string[] = []
    const start = performance.now()
    const lesson = () => Math.round(document.querySelector("[data-lesson]")!.getBoundingClientRect().top)
    const first = lesson()
    const read = () => {
      const view = window.visualViewport
      const chat = document.querySelector("[data-slot=chat-test]")
      if (view && box.current && chat) {
        const n = Math.round
        const top = n(chat.getBoundingClientRect().top - view.offsetTop)
        const now = `win ${window.innerHeight} seen ${n(view.height)} moved ${n(view.offsetTop)} page ${n(window.scrollY)} chat ${n(chat.getBoundingClientRect().height)} top ${top}`
        if (!log.at(-1)?.endsWith(now)) log.push(`${((performance.now() - start) / 1000).toFixed(1)}s ${now}`)
        if (log.length > 7) log.shift()
        const moved = lesson() - first
        const short = view.height < 200
        box.current.textContent = ["OVER A LONG PAGE (6.15.2)", `top bar ${top === 0 ? "IN PLACE" : `OFF BY ${top}`}`, `page behind ${moved === 0 ? "NOT MOVED" : `MOVED BY ${moved}`}`, ...(short ? [] : log)].join("\n")
        box.current.style.font = "9px/12px ui-monospace, monospace"
        box.current.style.top = `${view.offsetTop + (short ? 2 : 130)}px`
      }
      frame = requestAnimationFrame(read)
    }
    read()
    return () => cancelAnimationFrame(frame)
  }, [])
  return <pre ref={box} className="pointer-events-none fixed left-2 z-50 rounded-lg bg-foreground/85 p-2 text-xs text-background" />
}

export default function KeyboardPage() {
  const [open, setOpen] = React.useState(false)
  const popup = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    window.scrollTo({ top: 2400, behavior: "instant" })
    const timer = setTimeout(() => setOpen(true), 400)
    return () => clearTimeout(timer)
  }, [])
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <main data-lesson className="mx-auto flex max-w-160 flex-col gap-6 p-6">
        {Array.from({ length: 120 }, (_, n) => (
          <p key={n}>Line {n + 1} of the lesson behind. {n % 6 === 0 && <button type="button" className="min-h-11 underline" onClick={() => setOpen(true)}>Open the practice</button>}</p>
        ))}
      </main>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Popup ref={popup} initialFocus={popup} aria-label="Practice" className="fixed inset-0 z-50 bg-background text-foreground outline-none">
          <ChatTest title="Keyboard" media={<img src="/media/surf.jpg" alt="" />} from={{ name: "Marta" }} items={items} progress={progress} letters="áàâãçéêíóôõú" lang="pt-PT" onClose={() => setOpen(false)} />
          <Numbers />
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
