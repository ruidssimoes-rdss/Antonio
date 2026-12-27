"use client"

import * as React from "react"
import { cn } from "cn"

import { ChapterBlock } from "@/components/blocks/chapter"
import { Face } from "@/components/faces"
import { ArrowRightIcon, CircleHelpIcon, TypeIcon } from "@/components/icons"
import { AnswerField, AnswerScene } from "@/components/ui/answer-field"
import { Button } from "@/components/ui/button"
import { CourseOutline, type CourseOutlineItem } from "@/components/ui/course-outline"
import { ExamPart } from "@/components/ui/exam-part"
import { Flashcard } from "@/components/ui/flashcard"
import { FormsTable } from "@/components/ui/forms-table"
import { IntroCard, IntroCardScore } from "@/components/ui/intro-card"
import { ListenPlayer } from "@/components/ui/listen-player"
import { Note } from "@/components/ui/note"
import { Prose } from "@/components/ui/prose"
import { ReadAlong, ReadAlongTranscript } from "@/components/ui/read-along"
import { ReadAlongListen, ReadAlongPlayer, ReadAlongStart, type ReadAlongStatus } from "@/components/ui/read-along-player"
import { Question, QuestionChoice, QuestionFeedback, QuestionGap, QuestionList, QuestionPrompt } from "@/components/ui/question"
import { ReadingColumn } from "@/components/ui/page-column"
import { Scene } from "@/components/ui/scene"
import { SectionReader } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"
import { Text } from "@/components/ui/text"
import { Timer } from "@/components/ui/timer"
import { WordCard } from "@/components/ui/word-card"
import { SentenceList, WordList } from "@/components/ui/word-list"
import { WordTiles } from "@/components/ui/word-tiles"
import { YourTurn, type YourTurnState } from "@/components/ui/your-turn"

import { useDemoTheme } from "./demo-theme"
import { OpeningColumnsExample, RecordPlayerExample } from "./relatives"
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
  return <div className={cn("brand-sample w-full max-w-160 text-foreground", themeClass, className)}>{children}</div>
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

const waves = "Where waves break, when they come, and which water to stay out of."

const surf = <img src="/media/surf.jpg" alt="" />

