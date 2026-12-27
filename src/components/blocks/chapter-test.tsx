"use client"

import * as React from "react"

import { Face } from "@/components/faces"
import { Button } from "@/components/ui/button"
import { ChatTicket, type ChatItem, type ChatValue } from "@/components/ui/chat-question"
import { ChatTest } from "@/components/ui/chat-test"
import { CourseFrame } from "@/components/ui/course-frame"
import { IntroCard } from "@/components/ui/intro-card"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// Chapter test: the end of a chapter as a conversation. It opens as a
// chapter does, on its picture with one way on. Then Marta writes, and
// each question is a message from her: a choice under a picture, a reply to
// pick, a tide table to read, a voice message, a mistake to find, a
// sentence to build, a gap, pictures, true or false, words to match, a
// question to write and a longer message. Nothing is marked before it is
// handed in; then the score and what to look at again come in the same
// chat. The states open it at different places, each one playable from
// there to the end.

const lang = "pt-PT"
const surf = <img src="/media/surf.jpg" alt="" />

const items: ChatItem[] = [
  { id: "where", part: "At the beach", kind: "choice", media: surf, say: "Olá! Adivinha onde está o Tomás.", hint: "Hi! Guess where Tomás is.", options: ["Na areia.", "No mar.", "No café."], answer: "No mar." },
  { id: "wake", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete.", "Acordo a sete."], answer: "Acordo às sete." },
  {
    id: "tide",
    kind: "choice",
    say: "Vê a tabela das marés.",
    hint: "Look at the tide table.",
    detail: <ChatTicket lang={lang} start={{ label: "Maré alta", value: "8:15" }} end={{ label: "Maré baixa", value: "14:20" }} facts={[{ label: "Praia", value: "Ericeira" }, { label: "Ondas", value: "1,2 m" }, { label: "Vento", value: "Fraco" }]} />,
    ask: "A que horas é a maré baixa?",
    options: ["Às oito e um quarto.", "Às duas e vinte.", "Às três menos vinte."],
    answer: "Às duas e vinte.",
  },
  { id: "rising", kind: "voice", hint: "Write what you hear.", answer: "A maré está a subir.", seconds: 3 },
  { id: "mistake", part: "Who does what", kind: "mistake", say: "O Miguel escreve bem, mas há um erro.", hint: "Miguel writes well, but there is one mistake. Tap it.", from: { name: "Miguel", face: <Face name="Miguel Costa" /> }, text: "Nós vai à praia no sábado.", answer: "vai", fixed: "Nós vamos à praia no sábado." },
  { id: "calm", kind: "build", say: "Diz ao Miguel:", hint: "Tell Miguel: the sea is calm today.", tiles: ["O", "mar", "está", "calmo", "hoje"], distractors: ["é", "na"], answer: "O mar está calmo hoje.", accept: ["Hoje o mar está calmo.", "O mar hoje está calmo."] },
  { id: "leave", kind: "gap", say: "Já são oito horas.", hint: "Tell her: we are leaving now.", text: "___ agora.", options: ["Saio", "Sais", "Saímos", "Saem"], answer: "Saímos" },
  {
    id: "night",
    part: "What you see",
    kind: "pictures",
    say: "Já é de noite.",
    hint: "Which picture?",
    options: [
      { value: "surfer", label: "A surfer beside a wave", media: surf },
      { value: "night", label: "Clouds at night", media: <img src="/blocks/editorial/clouds-night.webp" alt="" loading="lazy" /> },
      { value: "day", label: "Clouds in a blue sky", media: <img src="/blocks/editorial/clouds-day.webp" alt="" loading="lazy" /> },
      { value: "table", label: "A page of the app", media: <img src="/blocks/editorial/screen-day.webp" alt="" loading="lazy" /> },
    ],
    answer: "night",
  },
  { id: "sets", kind: "choice", look: "pair", say: "As ondas vêm em séries.", hint: "Waves come in sets.", options: ["Verdadeiro", "Falso"], answer: "Verdadeiro" },
  { id: "words", part: "Your words", kind: "match", say: "Sabes estas palavras?", hint: "Match the words.", pairs: [{ term: "a maré", meaning: "the tide" }, { term: "a onda", meaning: "the wave" }, { term: "a areia", meaning: "the sand" }, { term: "a prancha", meaning: "the board" }] },
  { id: "board", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?", accept: ["Onde é que está a prancha?"] },
  { id: "saturday", kind: "note", say: "O que fazes no sábado?", hint: "Write 10 to 20 words." },
]

const answers: Record<string, ChatValue> = {
  where: "No mar.",
  wake: "Acordo às sete.",
  tide: "Às três menos vinte.",
  rising: "A mare está a subir",
  mistake: "vai",
  calm: [6, 4, 2, 0, 3],
  leave: "Saem",
  night: "night",
  sets: "Verdadeiro",
  words: [0, 1, 2, 3],
  saturday: "Vou à praia com o Miguel. Levo a prancha e o almoço.",
}

const until = (at: number) => ({ at, answers: Object.fromEntries(items.slice(0, at).filter((item) => item.id in answers).map((item) => [item.id, answers[item.id]])) })

const places: Record<string, React.ComponentProps<typeof ChatTest>["progress"]> = {
  choices: until(2),
  words: until(5),
  match: until(9),
  "hand-in": until(items.length),
  result: { ...until(items.length), handedIn: true },
}

function ChapterTestBlock({ state = "start" }: { state?: string }) {
  const [started, setStarted] = React.useState(state !== "start")
  if (!started)
    return (
      <CourseFrame opener back={{ label: "Chapter 3", href: "#" }}>
        <IntroCard
          eyebrow="Chapter 3"
          back={{ label: "Back to chapter 3", href: "#" }}
          title="Reading the waves,"
          subtitle="o teste."
          subtitleLang={lang}
          media={surf}
          facts={["12 questions", "8 min", "Pass at 8"]}
          actions={<Button onClick={() => setStarted(true)}>Start</Button>}
        />
      </CourseFrame>
    )
  return (
    <ChatTest
      title="Reading the waves,"
      subtitle="o teste."
      subtitleLang={lang}
      media={surf}
      mediaFocus="38% 50%"
      from={{ name: "Marta", face: <Face name="Marta Silva" /> }}
      items={items}
      pass={8}
      progress={places[state]}
      onClose={() => setStarted(false)}
      tools={<ThemeToggle className="size-11" />}
      letters="áàâãçéêíóôõú"
      lang={lang}
      labels={{
        placeholder: "Write in Portuguese",
        leave: "Back to the chapter",
        perfect: { title: "passaste!", say: "Está tudo certo!", hint: "Everything is right!" },
        passed: { title: "passaste!", say: "Boa! Vê só isto.", hint: "Nice! Just look at these." },
        failed: { title: "ainda não.", say: "Vamos ver isto outra vez.", hint: "Let's look at these again." },
      }}
    />
  )
}

export { ChapterTestBlock }
