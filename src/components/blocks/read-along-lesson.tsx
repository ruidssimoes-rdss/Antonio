"use client"

import * as React from "react"

import { Face } from "@/components/faces"
import { CourseFrame, CourseHeading, CourseSection } from "@/components/ui/course-frame"
import { Note } from "@/components/ui/note"
import { PageSections } from "@/components/ui/page-column"
import { Prose } from "@/components/ui/prose"
import { ReadAlong, ReadAlongTranscript, type ReadAlongAway } from "@/components/ui/read-along"
import { voiceLevels } from "@/components/ui/narrator"
import { ReadAlongListen, ReadAlongPlayer, ReadAlongStart, type ReadAlongPart, type ReadAlongStatus } from "@/components/ui/read-along-player"
import { ReaderSection } from "@/components/ui/reader"
import { Text } from "@/components/ui/text"
import { SentenceList, WordList } from "@/components/ui/word-list"
import { YourTurn } from "@/components/ui/your-turn"

// Read-along lesson: a lesson to read, to listen to, or both at once. Until
// the teacher's face is pressed it is only a page. Then the bar comes in at
// the foot and the page follows the voice: the sentence being said is
// marked, and a press on any sentence plays from there. Transcript swaps the
// page for the teacher's exact words; Just listen clears the screen for the
// orb. The voice leaves a pause after a question, and Your Turn counts it.
// useVoice is what an app brings of its own: one audio element, and the
// list that says when each clip starts and ends in each teacher's take. The
// same clip has the same id in every take, which is how a change of teacher
// finds its place again.

type Cue = {
  id: string
  // In seconds, from the start of the recording.
  at: number
  to: number
  // The exact words, with *Portuguese* between stars.
  text?: string
  // When each word starts, for the sentences that are timed word by word.
  words?: number[]
  // A pause to answer in, in seconds.
  turn?: number
}
type Recording = { length: number; cues: Cue[] }

const teachers = [
  { id: "marta", name: "Marta", face: <Face name="Marta Silva" /> },
  { id: "tomas", name: "Tomás", face: <Face name="Tomás Amaro" /> },
]

