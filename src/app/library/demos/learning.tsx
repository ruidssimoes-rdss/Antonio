"use client"

import * as React from "react"
import { cn } from "cn"

import { ChapterBlock } from "@/components/blocks/chapter"
import { ArrowRightIcon, CircleHelpIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { AnswerField, AnswerScene } from "@/components/ui/answer-field"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader } from "@/components/ui/card"
import { CourseOutline } from "@/components/ui/course-outline"
import { ExamPart } from "@/components/ui/exam-part"
import { Flashcard } from "@/components/ui/flashcard"
import { FormsTable } from "@/components/ui/forms-table"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { ListenPlayer } from "@/components/ui/listen-player"
import { Note } from "@/components/ui/note"
import { Prose } from "@/components/ui/prose"
import { Question, QuestionChoice, QuestionFeedback, QuestionGap, QuestionList, QuestionPrompt } from "@/components/ui/question"
import { Scene } from "@/components/ui/scene"
import { SectionReader } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"
import { Text } from "@/components/ui/text"
import { Timer } from "@/components/ui/timer"
import { WordCard } from "@/components/ui/word-card"
import { SentenceList, WordList } from "@/components/ui/word-list"
import { WordTiles } from "@/components/ui/word-tiles"

import { useDemoTheme } from "./demo-theme"
import { Row } from "./row"

function Box({ children, className }: { children: React.ReactNode; className?: string }) {
  const { themeClass } = useDemoTheme()
  return (
    <div className={cn("h-140 w-224 max-w-full overflow-auto rounded-lg border [transform:translateZ(0)]", className)}>
      <div className={cn("brand-sample min-h-full bg-background text-foreground", themeClass)}>{children}</div>
    </div>
  )
}

function Brand({ children, className }: { children: React.ReactNode; className?: string }) {
  const { themeClass } = useDemoTheme()
  return <div className={cn("brand-sample w-full max-w-160 bg-background text-foreground", themeClass, className)}>{children}</div>
}

function CourseFrameDemo() {
  return (
    <>
      <Row label="A Without a sidebar">
        <Box><ChapterBlock /></Box>
      </Row>
      <Row label="B With a sidebar">
        <Box><ChapterBlock state="sidebar" /></Box>
      </Row>
    </>
  )
}

const lessonFigures = [
  { value: "12 min", label: "to read" },
  { value: "4", label: "sections" },
  { value: "4", label: "new words" },
  { value: "8", label: "questions" },
]

function IntroCardDemo() {
  return (
    <>
      <Row label="A Page: figures on the picture, key points">
        <Brand className="max-w-170">
          <IntroCard
            titleAs="h2"
            eyebrow="Lesson 3.3 · Chapter 3"
            title="Where the peak breaks"
            description="Find the spot where each wave breaks first, so you catch it instead of being caught by it."
            aside={
              <IntroCardFloat>
                <CardContent><StatRow items={lessonFigures} /></CardContent>
              </IntroCardFloat>
            }
            points={[
              { title: "Read the water", text: "Spot the peak from the beach before you paddle out." },
              { title: "Pick your place", text: "Line up two marks on land and sit just wide of them." },
            ]}
          />
        </Brand>
      </Row>
      <Row label="B Page: actions">
        <Brand className="max-w-170">
          <IntroCard
            titleAs="h2"
            eyebrow="Chapter 3 of 6"
            title="Reading the waves"
            description="Where waves break, when they come, and which water to stay out of."
            actions={<><Button>Continue lesson 3.3</Button><Button variant="outline">Practise</Button></>}
          />
        </Brand>
      </Row>
      <Row label="C Page without a picture: points and actions">
        <Brand className="max-w-170">
          <IntroCard
            titleAs="h2"
            media={false}
            eyebrow="Lesson 2.1 · Chapter 2"
            title="At the beach"
            description="Ask the time, say where you are going and read the tide."
            points={[
              { title: "Que horas são?", lang: "pt-PT", text: "Ask the time and answer it." },
              { title: "Vou à praia", lang: "pt-PT", text: "Say where you are going." },
            ]}
            actions={<Button>Start the lesson</Button>}
          />
        </Brand>
      </Row>
      <Row label="D Card: the earlier look">
        <Brand className="max-w-200">
          <IntroCard
            look="card"
            titleAs="h2"
            icon={<WavesIcon />}
            eyebrow="Chapter 3 of 6"
            title="Reading the waves"
            description="Where waves break, when they come, and which water to stay out of."
            actions={<Button>Continue lesson 3.3</Button>}
          />
        </Brand>
      </Row>
    </>
  )
}

