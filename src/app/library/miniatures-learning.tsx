"use client"

import type { ComponentType } from "react"

import { Face } from "@/components/faces"
import { AnswerField } from "@/components/ui/answer-field"
import { Button } from "@/components/ui/button"
import { ChatQuestion } from "@/components/ui/chat-question"
import { ChatTest } from "@/components/ui/chat-test"
import { CourseOutline } from "@/components/ui/course-outline"
import { ExamPart } from "@/components/ui/exam-part"
import { Flashcard } from "@/components/ui/flashcard"
import { FormsTable } from "@/components/ui/forms-table"
import { IntroCard } from "@/components/ui/intro-card"
import { ListenPlayer } from "@/components/ui/listen-player"
import { Note } from "@/components/ui/note"
import { Question, QuestionChoice, QuestionList, QuestionPrompt } from "@/components/ui/question"
import { Prose } from "@/components/ui/prose"
import { ReadAlong } from "@/components/ui/read-along"
import { ReadAlongStart } from "@/components/ui/read-along-player"
import { ReadingColumn } from "@/components/ui/page-column"
import { Scene } from "@/components/ui/scene"
import { StatRow } from "@/components/ui/stat-row"
import { Timer } from "@/components/ui/timer"
import { WordCard } from "@/components/ui/word-card"
import { WordList } from "@/components/ui/word-list"
import { WordTiles } from "@/components/ui/word-tiles"
import { YourTurn } from "@/components/ui/your-turn"

// Miniatures for the Learning and Reading pieces that had only an icon in
// their well: each is the real piece at rest, in a set width, with the same
// surf school words as its page. Nothing here moves; the card is a still.

const none = () => {}

function AnswerFieldMini() {
  return (
    <div className="w-96">
      <AnswerField answer="É meio-dia." lang="pt-PT" defaultValue="E meio-dia." defaultChecked why="Only the accent: é, not e." />
    </div>
  )
}

function CourseFrameMini() {
  return (
    <div className="flex h-56 w-104 overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex w-32 shrink-0 flex-col gap-1 border-r border-border p-3 text-xs text-muted-foreground">
        <span className="pb-1 font-medium text-foreground">Chapter 3</span>
        <span>3.1 What a wave is</span>
        <span className="rounded-md bg-muted px-1.5 py-1 text-foreground">3.2 Where the peak breaks</span>
        <span>3.3 Rips and currents</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <span className="text-xs text-muted-foreground">Lesson 3.2</span>
        <span className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium">Where the peak breaks</span>
        <Scene seed="Where the peak breaks" className="aspect-[2/1] rounded-lg" />
      </div>
    </div>
  )
}

function CourseOutlineMini() {
  return (
    <div className="w-96">
      <CourseOutline
        items={[
          { id: "3.1", number: "3.1", title: "What a wave is", meta: "10 min", status: "done" },
          { id: "3.2", number: "3.2", title: "Where the peak breaks", status: "current", progress: 40, end: <Button size="sm">Continue</Button> },
          { id: "3.3", number: "3.3", title: "Rips and currents", meta: "10 min", status: "next" },
        ]}
      />
    </div>
  )
}

function ExamPartMini() {
  return (
    <div className="flex w-96 flex-col gap-6">
      <ExamPart n={1} of={3} title="Listening" state="done" line="Handed in · 10 of 10 answered" />
      <ExamPart n={3} of={3} title="Writing" state="locked" line="2 tasks · opens after Reading" />
    </div>
  )
}

function FlashcardMini() {
  return (
    <div className="w-72">
      <Flashcard term="a maré" detail="noun, feminine" meaning="the tide" revealed={false} onListen={none} />
    </div>
  )
}

function FormsTableMini() {
  return (
    <div className="w-96">
      <FormsTable
        label="remar"
        persons={["eu", "tu", "ele, ela", "nós"]}
        sets={[
          { name: "Present", forms: ["remo", "remas", "rema", "remamos"] },
          { name: "Past", forms: ["remei", "remaste", "remou", "remámos"] },
        ]}
        stem="rem"
        onListen={none}
      />
    </div>
  )
}

function IntroCardMini() {
  return (
    <ReadingColumn bare className="w-140">
      <IntroCard
        titleAs="h3"
        eyebrow="Chapter 3"
        title="Reading the waves,"
        subtitle="ler o mar."
        media={<img src="/media/surf.jpg" alt="" />}
        actions={<Button>Continue part 3</Button>}
      />
    </ReadingColumn>
  )
}

function ListenPlayerMini() {
  return (
    <div className="w-88">
      <ListenPlayer duration={3} value={35} playing={false} onPlay={none} onPause={none} />
    </div>
  )
}

function NoteMini() {
  return (
    <div className="w-96">
      <Note kind="info" title="Good to know">Peaks move with the tide. A spot that works at low tide can be empty two hours later.</Note>
    </div>
  )
}

function QuestionMini() {
  return (
    <div className="w-104">
      <QuestionList>
        <Question n={1} kind="Choose one" state="open">
          <QuestionPrompt>When do the waves break first at low tide?</QuestionPrompt>
          <QuestionChoice choices={["At the water's edge", "On the sand bar, 80 metres out"]} value={1} />
        </Question>
      </QuestionList>
    </div>
  )
}