const recordings: Record<string, Record<string, Recording>> = {
  tide: {
    marta: {
      length: 30.66,
      cues: [
        { id: "hello", at: 0.3, to: 2.99, text: "*Olá*, I'm Marta. Today we talk about the sea." },
        { id: "tide-1", at: 3.54, to: 5.43, text: "The tide decides when you surf." },
        { id: "tide-2", at: 5.98, to: 11.68, text: "In Portuguese it is *a maré*, and it only does two things: it rises, and it falls." },
        { id: "tide-up", at: 12.23, to: 13.42, text: "*A maré está a subir.*", words: [12.23, 12.35, 12.65, 12.94, 13.07] },
        { id: "tide-down", at: 13.97, to: 15.17, text: "*A maré está a descer.*", words: [13.97, 14.09, 14.37, 14.66, 14.78] },
        { id: "tide-note", at: 15.72, to: 19.8, text: "It turns about every six hours, so a flat morning can be a good afternoon." },
        { id: "tide-ask", at: 20.35, to: 23.17, text: "Now you. How do you say: the tide is rising?" },
        { id: "tide-turn", at: 23.72, to: 28.72, turn: 5 },
        { id: "tide-answer", at: 28.72, to: 30.11, text: "*A maré está a subir.*", words: [28.72, 28.87, 29.21, 29.56, 29.7] },
      ],
    },
    tomas: {
      length: 32.65,
      cues: [
        { id: "hello", at: 0.3, to: 3.33, text: "*Olá!* Tomás here. Ready for the sea?" },
        { id: "tide-1", at: 3.88, to: 6.69, text: "Before anything else, look at the tide." },
        { id: "tide-2", at: 7.24, to: 13.21, text: "We call it *a maré*. It goes up, it goes down, and that is all it does." },
        { id: "tide-up", at: 13.76, to: 15.29, text: "*A maré está a subir.*", words: [13.76, 13.92, 14.3, 14.68, 14.84] },
        { id: "tide-down", at: 15.84, to: 17.23, text: "*A maré está a descer.*", words: [15.84, 15.98, 16.31, 16.64, 16.78] },
        { id: "tide-note", at: 17.78, to: 21.63, text: "Six hours up, six hours down, more or less." },
        { id: "tide-ask", at: 22.18, to: 25.11, text: "Your go. Tell me the tide is rising." },
        { id: "tide-turn", at: 25.66, to: 30.66, turn: 5 },
        { id: "tide-answer", at: 30.66, to: 32.1, text: "*A maré está a subir.*", words: [30.66, 30.81, 31.17, 31.53, 31.68] },
      ],
    },
  },
  waves: {
    marta: {
      length: 22.77,
      cues: [
        { id: "waves-1", at: 0.3, to: 3.09, text: "Now the waves. They never come one at a time." },
        { id: "waves-2", at: 3.64, to: 5.89, text: "They come in a set, and then the sea goes quiet." },
        { id: "waves-set", at: 6.44, to: 8.0, text: "*a série*, the set." },
        { id: "waves-lull", at: 8.55, to: 10.17, text: "*a calmaria*, the lull." },
        { id: "waves-peak", at: 10.72, to: 11.85, text: "*o pico*, the peak." },
        { id: "waves-tip", at: 12.4, to: 15.32, text: "Paddle out in the lull. *Rema na calmaria.*" },
        { id: "waves-ask", at: 15.87, to: 17.17, text: "How do you say: the peak?" },
        { id: "waves-turn", at: 17.72, to: 21.72, turn: 4 },
        { id: "waves-answer", at: 21.72, to: 22.22, text: "*O pico.*", words: [21.72, 21.87] },
      ],
    },
    tomas: {
      length: 27.59,
      cues: [
        { id: "waves-1", at: 0.3, to: 3.81, text: "Right, waves. Watch them before you go in." },
        { id: "waves-2", at: 4.36, to: 8.12, text: "A few big ones together, then nothing for a while." },
        { id: "waves-set", at: 8.67, to: 10.34, text: "*a série*, a set." },
        { id: "waves-lull", at: 10.89, to: 13.36, text: "*a calmaria*, the quiet part." },
        { id: "waves-peak", at: 13.91, to: 15.92, text: "*o pico*, where it breaks first." },
        { id: "waves-tip", at: 16.47, to: 19.62, text: "Go when it is quiet. *Rema na calmaria.*" },
        { id: "waves-ask", at: 20.17, to: 21.95, text: "So, what is the peak?" },
        { id: "waves-turn", at: 22.5, to: 26.5, turn: 4 },
        { id: "waves-answer", at: 26.5, to: 27.04, text: "*O pico.*", words: [26.5, 26.66] },
      ],
    },
  },
  ask: {
    marta: {
      length: 24.05,
      cues: [
        { id: "ask-1", at: 0.3, to: 3.7, text: "One more. Always ask somebody who is already wet." },
        { id: "ask-good", at: 4.25, to: 5.59, text: "*Está bom para surfar?*", words: [4.25, 4.57, 4.83, 5.15] },
        { id: "ask-no", at: 6.14, to: 8.45, text: "*Hoje não. Há muita corrente.*", words: [6.14, 6.57, 6.91, 7.18, 7.69] },
        { id: "ask-2", at: 9.0, to: 13.3, text: "Not today, there is a lot of current. That answer can save your morning." },
        { id: "ask-ask", at: 13.85, to: 15.58, text: "Ask if it is good for surfing." },
        { id: "ask-turn", at: 16.13, to: 22.13, turn: 6 },
        { id: "ask-answer", at: 22.13, to: 23.5, text: "*Está bom para surfar?*", words: [22.13, 22.45, 22.72, 23.05] },
      ],
    },
    tomas: {
      length: 24.59,
      cues: [
        { id: "ask-1", at: 0.3, to: 4.11, text: "Last thing. Ask the people coming out of the water." },
        { id: "ask-good", at: 4.66, to: 6.07, text: "*Está bom para surfar?*", words: [4.66, 5.0, 5.27, 5.61] },
        { id: "ask-no", at: 6.62, to: 8.93, text: "*Hoje não. Há muita corrente.*", words: [6.62, 7.05, 7.4, 7.66, 8.17] },
        { id: "ask-2", at: 9.48, to: 12.7, text: "Not today, too much current. Believe them." },
        { id: "ask-ask", at: 13.25, to: 16.12, text: "You ask me. Is it good for surfing?" },
        { id: "ask-turn", at: 16.67, to: 22.67, turn: 6 },
        { id: "ask-answer", at: 22.67, to: 24.04, text: "*Está bom para surfar?*", words: [22.67, 23.0, 23.26, 23.59] },
      ],
    },
  },
}