function NoteDemo() {
  return (
    <Row label="A Info, warning, success, destructive">
      <Brand className="flex flex-col gap-4">
        <Note kind="info" title="Good to know">Peaks move with the tide. A spot that works at low tide can be empty two hours later.</Note>
        <Note kind="warning" title="Watch out">Never sit right on the peak in your first weeks. That is where the lip lands.</Note>
        <Note kind="success" title="You have this">Three clean pop ups in a row. Try the white water next.</Note>
        <Note kind="destructive" title="Stay out">Red flag today: the rip by the rocks is running.</Note>
      </Brand>
    </Row>
  )
}

function SceneDemo() {
  return (
    <>
      <Row label="A Wide, as a cover">
        <Brand className="max-w-170"><Scene seed="Where the peak breaks" className="aspect-[2/1] rounded-2xl" /></Brand>
      </Row>
      <Row label="B Each seed draws its own">
        <Brand className="grid max-w-170 grid-cols-3 gap-3">
          {["Safety first", "Your board", "Reading the waves"].map((seed) => <Scene key={seed} seed={seed} className="aspect-square rounded-xl" />)}
        </Brand>
      </Row>
    </>
  )
}

function StatRowDemo() {
  return (
    <>
      <Row label="A Plain, inside a card">
        <Brand className="max-w-64"><StatRow items={lessonFigures} /></Brand>
      </Row>
      <Row label="B Framed">
        <Brand><StatRow look="framed" items={[{ value: "75%", label: "right" }, { value: "4 min", label: "taken" }, { value: "3", label: "words learnt" }, { value: "4 days", label: "in a row" }]} /></Brand>
      </Row>
    </>
  )
}

function QuestionDemo() {
  const [choice, setChoice] = React.useState<string>()
  const [checked, setChecked] = React.useState(false)
  return (
    <>
      <Row label="A Practice: dashes, upcoming shown">
        <Brand>
          <QuestionList marks={["right", "open", "todo"]} count="1 of 3" sticky={false}>
            <Question n={1} kind="Choose" state="answered" result="right" prompt="Where does a wave break first?" answer="The peak">
              <QuestionFeedback result="right" title="Right.">The peak is where white water first shows.</QuestionFeedback>
            </Question>
            <Question n={2} kind="Fill the gap" state="open">
              <QuestionGap before="Most beaches give three to seven waves in a" after="." choices={["peak", "lull", "set"]} value={choice} onValueChange={(v) => !checked && setChoice(v)} checked={checked} answer="set" />
              {checked ? (
                <QuestionFeedback result={choice === "set" ? "right" : "wrong"} title={choice === "set" ? "Right." : "Not quite."}>A set is a group of bigger waves arriving together.</QuestionFeedback>
              ) : (
                <div className="flex gap-2">
                  <Button disabled={!choice} onClick={() => setChecked(true)}>Check</Button>
                  <Button variant="ghost" className="text-muted-foreground"><CircleHelpIcon />Hint</Button>
                </div>
              )}
            </Question>
            <Question n={3} kind="Choose" state="waiting" prompt="Which break peaks in the same spot every time?" />
          </QuestionList>
        </Brand>
      </Row>
      <Row label="C Choose one, checked">
        <Brand>
          <QuestionList>
            <Question n={1} kind="Choose one" state="open">
              <QuestionPrompt>When do the waves break first at low tide?</QuestionPrompt>
              <QuestionChoice choices={["Right at the water's edge", "On the sand bar, about 80 metres out", "Only when the tide is rising"]} value={0} checked answer={1} />
              <QuestionFeedback result="wrong" title="Not quite.">At low tide the sand bar is close to the surface, so waves trip on it first.</QuestionFeedback>
              <Button className="h-11 self-start px-5 text-[length:var(--text-touch)] leading-(--text-touch--line-height)">Next question<ArrowRightIcon data-icon="inline-end" /></Button>
            </Question>
          </QuestionList>
        </Brand>
      </Row>
      <Row label="B Exam: upcoming folded">
        <Brand>
          <QuestionList title="Reading" value={50} count="3 of 6" upcoming="folded" sticky={false}>
            <Question n={1} kind="Choose" state="answered" result="right" prompt="Which way does the beach face?" answer="South west" />
            <Question n={2} kind="True or false" state="answered" result="wrong" prompt="The bar forms at high tide." answer="True" />
            <Question n={3} kind="Write it" state="answered" result="almost" prompt="The tide is rising." answer="A mare está a subir." />
            <Question n={4} kind="Choose" state="waiting" />
          </QuestionList>
        </Brand>
      </Row>
    </>
  )
}

