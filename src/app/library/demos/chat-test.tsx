"use client"

import * as React from "react"
import { cn } from "cn"

import { Face } from "@/components/faces"
import { ChatQuestion, ChatTicket, type ChatItem, type ChatValue } from "@/components/ui/chat-question"
import { ChatTest } from "@/components/ui/chat-test"

import { useDemoTheme } from "./demo-theme"
import { Row } from "./row"

function Brand({ children, className }: { children: React.ReactNode; className?: string }) {
  const { themeClass } = useDemoTheme()
  return <div data-register="reading" className={cn("brand-sample flex w-full max-w-130 flex-col gap-8 text-foreground", themeClass, className)}>{children}</div>
}

const inChat: ChatItem[] = [
  { id: "where", kind: "choice", media: <img src="/media/surf.jpg" alt="" />, say: "Adivinha onde está o Tomás.", hint: "Guess where Tomás is.", options: ["Na areia.", "No mar.", "No café."], answer: "No mar." },
  { id: "wake", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete.", "Acordo a sete."], answer: "Acordo às sete." },
  { id: "sets", kind: "choice", look: "pair", say: "As ondas vêm em séries.", hint: "Waves come in sets.", options: ["Verdadeiro", "Falso"], answer: "Verdadeiro" },
]

const tide: ChatItem = {
  id: "tide",
  kind: "choice",
  say: "Vê a tabela das marés.",
  hint: "Look at the tide table.",
  detail: <ChatTicket lang="pt-PT" start={{ label: "Maré alta", value: "8:15" }} end={{ label: "Maré baixa", value: "14:20" }} facts={[{ label: "Praia", value: "Ericeira" }, { label: "Ondas", value: "1,2 m" }, { label: "Vento", value: "Fraco" }]} />,
  ask: "A que horas é a maré baixa?",
  options: ["Às oito e um quarto.", "Às duas e vinte."],
  answer: "Às duas e vinte.",
}

const words: ChatItem[] = [
  { id: "mistake", kind: "mistake", from: { name: "Miguel", face: <Face name="Miguel Costa" /> }, text: "Nós vai à praia no sábado.", answer: "vai", fixed: "Nós vamos à praia no sábado." },
  { id: "words", kind: "match", say: "Sabes estas palavras?", hint: "Match the words.", pairs: [{ term: "a maré", meaning: "the tide" }, { term: "a onda", meaning: "the wave" }, { term: "a areia", meaning: "the sand" }] },
]

const typed: ChatItem[] = [
  { id: "rising", kind: "voice", hint: "Write what you hear.", answer: "A maré está a subir.", seconds: 3 },
  { id: "leave", kind: "gap", say: "Já são oito horas.", hint: "Tell her: we are leaving now.", text: "___ agora.", options: ["Saímos", "Saem"], answer: "Saímos" },
]

function Asked({ items, start = {} }: { items: ChatItem[]; start?: Record<string, ChatValue> }) {
  const [answers, setAnswers] = React.useState(start)
  const [played, setPlayed] = React.useState(0)
  return (
    <Brand>
      {items.map((item) => (
        <ChatQuestion key={item.id} item={item} lang="pt-PT" value={answers[item.id]} onValueChange={(value) => setAnswers({ ...answers, [item.id]: value })} played={played} onPlayed={() => setPlayed(played + 1)} />
      ))}
    </Brand>
  )
}

const marked: [ChatItem, ChatValue][] = [
  [inChat[1], "Acordo às sete."],
  [typed[0], "A mare está a subir"],
  [typed[1], "Saem"],
]

function ChatQuestionDemo() {
  return (
    <>
      <Row label="A Choose one, pick a reply, true or false">
        <Asked items={inChat} />
      </Row>
      <Row label="B Something to read">
        <Asked items={[tide]} />
      </Row>
      <Row label="C Find the mistake, match">
        <Asked items={words} />
      </Row>
      <Row label="D Written from a pad">
        <Asked items={typed} start={{ rising: "A maré" }} />
      </Row>
      <Row label="E Marked">
        <Brand>
          {marked.map(([item, value]) => <ChatQuestion key={item.id} item={item} value={value} state="marked" lang="pt-PT" />)}
        </Brand>
      </Row>
      <Row label="F Marked by the app, with why and a link">
        <Brand>
          <ChatQuestion item={{ ...typed[1], why: "Nós saímos. The í carries the accent.", link: { label: "Read §3", href: "#" } }} value="Saem" state="marked" lang="pt-PT" />
          <ChatQuestion item={{ id: "board", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?" }} value="Onde está a pranxa" state="marked" lang="pt-PT" mark={(_, words) => (words.includes("pranxa") ? { mark: "almost", note: "One letter: ch, not x.", points: 0.5 } : undefined)} />
        </Brand>
      </Row>
    </>
  )
}

const test: ChatItem[] = [
  inChat[0],
  inChat[1],
  { id: "board", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?", accept: ["Onde é que está a prancha?"] },
  words[1],
]

function ChatTestDemo() {
  const { themeClass } = useDemoTheme()
  return (
    <Row label="A test, start to result">
      <div className={cn("brand-sample w-full max-w-110 overflow-hidden rounded-xl border", themeClass)}>
        <ChatTest
          title="Reading the waves"
          media={<img src="/media/surf.jpg" alt="" />}
          from={{ name: "Marta", face: <Face name="Marta Silva" /> }}
          items={test}
          pass={3}
          letters="áàâãçéêíóôõú"
          lang="pt-PT"
          className="h-170"
        />
      </div>
    </Row>
  )
}

export { ChatQuestionDemo, ChatTestDemo }