const titles = [
  { id: "tide", title: "The tide" },
  { id: "waves", title: "The waves" },
  { id: "ask", title: "Ask before you go in" },
  { id: "rips", title: "Rips and currents" },
]

const cuesOf = (part: string, teacher: string) => recordings[part]?.[teacher]?.cues ?? []
const spoken = (text: string) => text.split(/\*([^*]+)\*/).map((words, i) => (i % 2 ? <span key={i} lang="pt-PT">{words}</span> : words))
// Every clip that is on the page, in every part.
const clips = Object.values(recordings).flatMap(({ marta }) => marta.cues.filter(({ turn }) => !turn).map(({ id }) => id))
const partOf = (clip: string) => Object.keys(recordings).find((part) => recordings[part].marta.cues.some(({ id }) => id === clip))

type Place = { part: string; teacher: string; position: number }

function useVoice(from: Place, started: boolean, listening: boolean) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [place, setPlace] = React.useState(from)
  const [status, setStatus] = React.useState<ReadAlongStatus>(started ? "paused" : "ready")
  const [speed, setSpeed] = React.useState(1)

  React.useEffect(() => () => audio.current?.pause(), [])

  // How loud this recording is, for the view for just listening. While it is
  // not there the Narrator keeps a cadence of its own.
  const { part, teacher } = place
  const [loudness, setLoudness] = React.useState<{ of: string; at: (seconds: number) => number }>()
  const of = `/blocks/read-along/${part}-${teacher}.mp3`
  React.useEffect(() => {
    if (!listening || !recordings[part]) return
    const stop = new AbortController()
    voiceLevels(of, stop.signal).then((at) => { if (!stop.signal.aborted) setLoudness({ of, at }) }, () => {})
    return () => stop.abort()
  }, [listening, part, of])

  // The place in the recording, ten times a second while it plays.
  React.useEffect(() => {
    if (status !== "playing") return
    const tick = setInterval(() => {
      const position = audio.current?.currentTime ?? 0
      setPlace((now) => (now.position === position ? now : { ...now, position }))
    }, 100)
    return () => clearInterval(tick)
  }, [status])

  function player() {
    if (audio.current) return audio.current
    const el = new Audio()
    el.addEventListener("playing", () => setStatus("playing"))
    el.addEventListener("ended", () => setStatus("finished"))
    el.addEventListener("error", () => setStatus("failed"))
    // Also when the phone itself pauses it: a call, the lock screen.
    el.addEventListener("pause", () => setStatus((now) => (now === "playing" && !el.ended ? "paused" : now)))
    return (audio.current = el)
  }

  // Everything that moves the voice comes through here.
  function go(to: Partial<Place>, play: boolean) {
    const next = { ...place, ...to }
    setPlace(next)
    if (!recordings[next.part]) {
      audio.current?.pause()
      return setStatus("none")
    }
    const el = player()
    const src = `/blocks/read-along/${next.part}-${next.teacher}.mp3`
    if (el.getAttribute("src") !== src || el.error) {
      setStatus(play ? "loading" : "paused")
      el.src = src
      el.addEventListener("loadedmetadata", () => { el.currentTime = next.position }, { once: true })
    } else el.currentTime = next.position
    el.defaultPlaybackRate = el.playbackRate = speed
    if (play) el.play().catch((error: Error) => { if (error.name === "NotAllowedError") setStatus("paused") })
    else setStatus((now) => (now === "finished" ? "paused" : now))
  }

  return {
    ...place,
    status,
    speed,
    level: loudness?.of === of ? () => loudness.at(audio.current?.currentTime ?? 0) : undefined,
    go,
    pause: () => audio.current?.pause(),
    setSpeed: (rate: number) => {
      setSpeed(rate)
      if (audio.current) audio.current.playbackRate = rate
    },
  }
}