function IntroCardDemo() {
  return (
    <>
      <Row label="A Picture, two tones and one way on">
        <Brand className="max-w-170"><ReadingColumn bare>
          <IntroCard
            titleAs="h2"
            eyebrow="Chapter 3"
            back={{ label: "Back to Level 1" }}
            title="Reading the waves,"
            subtitle="ler o mar."
            subtitleLang="pt-PT"
            media={surf}
            actions={<Button>Continue part 3</Button>}
            facts={["Waves", "56 min", "18 words"]}
          />
        </ReadingColumn></Brand>
      </Row>
      <Row label="B No picture yet: a Scene in the brand">
        <Brand className="max-w-170"><ReadingColumn bare>
          <IntroCard
            titleAs="h2"
            eyebrow="Lesson 3.3"
            title="Where the peak breaks,"
            subtitle="and how to be there first."
            description="Find the spot where each wave breaks first, so you catch it instead of being caught by it."
          />
        </ReadingColumn></Brand>
      </Row>
      <Row label="C Words alone, with key points">
        <Brand className="max-w-170"><ReadingColumn bare>
          <IntroCard
            titleAs="h2"
            media={false}
            eyebrow="Lesson 2.1 · Chapter 2"
            title="At the beach,"
            subtitle="na praia."
            subtitleLang="pt-PT"
            description="Ask the time, say where you are going and read the tide."
            actions={<Button>Start the lesson</Button>}
            points={[
              { title: "Que horas são?", lang: "pt-PT", text: "Ask the time and answer it." },
              { title: "Vou à praia", lang: "pt-PT", text: "Say where you are going." },
            ]}
          />
        </ReadingColumn></Brand>
      </Row>
      <Row label="D A score">
        <Brand className="max-w-170"><ReadingColumn bare>
          <IntroCard
            titleAs="h2"
            eyebrow="Practice · Lesson 3.3"
            title="Good session,"
            subtitle="six of eight right."
            description="Two to look at again before the chapter check."
            aside={<IntroCardScore label="Your score" score="6 of 8" value={75} items={[{ value: "4 min", label: "taken" }, { value: "3", label: "words learnt" }]} />}
            actions={<Button>Practise the 2 again</Button>}
          />
        </ReadingColumn></Brand>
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
      <Row label="A Each seed draws its own">
        <Brand className="grid max-w-170 grid-cols-3 gap-6">
          {["Safety first", "Your board", "Reading the waves"].map((seed) => <Scene key={seed} seed={seed} className="aspect-[3/4] rounded-lg" />)}
        </Brand>
      </Row>
      <Row label="B Pale, for a wide picture">
        <Brand className="max-w-170"><Scene look="pale" seed="Where the peak breaks" className="aspect-[2/1] rounded-xl" /></Brand>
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
      <OpeningColumnsExample />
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

const routeParts: CourseOutlineItem[] = [
  { id: "1", number: "1", title: "What a wave is", meta: "O que é uma onda", metaLang: "pt-PT", end: "10 min", status: "done" },
  { id: "2", number: "2", title: "Sets and lulls", meta: "Séries e calmarias", metaLang: "pt-PT", end: "12 min", status: "done" },
  { id: "3", number: "3", title: "Where the peak breaks", meta: "Onde rebenta o pico", metaLang: "pt-PT", end: "12 min", status: "current" },
  { id: "4", number: "4", title: "Rips and currents", meta: "Agueiros e correntes", metaLang: "pt-PT", end: "10 min", status: "next" },
]

function CourseOutlineDemo() {
  return (
    <>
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
    <Row label="B A chapter's parts as a route">
      <Brand>
        <CourseOutline look="route" items={routeParts} />
      </Brand>
    </Row>
    <Row label="C The route folded to where you are">
      <Brand>
        <CourseOutline look="route" items={routeParts} fold={{ title: "Where the peak breaks", note: "Part 3 of 4" }} />
      </Brand>
    </Row>
    </>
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
      <Row label="Marked by the app, with its own note">
        <Brand>
          <AnswerField answer="A maré está a subir." lang="pt-PT" defaultValue="A maré esta a subir" defaultChecked mark={(value) => (value.includes("esta ") ? { mark: "almost", note: "Esta is this. Está is the verb." } : undefined)} />
        </Brand>
      </Row>
    </>
  )
}

function ListenPlayerDemo() {
  const [playing, setPlaying] = React.useState(false)
  const [longer, setLonger] = React.useState(false)
  const [place, setPlace] = React.useState(36)
  return (
    <>
    <Row label="A longer listen, as a wave">
      <Brand>
        <ListenPlayer look="wave" duration={88} value={place} playing={longer} onPlay={() => setLonger(true)} onPause={() => setLonger(false)} onSeek={setPlace} />
      </Brand>
    </Row>
    <Row label="Listen, slower, again">
      <Brand className="flex flex-col gap-4">
        <ListenPlayer duration={3} value={playing ? 35 : 0} playing={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <AnswerField answer="A maré está a subir." lang="pt-PT" />
      </Brand>
    </Row>
    <Row label="A file that did not load">
      <Brand className="flex flex-col gap-4">
        <ListenPlayer look="wave" src="data:audio/mpeg;base64,AA==" />
      </Brand>
    </Row>
      <RecordPlayerExample />
    </>
  )
}

const lessonParts = [
  { id: "tide", title: "The tide", duration: 74 },
  { id: "waves", title: "The waves", duration: 92 },
  { id: "peak", title: "Where the peak breaks", duration: 128 },
  { id: "ask", title: "Ask before you go in", duration: 65 },
  { id: "rips", title: "Rips and currents", audio: false },
]
// Where each sentence is said, as shares of a part, and the pause near its end.
const said = [0, 0.09, 0.18, 0.37, 0.44, 0.52, 0.66, 0.92]
const track = (duration = 0) => ({
  sentences: said.map((at, i) => ({ at: at * duration, to: (said[i + 1] ?? 1) * duration })),
  turns: [{ at: 0.78 * duration, to: 0.92 * duration }],
})
const lessonTeachers = [
  { id: "marta", name: "Marta", face: <Face name="Marta Silva" /> },
  { id: "tomas", name: "Tomás", face: <Face name="Tomás Amaro" /> },
]

function ReadAlongPlayerDemo() {
  const [status, setStatus] = React.useState<ReadAlongStatus>("ready")
  const [position, setPosition] = React.useState(0)
  const [part, setPart] = React.useState("tide")
  const [teacher, setTeacher] = React.useState("marta")
  const [speed, setSpeed] = React.useState(1)
  const [transcript, setTranscript] = React.useState(false)
  const [listening, setListening] = React.useState(false)
  const at = lessonParts.findIndex(({ id }) => id === part)
  const duration = lessonParts[at].duration ?? 0
  const who = lessonTeachers.find(({ id }) => id === teacher)!
  // Stands in for a recording: a clock.
  React.useEffect(() => {
    if (status !== "playing") return
    const tick = setInterval(() => {
      setPosition((now) => {
        if (now + 0.25 * speed >= duration) setStatus("finished")
        return Math.min(now + 0.25 * speed, duration)
      })
    }, 250)
    return () => clearInterval(tick)
  }, [status, speed, duration])
  const open = (id: string) => {
    setPart(id)
    setPosition(0)
    setStatus(lessonParts.find((p) => p.id === id)?.audio === false ? "none" : "playing")
  }
  const play = () => {
    if (status === "finished") setPosition(0)
    setStatus("playing")
  }
  const pause = () => setStatus("paused")
  const bar = {
    status,
    position,
    duration,
    parts: lessonParts,
    part,
    teachers: lessonTeachers,
    teacher,
    speed,
    ...track(duration),
    keys: false,
    onPlay: play,
    onPause: pause,
    onSeek: setPosition,
    onSkip: (seconds: number) => setPosition(Math.min(Math.max(position + seconds, 0), duration)),
    onPartChange: open,
    onTeacherChange: setTeacher,
    onSpeedChange: setSpeed,
  }
  const still = { parts: lessonParts, teachers: lessonTeachers, teacher: "marta", keys: false, className: "static bg-none p-0 sm:p-0" }
  return (
    <>
      <Row label="A Press the face, and the bar comes in">
        <Brand className="flex h-60 max-w-224 flex-col overflow-hidden rounded-lg border bg-background">
          <div className="flex flex-1 items-center px-6">
            <ReadAlongStart teacher={who} note="5 parts · 6 min" status={status === "none" ? "ready" : status} started={status !== "ready"} onPlay={play} onPause={pause} />
            {status !== "ready" && <Text>The tide decides when you surf. It turns about every six hours.</Text>}
          </div>
          {status !== "ready" && <ReadAlongPlayer {...bar} className="static" transcript={transcript} onTranscriptChange={setTranscript} onListen={() => setListening(true)} />}
          <ReadAlongListen open={listening} onOpenChange={setListening} status={status} teacher={who} title={lessonParts[at].title}>
            <ReadAlongPlayer {...bar} />
          </ReadAlongListen>
        </Brand>
      </Row>
      <Row label="B Loading, no voice yet, failed, one teacher">
        <Brand className="flex max-w-224 flex-col gap-4">
          <ReadAlongPlayer {...still} status="loading" part="waves" duration={92} onTranscriptChange={() => {}} />
          <ReadAlongPlayer {...still} status="none" part="rips" onTranscriptChange={() => {}} />
          <ReadAlongPlayer {...still} status="failed" part="waves" onTranscriptChange={() => {}} />
          <ReadAlongPlayer {...still} {...track(128)} status="paused" part="peak" position={48} duration={128} teachers={lessonTeachers.slice(0, 1)} onTranscriptChange={() => {}} />
        </Brand>
      </Row>
      <Row label="C On a phone">
        <Brand className="max-w-98 overflow-hidden rounded-lg border">
          <ReadAlongPlayer {...still} {...track(92)} className="static" status="paused" part="waves" position={34} duration={92} onTranscriptChange={() => {}} onListen={() => {}} />
        </Brand>
      </Row>
    </>
  )
}

const tideClips = [
  { id: "demo-tide", words: 0 },
  { id: "demo-rises", words: 5 },
  { id: "demo-falls", words: 5 },
  { id: "demo-note", words: 0 },
]

function ReadAlongDemo() {
  const [step, setStep] = React.useState({ clip: 1, word: 2 })
  const [playing, setPlaying] = React.useState(false)
  React.useEffect(() => {
    if (!playing) return
    const { words } = tideClips[step.clip]
    const wait = setTimeout(
      () => {
        if (step.word + 1 < words) return setStep({ ...step, word: step.word + 1 })
        if (step.clip + 1 < tideClips.length) return setStep({ clip: step.clip + 1, word: 0 })
        setPlaying(false)
      },
      words ? 360 : 2400
    )
    return () => clearTimeout(wait)
  }, [playing, step])
  const { id, words } = tideClips[step.clip]
  return (
    <>
      <Row label="A On the page: press a sentence">
        <Brand className="max-w-140">
          <ReadAlong
            current={id}
            word={words ? step.word : undefined}
            clips={tideClips.map((clip) => clip.id)}
            onPlayFrom={(from) => {
              setStep({ clip: tideClips.findIndex((clip) => clip.id === from), word: 0 })
              setPlaying(true)
            }}
          >
            <div className="flex flex-col gap-6">
              <Prose>
                <p>
                  <span id="demo-tide">The tide decides when you surf, more than the wind and more than the size of the waves.</span> It only does two things.
                </p>
              </Prose>
              <SentenceList
                sentences={[
                  { id: "demo-rises", text: "A maré está a subir.", translation: "The tide is rising." },
                  { id: "demo-falls", text: "A maré está a descer.", translation: "The tide is falling." },
                ]}
              />
              <Note id="demo-note" kind="info" title="Good to know">It turns about every six hours.</Note>
            </div>
          </ReadAlong>
        </Brand>
      </Row>
      <Row label="B As a transcript">
        <Brand className="max-w-140">
          <ReadAlong current="demo-line-2" word={2}>
            <ReadAlongTranscript
              current="demo-line-2"
              lines={[
                { id: "demo-line-1", content: <>In Portuguese it is <span lang="pt-PT">a maré</span>, and it only does two things.</> },
                { id: "demo-line-2", content: <span lang="pt-PT">A maré está a subir.</span> },
                { id: "demo-line-3", content: "Now you. How do you say that the tide is rising?" },
                { id: "demo-line-4", turn: true, content: <YourTurn size="line" seconds={5} /> },
              ]}
            />
          </ReadAlong>
        </Brand>
      </Row>
    </>
  )
}

function YourTurnDemo() {
  const [state, setState] = React.useState<YourTurnState>("waiting")
  const [left, setLeft] = React.useState(5)
  React.useEffect(() => {
    if (state !== "counting") return
    const tick = setInterval(() => {
      setLeft((now) => {
        if (now <= 0.1) setState("answer")
        return Math.max(now - 0.1, 0)
      })
    }, 100)
    return () => clearInterval(tick)
  }, [state])
  const start = () => {
    setLeft(5)
    setState("counting")
  }
  const words = { answer: "A maré está a subir.", translation: "The tide is rising." }
  return (
    <>
      <Row label="A Try it">
        <Brand className="flex max-w-120 flex-col items-start gap-4">
          <YourTurn className="w-full" state={state} seconds={5} left={left} {...words} onShowAnswer={() => setState("answer")} onListen={() => {}} onAgain={start} />
          <Button variant="outline" onClick={start}>Start the pause</Button>
        </Brand>
      </Row>
      <Row label="B Waiting, counting, answered">
        <Brand className="flex max-w-120 flex-col gap-4">
          <YourTurn seconds={5} {...words} />
          <YourTurn state="counting" seconds={5} left={3} {...words} />
          <YourTurn state="answer" seconds={5} {...words} onListen={() => {}} onAgain={() => {}} />
        </Brand>
      </Row>
      <Row label="C As a line of a transcript">
        <Brand className="flex max-w-120 flex-wrap gap-4">
          <YourTurn size="line" seconds={5} />
          <YourTurn size="line" state="counting" seconds={5} left={3} />
          <YourTurn size="line" state="answer" seconds={5} />
        </Brand>
      </Row>
    </>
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
  ReadAlongDemo,
  ReadAlongPlayerDemo,
  SceneDemo,
  SectionReaderDemo,
  StatRowDemo,
  TimerDemo,
  WordCardDemo,
  WordListDemo,
  WordTilesDemo,
  YourTurnDemo,
}