function ExamPartDemo() {
  return (
    <Row label="A Done, current, locked">
      <Brand className="flex flex-col gap-10">
        <ExamPart n={1} of={3} title="Listening" state="done" line="Handed in · 10 of 10 answered" />
        <ExamPart
          n={2}
          of={3}
          title="Reading"
          state="current"
          passage={{
            title: "The beach in winter",
            description: "Read the text, then answer 1 to 6.",
            paragraphs: ["At low tide a sand bar forms about eighty metres out, and the waves break there first before reforming closer in."],
          }}
        />
        <ExamPart n={3} of={3} title="Writing" state="locked" line="2 tasks · opens when you hand in Reading" />
      </Brand>
    </Row>
  )
}

const readerSections = [
  { id: "what", title: "What the peak is", content: <Prose size="book"><p>Every wave breaks first at one point, the peak, and then peels away to one or both sides.</p></Prose> },
  {
    id: "find",
    title: "How to find it",
    content: (
      <Note kind="info" title="Good to know">Peaks move with the tide.</Note>
    ),
  },
  { id: "words", title: "Words from this lesson", content: <div className="grid gap-3 sm:grid-cols-2"><WordCard term="o pico" meaning="the peak" /><WordCard term="a série" meaning="the set" /></div> },
]

function SectionReaderDemo() {
  const [marked, setMarked] = React.useState<string[]>(["what"])
  return (
    <>
      <Row label="A Scroll, with bookmarks">
        <Box className="h-120"><div className="mx-auto max-w-160 p-6"><SectionReader sections={readerSections} marked={marked} onMarkedChange={setMarked} tools={<Button variant="ghost" size="icon" aria-label="Text size"><TypeIcon /></Button>} /></div></Box>
      </Row>
      <Row label="B Pages">
        <Box className="h-120"><div className="mx-auto max-w-160 p-6"><SectionReader sections={readerSections} defaultView="pages" defaultPage={1} head={<Text variant="strong">Where the peak breaks</Text>} /></div></Box>
      </Row>
      <Row label="C Grid">
        <Box className="h-120"><div className="mx-auto max-w-200 p-6"><SectionReader sections={readerSections} defaultView="grid" defaultPage={1} read={["what"]} marked={marked} head={<Text variant="strong">Where the peak breaks</Text>} /></div></Box>
      </Row>
    </>
  )
}

function WordCardDemo() {
  return (
    <Row label="A Two across">
      <Brand className="grid gap-3 sm:grid-cols-2">
        <WordCard term="o pico" meaning="the peak, where a wave breaks first" onListen={() => {}} />
        <WordCard term="a calmaria" meaning="the lull, the calm between two sets" onListen={() => {}} />
      </Brand>
    </Row>
  )
}

function WordListDemo() {
  return (
    <>
      <Row label="A Words">
        <Brand>
          <WordList
            onListen={() => {}}
            words={[
              { term: "a onda", meaning: "the wave", kind: "fem.", status: "known", href: "#a-onda" },
              { term: "o pico", meaning: "the peak", kind: "masc.", status: "learning", href: "#o-pico" },
              { term: "remar", meaning: "to paddle", kind: "verb", status: "new", href: "#remar" },
            ]}
          />
        </Brand>
      </Row>
      <Row label="B Sentences">
        <Brand>
          <SentenceList onListen={() => {}} sentences={[{ text: "A maré está a subir.", translation: "The tide is coming in." }]} />
        </Brand>
      </Row>
    </>
  )
}