function Lesson({ state }: { state: string }) {
  // Every state but the first is a lesson that was left halfway through.
  const [started, setStarted] = React.useState(state !== "start")
  const [listening, setListening] = React.useState(state === "listening")
  const voice = useVoice({ part: "tide", teacher: "marta", position: state === "start" ? 0 : state === "turn" ? recordings.tide.marta.cues[7].at + 1.4 : recordings.tide.marta.cues[3].words![1] + 0.1 }, started, listening)
  const [transcript, setTranscript] = React.useState(state === "transcript")
  const [following, setFollowing] = React.useState(false)
  const [away, setAway] = React.useState<ReadAlongAway>()
  // Answers a reader asked to see without the voice.
  const [shown, setShown] = React.useState<string[]>([])

  const { part, teacher, position, status } = voice
  const recording = recordings[part]?.[teacher]
  const cue = started ? recording?.cues.findLast(({ at }) => position >= at - 0.05) : undefined
  const current = cue && status !== "finished" ? cue : undefined
  const word = current?.words?.findLastIndex((at) => position >= at)
  const at = titles.findIndex(({ id }) => id === part)
  const next = titles[at + 1]
  const parts: ReadAlongPart[] = titles.map(({ id, title }) => ({ id, title, duration: recordings[id]?.[teacher].length, audio: id in recordings }))
  const who = teachers.find(({ id }) => id === teacher)!

  const play = (to: Parameters<typeof voice.go>[0] = {}) => {
    setStarted(true)
    setFollowing(true)
    voice.go(to, true)
  }
  const resume = () => play({ position: status === "finished" ? 0 : position })
  const playFrom = (id: string) => {
    const to = partOf(id) ?? part
    play({ part: to, position: cuesOf(to, teacher).find((c) => c.id === id)?.at ?? 0 })
  }
  // The same clip from its start, in the other voice.
  const changeTeacher = (to: string) => {
    const position = cuesOf(part, to).find(({ id }) => id === cue?.id)?.at ?? 0
    voice.go({ teacher: to, position }, status === "playing")
  }
  const changePart = (to: string) => play({ part: to, position: 0 })
  const seek = (seconds: number) => voice.go({ position: Math.min(Math.max(seconds, 0), (recording?.length ?? 0) - 0.1) }, status === "playing")

  // Your Turn takes its state from the voice, or from a reader who asked.
  function turn(id: string, answer: string, translation: string, size?: "line") {
    const pause = cuesOf(partOf(id) ?? part, teacher).find((c) => c.id === id)
    if (!pause) return null
    const here = started && partOf(id) === part
    const counting = here && position >= pause.at - 0.05 && position < pause.to
    const said = here && position >= pause.to
    const reply = id.replace("turn", "answer")
    return (
      <YourTurn
        id={size ? undefined : id}
        size={size}
        seconds={pause.turn!}
        left={counting ? pause.to - position : undefined}
        state={counting ? "counting" : said || shown.includes(id) ? "answer" : "waiting"}
        answer={answer}
        translation={translation}
        onShowAnswer={() => (counting ? voice.go({ position: pause.to }, status === "playing") : setShown([...shown, id]))}
        onListen={() => playFrom(reply)}
        onAgain={() => {
          setShown(shown.filter((other) => other !== id))
          playFrom(id)
        }}
      />
    )
  }
  const turns = {
    "tide-turn": ["A maré está a subir.", "The tide is rising."],
    "waves-turn": ["O pico.", "The peak."],
    "ask-turn": ["Está bom para surfar?", "Is it good for surfing?"],
  } as const
  const turnOf = (id: string, size?: "line") => {
    const [answer, translation] = turns[id as keyof typeof turns]
    return turn(id, answer, translation, size)
  }

  const bar = {
    status,
    position,
    duration: recording?.length,
    parts,
    part,
    teachers,
    teacher,
    speed: voice.speed,
    sentences: recording?.cues.filter(({ turn }) => !turn),
    turns: recording?.cues.filter(({ turn }) => turn),
    next: next && next.id in recordings ? next.title : undefined,
    onPlay: resume,
    onPause: voice.pause,
    onSeek: seek,
    onSkip: (seconds: number) => {
      setFollowing(true)
      seek(position + seconds)
    },
    onPartChange: changePart,
    onTeacherChange: changeTeacher,
    onSpeedChange: voice.setSpeed,
    onNext: () => changePart(next.id),
  }

  return (
    <CourseFrame back={{ label: "Reading the waves", href: "#" }} className={started ? "pb-60" : undefined}>
      <PageSections>
        <div className="flex flex-col gap-8">
          <CourseHeading eyebrow="Lesson 3.2" title="Talk about the sea" line="Read it, listen to it, or both at once." />
          <ReadAlongStart teacher={who} note="3 parts · 1 min" status={status === "none" ? "ready" : status} started={started} onPlay={resume} onPause={voice.pause} />
        </div>
        <ReadAlong
          current={current?.id}
          word={word}
          clips={clips}
          onPlayFrom={started ? playFrom : undefined}
          following={following && status === "playing"}
          onFollowingChange={setFollowing}
          onAwayChange={setAway}
        >
          {transcript && recording ? (
            <CourseSection title={titles[at].title}>
              <ReadAlongTranscript
                current={cue?.id}
                lines={recording.cues.map((c) => ({ id: c.id, turn: !!c.turn, content: c.turn ? turnOf(c.id, "line") : spoken(c.text!) }))}
              />
            </CourseSection>
          ) : (
            <PageSections>
              <CourseSection title="The tide">
                <Prose>
                  <ReaderSection
                  body={[
                    <React.Fragment key="tide">
                      <span id="tide-1">The tide decides when you surf.</span> <span id="tide-2">In Portuguese it is <span lang="pt-PT">a maré</span>, and it only does two things: it rises, and it falls.</span>
                    </React.Fragment>,
                  ]}
                  />
                </Prose>
                <SentenceList
                  sentences={[
                    { id: "tide-up", text: "A maré está a subir.", translation: "The tide is rising." },
                    { id: "tide-down", text: "A maré está a descer.", translation: "The tide is falling." },
                  ]}
                />
                <Note id="tide-note" kind="info" title="Good to know">It turns about every six hours, so a flat morning can be a good afternoon.</Note>
                <Text id="tide-ask">How do you say that the tide is rising?</Text>
                {turnOf("tide-turn")}
              </CourseSection>
              <CourseSection title="The waves">
                <Prose>
                  <ReaderSection
                  body={[
                    <React.Fragment key="waves">
                      <span id="waves-1">Waves never come one at a time.</span> <span id="waves-2">They come in a set, and then the sea goes quiet.</span>
                    </React.Fragment>,
                  ]}
                  />
                </Prose>
                <WordList
                  words={[
                    { id: "waves-set", term: "a série", meaning: "the set", kind: "fem." },
                    { id: "waves-lull", term: "a calmaria", meaning: "the lull", kind: "fem." },
                    { id: "waves-peak", term: "o pico", meaning: "the peak", kind: "masc." },
                  ]}
                />
                <Note id="waves-tip" kind="info" title="Good to know">Paddle out in the lull: <span lang="pt-PT">rema na calmaria</span>.</Note>
                <Text id="waves-ask">How do you say the peak?</Text>
                {turnOf("waves-turn")}
              </CourseSection>
              <CourseSection title="Ask before you go in">
                <Prose><ReaderSection body={[<span key="ask" id="ask-1">Always ask somebody who is already wet.</span>]} /></Prose>
                <SentenceList
                  sentences={[
                    { id: "ask-good", text: "Está bom para surfar?", translation: "Is it good for surfing?" },
                    { id: "ask-no", text: "Hoje não. Há muita corrente.", translation: "Not today. There is a lot of current." },
                  ]}
                />
                <Prose><ReaderSection body={[<span key="ask" id="ask-2">That answer can save your morning.</span>]} /></Prose>
                <Text id="ask-ask">Ask if it is good for surfing.</Text>
                {turnOf("ask-turn")}
              </CourseSection>
              <CourseSection title="Rips and currents">
                <Prose><ReaderSection body={["A rip is a narrow river of water going out. It looks like the calm way in, and it is the opposite. If one takes you, do not fight it: paddle across it, along the beach, until the white water carries you back."]} /></Prose>
              </CourseSection>
            </PageSections>
          )}
        </ReadAlong>
      </PageSections>
      {started && (
        <ReadAlongPlayer {...bar} away={away} onBack={() => setFollowing(true)} transcript={transcript} onTranscriptChange={setTranscript} onListen={() => setListening(true)} />
      )}
      <ReadAlongListen open={listening} onOpenChange={setListening} status={status} teacher={who} title={titles[at].title} level={voice.level} turn={current?.turn ? turnOf(current.id) : undefined}>
        <ReadAlongPlayer {...bar} />
      </ReadAlongListen>
    </CourseFrame>
  )
}

function ReadAlongLessonBlock({ state = "start" }: { state?: string }) {
  return <Lesson key={state} state={state} />
}

export { ReadAlongLessonBlock }
