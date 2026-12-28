"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import type { ChatItem } from "@/components/ui/chat-question"
import { ChatTest } from "@/components/ui/chat-test"

// Temporary: the chat as the page itself, or in a full window dialog over a long page (?over), with the numbers on screen.
const items: ChatItem[] = [
  { id: "a", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete."], answer: "Acordo às sete." },
  { id: "c", kind: "write", say: "Já estou na praia.", hint: "I am at the beach. Ask her: where is the board, and is the water cold today?", answer: "Onde está a prancha?" },
  { id: "d", kind: "write", say: "E a maré?", hint: "Say: the tide is rising.", answer: "A maré está a subir." },
  { id: "e", kind: "note", say: "O que fazes no sábado?", hint: "Write 10 to 20 words." },
]
const progress = { at: 1, reached: 1, answers: { a: "Acordo às sete." } }

function Numbers({ over }: { over: boolean }) {
  const box = React.useRef<HTMLPreElement>(null)
  const probe = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    let frame = 0
    const log: string[] = []
    const start = performance.now()
    const behind = () => Math.round(document.querySelector("[data-lesson]")?.getBoundingClientRect().top ?? 0)
    const first = behind()
    const standalone = matchMedia("(display-mode: standalone)").matches ? "HOME SCREEN" : "BROWSER"
    const read = () => {
      const view = window.visualViewport
      const chat = document.querySelector<HTMLElement>("[data-slot=chat-test]")
      if (view && box.current && chat) {
        const n = Math.round
        const at = (slot: string) => chat.querySelector(slot)?.getBoundingClientRect()
        const area = chat.getBoundingClientRect()
        const top = n(area.top - view.offsetTop)
        const foot = at("[data-slot=chat-pad]")
        const now = `win ${window.innerHeight} dvh ${probe.current?.offsetHeight} seen ${n(view.height)} moved ${n(view.offsetTop)} page ${n(window.scrollY)} chat ${n(area.height)} top ${top}`
        if (!log.at(-1)?.endsWith(now)) log.push(`${((performance.now() - start) / 1000).toFixed(1)}s ${now}`)
        if (log.length > 9) log.shift()
        const asked = at("[data-current]")
        const bar = at("header")
        const hidden = asked && bar && foot ? n(Math.max(0, bar.bottom - asked.top) + Math.max(0, asked.bottom - foot.top)) : 0
        const moved = behind() - first
        box.current.textContent = [
          `${over ? "OVER A LONG PAGE" : "THE PAGE ITSELF"} (6.15.2 b) ${standalone}`,
          `top bar ${top === 0 ? "IN PLACE" : `OFF BY ${top}`}`,
          `question ${hidden ? `HIDDEN BY ${hidden}` : "IN VIEW"}, pad ${foot ? n(view.height + view.offsetTop - foot.bottom) : "?"} over the edge`,
          ...(over ? [`page behind ${moved === 0 ? "NOT MOVED" : `MOVED BY ${moved}`}`] : []),
          `doc ${document.documentElement.scrollHeight} wide ${window.innerWidth} zoom ${view.scale.toFixed(2)} keyboard ${chat.style.getPropertyValue("--chat-keyboard") || "0"} shift ${chat.style.translate || "0"}`,
          ...log,
        ].join("\n")
        box.current.style.font = "9px/12px ui-monospace, monospace"
        // Follows what can be seen, so it is in the screenshot wherever the page went.
        box.current.style.top = `${view.offsetTop + (window.innerWidth >= 900 ? 30 : 130)}px`
      }
      frame = requestAnimationFrame(read)
    }
    read()
    return () => cancelAnimationFrame(frame)
  }, [over])
  return (
    <>
      <span aria-hidden="true" className="fixed size-0 overflow-hidden"><span ref={probe} className="block h-dvh" /></span>
      <pre ref={box} className="pointer-events-none fixed left-2 z-50 rounded-lg bg-foreground/85 p-2 text-xs text-background" />
    </>
  )
}

const chat = (over: boolean, onClose?: () => void) => (
  <>
    <ChatTest title="Keyboard" media={<img src="/media/surf.jpg" alt="" />} from={{ name: over ? "Practice" : "Test" }} items={items} progress={progress} letters="áàâãçéêíóôõú" lang="pt-PT" onClose={onClose} />
    <Numbers over={over} />
  </>
)

function Over() {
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
        <DialogPrimitive.Popup ref={popup} initialFocus={popup} aria-label="Practice" className="fixed inset-0 z-50 bg-background text-foreground outline-none">{chat(true, () => setOpen(false))}</DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

// The X on the first case opens the second.
export default function KeyboardPage() {
  const [over, setOver] = React.useState(false)
  return over ? <Over /> : chat(false, () => setOver(true))
}
