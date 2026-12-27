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
// there to the end. Three show the settings a course turns on: a cover as
// tall as the window, a B1 test where a missing accent costs half a point,
// and a practice marked as it goes, with why and where to read it again.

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

// Why, and where the chapter teaches it, for the questions a learner may miss.
const taught: Record<string, Pick<ChatItem, "why" | "link">> = {
  wake: { why: "Acordo is the form for eu. Acorda is for ele or ela.", link: { label: "Read §2", href: "#" } },
  tide: { why: "Maré baixa is low tide: 14:20, so twenty past two.", link: { label: "Read §1", href: "#" } },
  rising: { why: "Maré has its accent on the e. Without it, the word is not there.", link: { label: "Read §1", href: "#" } },
  mistake: { why: "Nós takes vamos. Vai is for ele, ela or você.", link: { label: "Read §3", href: "#" } },
  calm: { why: "Está, not é: the sea is calm today, not always." },
  leave: { why: "Nós saímos. The í carries the accent.", link: { label: "Read §3", href: "#" } },
}
const course = items.map((item) => ({ ...item, ...taught[item.id] }))
const practice = course.filter((item) => ["wake", "leave", "rising", "mistake", "calm", "board"].includes(item.id))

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
  half: { ...until(items.length), answers: { ...answers, tide: "Às duas e vinte." }, handedIn: true },
  practice: { at: 2, answers: { wake: "Acordo às sete.", rising: "A mare está a subir" }, checked: ["wake", "rising"] },
}

function ChapterTestBlock({ state = "start" }: { state?: string }) {
  const tall = state === "cover"
  const [started, setStarted] = React.useState(state !== "start" && !tall)
  const practising = state === "practice"
  if (!started)
    return (
      <CourseFrame opener className={tall ? "pb-3 md:pb-6" : undefined} back={{ label: "Chapter 3", href: "#" }}>
        <IntroCard
          fill={tall}
          mediaFocus={tall ? "36% 50%" : undefined}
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
      subtitle={practising ? "a prática." : "o teste."}
      subtitleLang={lang}
      media={surf}
      mediaFocus="38% 50%"
      from={{ name: "Marta", face: <Face name="Marta Silva" /> }}
      items={practising ? practice : state === "half" ? course : items}
      pass={practising ? undefined : 8}
      accentCost={practising || state === "half" ? 0.5 : 0}
      marking={practising ? "each" : "end"}
      progress={places[state]}
      onClose={() => setStarted(false)}
      tools={<ThemeToggle className="size-11" />}
      letters="áàâãçéêíóôõú"
      lang={lang}
      labels={{
        placeholder: "Write in Portuguese",
        leave: "Back to the chapter",
        ...(practising && { close: "Leave the practice" }),
        perfect: { title: "passaste!", say: "Está tudo certo!", hint: "Everything is right!" },
        passed: practising ? { title: "por hoje.", say: "Boa! Vê só isto.", hint: "Nice! Just look at these." } : { title: "passaste!", say: "Boa! Vê só isto.", hint: "Nice! Just look at these." },
        failed: { title: "ainda não.", say: "Vamos ver isto outra vez.", hint: "Let's look at these again." },
      }}
    />
  )
}

export { ChapterTestBlock }