function SceneMini() {
  return (
    <div className="grid w-104 grid-cols-3 gap-3">
      <Scene look="pale" seed="Where the peak breaks" className="col-span-3 aspect-[2.4/1] rounded-xl" />
      {["Safety first", "Your board", "Reading the waves"].map((seed) => (
        <Scene key={seed} seed={seed} className="aspect-[3/4] rounded-lg" />
      ))}
    </div>
  )
}

function SectionReaderMini() {
  return (
    <div className="flex w-120 flex-col gap-3">
      <span className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium">Where the peak breaks</span>
      <div className="grid grid-cols-3 gap-2">
        {["What the peak is", "How to find it", "Words"].map((title, index) => (
          <div key={title} className="flex aspect-[3/4] flex-col gap-1.5 rounded-lg border border-border bg-background p-2.5">
            <span className="text-xs font-medium">{index + 1}. {title}</span>
            <span className="text-xs leading-4 text-muted-foreground">
              {["The peak is where a wave first breaks.", "Watch the sets from the sand first.", "o pico, a série, a espuma"][index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatRowMini() {
  return (
    <div className="w-104">
      <StatRow look="framed" items={[{ value: "75%", label: "right" }, { value: "4 min", label: "taken" }, { value: "3", label: "words learnt" }, { value: "4 days", label: "in a row" }]} />
    </div>
  )
}

// The timer where it lives: the bar of a timed exam part, the clock beside
// the part's name and its progress. Static.
function TimerMini() {
  return (
    <div className="flex w-104 flex-col overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex h-12 items-center justify-between border-b border-border px-4">
        <div className="flex flex-col">
          <span className="text-sm font-medium">Part 2: Reading</span>
          <span className="text-xs text-muted-foreground">Question 4 of 10</span>
        </div>
        <Timer remaining={12 * 60 + 5} running={false} />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <span className="text-sm">Onde é que as ondas rebentam primeiro?</span>
        <div className="h-1.5 w-full rounded-full bg-muted">
          <div className="h-1.5 w-2/5 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  )
}

function WordCardMini() {
  return (
    <div className="w-66">
      <WordCard term="a calmaria" meaning="the lull between two sets" onListen={none} />
    </div>
  )
}

function WordListMini() {
  return (
    <div className="w-104">
      <WordList
        onListen={none}
        words={[
          { term: "a onda", meaning: "the wave", kind: "fem.", status: "known" },
          { term: "o pico", meaning: "the peak", kind: "masc.", status: "learning" },
          { term: "remar", meaning: "to paddle", kind: "verb", status: "new" },
        ]}
      />
    </div>
  )
}

function WordTilesMini() {
  return (
    <div className="w-104">
      <WordTiles tiles={["O", "Natal", "é", "em", "dezembro"]} distractors={["no", "está"]} lang="pt-PT" />
    </div>
  )
}

function ReadAlongMini() {
  return (
    <div className="w-88">
      <ReadAlong current="mini-tide" word={3}>
        <Prose>
          <p><span id="mini-tide">The tide decides when you surf.</span> It rises, and it falls, about every six hours.</p>
        </Prose>
      </ReadAlong>
    </div>
  )
}

function ReadAlongPlayerMini() {
  return <ReadAlongStart teacher={{ id: "marta", name: "Marta", face: <Face name="Marta Silva" /> }} note="5 parts · 6 min" />
}

function ChatQuestionMini() {
  return (
    <div data-register="reading" className="w-88">
      <ChatQuestion
        lang="pt-PT"
        value="Acordo às sete."
        item={{ id: "wake", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete.", "Acordo a sete."], answer: "Acordo às sete." }}
      />
    </div>
  )
}

function ChatTestMini() {
  return (
    <div className="w-98 overflow-hidden rounded-xl border">
      <ChatTest
        title="Reading the waves"
        media={<img src="/media/surf.jpg" alt="" />}
        from={{ name: "Marta", face: <Face name="Marta Silva" /> }}
        items={[
          { id: "where", kind: "choice", media: <img src="/media/surf.jpg" alt="" />, say: "Adivinha onde está o Tomás.", options: ["Na areia.", "No mar."], answer: "No mar." },
          { id: "wake", kind: "note", say: "O que fazes no sábado?" },
        ]}
        lang="pt-PT"
        className="h-130"
      />
    </div>
  )
}

function YourTurnMini() {
  return (
    <div className="w-96">
      <YourTurn state="counting" seconds={5} left={3} />
    </div>
  )
}

const miniaturesLearning: Record<string, ComponentType<{ awake: boolean }>> = {
  "answer-field": AnswerFieldMini,
  "chat-question": ChatQuestionMini,
  "chat-test": ChatTestMini,
  "course-frame": CourseFrameMini,
  "course-outline": CourseOutlineMini,
  "exam-part": ExamPartMini,
  flashcard: FlashcardMini,
  "forms-table": FormsTableMini,
  "intro-card": IntroCardMini,
  "listen-player": ListenPlayerMini,
  note: NoteMini,
  question: QuestionMini,
  "read-along": ReadAlongMini,
  "read-along-player": ReadAlongPlayerMini,
  scene: SceneMini,
  "section-reader": SectionReaderMini,
  "stat-row": StatRowMini,
  timer: TimerMini,
  "word-card": WordCardMini,
  "word-list": WordListMini,
  "word-tiles": WordTilesMini,
  "your-turn": YourTurnMini,
}

export { miniaturesLearning }