function FormsTableDemo() {
  const persons = ["eu", "tu", "ele, ela, você", "nós", "vós", "eles, elas, vocês"]
  const sets = [
    { name: "Present", forms: ["remo", "remas", "rema", "remamos", "remais", "remam"] },
    { name: "Past", forms: ["remei", "remaste", "remou", "remámos", "remastes", "remaram"] },
    { name: "Future", forms: ["remarei", "remarás", "remará", "remaremos", "remareis", "remarão"] },
  ]
  return (
    <>
      <Row label="A Wide: every tense">
        <Brand><FormsTable label="remar" persons={persons} sets={sets} stem="rem" onListen={() => {}} /></Brand>
      </Row>
      <Row label="B Narrow: one tense at a time">
        <Brand className="max-w-90"><FormsTable label="remar" persons={persons} sets={sets} stem="rem" onListen={() => {}} /></Brand>
      </Row>
      <Row label="C Narrow, six tenses: the switch scrolls">
        <Brand className="max-w-90">
          <FormsTable
            label="remar"
            persons={persons}
            sets={[...sets, { name: "Imperfect", forms: ["remava", "remavas", "remava", "remávamos", "remáveis", "remavam"] }, { name: "Conditional", forms: ["remaria", "remarias", "remaria", "remaríamos", "remaríeis", "remariam"] }, { name: "Subjunctive", forms: ["reme", "remes", "reme", "rememos", "remeis", "remem"] }]}
            stem="rem"
            onListen={() => {}}
          />
        </Brand>
      </Row>
    </>
  )
}

function CourseOutlineDemo() {
  return (
    <Row label="A A chapter's lessons">
      <Brand>
        <CourseOutline
          items={[
            { id: "3.1", number: "3.1", title: "What a wave is", meta: "10 min", status: "done" },
            { id: "3.2", number: "3.2", title: "Where the peak breaks", status: "current", progress: 40, end: <Button size="sm">Continue</Button> },
            { id: "3.3", number: "3.3", title: "Rips and currents", meta: "10 min", status: "next" },
          ]}
        />
      </Brand>
    </Row>
  )
}

function FlashcardDemo() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <Row label="A Word, then meaning">
      <Brand className="flex max-w-80 flex-col gap-8">
        <Flashcard
          term="a maré"
          detail="noun, feminine"
          meaning="the tide"
          example={{ text: "A maré está a subir.", translation: "The tide is coming in." }}
          revealed={revealed}
          onListen={() => {}}
        />
        <Button variant="outline" onClick={() => setRevealed((v) => !v)}>{revealed ? "Hide meaning" : "Show meaning"}</Button>
      </Brand>
    </Row>
  )
}

function AnswerFieldDemo() {
  return (
    <>
      <Row label="Reply, then Check">
        <Brand className="flex flex-col gap-4">
          <AnswerScene scene="A friend on the sand asks what time it is. It is noon." line="Que horas são?" lang="pt-PT" onListen={() => {}} />
          <AnswerField answer="É meio-dia." lang="pt-PT" why="Meio-dia is noon; é, not são, because it is one hour." />
        </Brand>
      </Row>
      <Row label="Almost: only the accent">
        <Brand>
          <AnswerField answer="É meio-dia." lang="pt-PT" defaultValue="E meio-dia." defaultChecked why="Meio-dia is noon; é, not são, because it is one hour." />
        </Brand>
      </Row>
    </>
  )
}

function ListenPlayerDemo() {
  const [playing, setPlaying] = React.useState(false)
  return (
    <Row label="Listen, slower, again">
      <Brand className="flex flex-col gap-4">
        <ListenPlayer duration={3} value={playing ? 35 : 0} playing={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <AnswerField answer="A maré está a subir." lang="pt-PT" />
      </Brand>
    </Row>
  )
}

function WordTilesDemo() {
  return (
    <Row label="Build the sentence">
      <Brand>
        <WordTiles tiles={["O", "Natal", "é", "em", "dezembro"]} distractors={["no", "está"]} lang="pt-PT" why="Months take em: em dezembro." />
      </Brand>
    </Row>
  )
}

function TimerDemo() {
  return (
    <>
      <Row label="A Counting down">
        <Brand className="flex flex-wrap items-center gap-4"><Timer duration={18 * 60 + 42} /></Brand>
      </Row>
      <Row label="B Paused, the last five minutes, time up">
        <Brand className="flex flex-wrap items-center gap-4">
          <Timer remaining={12 * 60 + 5} running={false} />
          <Timer remaining={4 * 60 + 30} />
          <Timer remaining={0} />
        </Brand>
      </Row>
    </>
  )
}

export {
  AnswerFieldDemo,
  CourseFrameDemo,
  CourseOutlineDemo,
  ExamPartDemo,
  FlashcardDemo,
  FormsTableDemo,
  IntroCardDemo,
  ListenPlayerDemo,
  NoteDemo,
  QuestionDemo,
  SceneDemo,
  SectionReaderDemo,
  StatRowDemo,
  TimerDemo,
  WordCardDemo,
  WordListDemo,
  WordTilesDemo,
}
