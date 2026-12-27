"use client"

import * as React from "react"

import { ChatTest } from "@/components/ui/chat-test"
import type { ChatItem } from "@/components/ui/chat-question"

import { ChatTest as Before } from "./chat-test-before"

// Temporary: the keyboard fault, before and after, with the numbers on screen.
const items: ChatItem[] = [
  { id: "a", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete."], answer: "Acordo às sete." },
  { id: "b", kind: "gap", say: "Já são oito horas.", text: "___ agora.", options: ["Saímos", "Saem"], answer: "Saímos" },
  { id: "c", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?" },
  { id: "d", kind: "write", say: "E a maré?", hint: "Say: the tide is rising.", answer: "A maré está a subir." },
  { id: "e", kind: "note", say: "O que fazes no sábado?", hint: "Write 10 to 20 words." },
]
const progress = { at: 2, answers: { a: "Acordo às sete.", b: "Saímos" } }

function Numbers({ which }: { which: string }) {
  const box = React.useRef<HTMLPreElement>(null)
  React.useEffect(() => {
    let frame = 0
    const log: string[] = []
    const start = performance.now()
    const most = { moved: 0, scrolled: 0, keyboard: 0 }
    const read = () => {
      const view = window.visualViewport
      const chat = document.querySelector("[data-slot=chat-test]")
      if (view && box.current && chat) {
        const n = Math.round
        const top = n(chat.getBoundingClientRect().top - view.offsetTop)
        most.moved = Math.max(most.moved, n(view.offsetTop))
        most.scrolled = Math.max(most.scrolled, n(window.scrollY))
        most.keyboard = Math.max(most.keyboard, n(window.innerHeight - view.height))
        // The last states it went through, so one screenshot tells the order.
        const now = `win ${window.innerHeight} seen ${n(view.height)} moved ${n(view.offsetTop)} page ${n(window.scrollY)} chat ${n(chat.getBoundingClientRect().height)} top ${top}`
        if (!log.at(-1)?.endsWith(now)) log.push(`${((performance.now() - start) / 1000).toFixed(1)}s ${now}`)
        if (log.length > 7) log.shift()
        box.current.style.font = "9px/12px ui-monospace, monospace"
        box.current.textContent = [
          which.toUpperCase(),
          `window ${window.innerHeight}  seen ${n(view.height)}  zoom ${view.scale.toFixed(2)}`,
          `view moved ${n(view.offsetTop)} (most ${most.moved})`,
          `page scrolled ${n(window.scrollY)} (most ${most.scrolled})`,
          `keyboard ${n(window.innerHeight - view.height)} (most ${most.keyboard})`,
          `top bar ${top === 0 ? "IN PLACE" : `OFF BY ${top}`}`,
          ...log,
        ].filter((_, line) => view.height >= 200 || line === 0 || line === 5).join("\n")
        // Kept inside what can be seen, whatever the page does.
        box.current.style.top = `${view.offsetTop + (view.height < 200 ? 2 : 130)}px`
      }
      frame = requestAnimationFrame(read)
    }
    read()
    return () => cancelAnimationFrame(frame)
  }, [which])
  return <pre ref={box} className="pointer-events-none fixed left-2 z-50 rounded-lg bg-foreground/85 p-2 font-mono text-xs text-background" />
}

export default function KeyboardPage() {
  const [which, setWhich] = React.useState("after")
  const Test = which === "before" ? Before : ChatTest
  const test = (
    <Test
      key={which}
      title="Keyboard"
      media={<img src="/media/surf.jpg" alt="" />}
      from={{ name: "Marta" }}
      items={items}
      progress={progress}
      letters="áàâãçéêíóôõú"
      lang="pt-PT"
      className={which === "page" ? "h-150" : undefined}
      tools={["before", "after", "page"].map((name) => (
        <button key={name} type="button" aria-pressed={which === name} onClick={() => setWhich(name)} className="min-h-11 rounded-lg px-2 text-sm aria-pressed:bg-foreground aria-pressed:text-background">
          {name}
        </button>
      ))}
    />
  )
  return (
    <>
      <Numbers key={`numbers-${which}`} which={which} />
      {which === "page" ? (
        <div className="flex flex-col gap-4 p-4">
          <p className="h-100">A longer page. Scroll to the test under this, then tap its field: the page must not jump back up here.</p>
          {test}
          <p className="h-200">The rest of the page.</p>
        </div>
      ) : (
        test
      )}
    </>
  )
}
