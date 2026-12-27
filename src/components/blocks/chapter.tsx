"use client"

import * as React from "react"

import { BookmarkIcon, BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, SearchIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseColumns, CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { CourseOutline, type CourseOutlineItem } from "@/components/ui/course-outline"
import { IntroCard, IntroCardFacts } from "@/components/ui/intro-card"
import { ListenPlayer } from "@/components/ui/listen-player"
import { PageSections } from "@/components/ui/page-column"
import { ReadAlong } from "@/components/ui/read-along"
import { ReaderNext, ReaderStory, type ReaderNextItem, type ReaderStoryLine } from "@/components/ui/reader"
import { SectionReaderContents } from "@/components/ui/section-reader"
import { WordCard } from "@/components/ui/word-card"

// Chapter: a chapter's page, in two layouts from the same parts. Both open
// on Intro Card's picture: the way back, the title in two languages and one
// way on. Under it the chapter's recording as a Listen Player waveform, its
// parts as stops on a line, and its story in both languages, the sentence
// being said marked by Read Along. The next chapters close it as two
// pictures, and the main action comes back at the foot once the opener's has
// scrolled away.
// chapter is the reader: one column in the middle, words 560 and the
// picture 680, with the parts in a rail from 1024 and folded under the
// audio below that. For lessons. open is for pages led by their picture, a
// culture page or an essay: the picture runs 1200, with the audio and the
// parts beside the story from 768. On a phone the two are the same page.
// The home state is the same opening a level up, where a learner lands: the
// level's chapters and a few words due for review as Word Cards. The sidebar
// state shows the reader in Course Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", active: true, group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Lessons",
}

const picture = <img src="/media/surf.jpg" alt="" />

type Chapter = {
  tag: string
  back: string
  title: [string, string]
  action: string
  seconds: number
  facts: string[]
  parts: CourseOutlineItem[]
  part: { title: string; note: string }
  read: string
  story: ReaderStoryLine[]
  next: ReaderNextItem[]
}

const lesson: Chapter = {
  tag: "Chapter 3",
  back: "Back to Level 1",
  title: ["Reading the waves,", "ler o mar."],
  action: "Continue part 3",
  seconds: 88,
  facts: ["Waves", "56 min", "18 words"],
  part: { title: "Where the peak breaks", note: "Part 3 of 5" },
  read: "2 of 5 read",
  parts: [
    { id: "3.1", number: "1", title: "What a wave is", meta: "O que é uma onda", metaLang: "pt-PT", end: "10 min", status: "done", href: "#" },
    { id: "3.2", number: "2", title: "Sets and lulls", meta: "Séries e calmarias", metaLang: "pt-PT", end: "12 min", status: "done", href: "#" },
    { id: "3.3", number: "3", title: "Where the peak breaks", meta: "Onde rebenta o pico", metaLang: "pt-PT", end: "12 min", status: "current", href: "#" },
    { id: "3.4", number: "4", title: "Rips and currents", meta: "Agueiros e correntes", metaLang: "pt-PT", end: "10 min", status: "next", href: "#" },
    { id: "3.5", number: "5", title: "Dialogues", meta: "Diálogos", metaLang: "pt-PT", end: "12 min", status: "next", href: "#" },
  ],
  story: [
    { id: "line-1", text: "A Inês chega à praia às oito. O mar está calmo, mas ela não entra logo: primeiro senta-se na areia e olha.", translation: "Inês gets to the beach at eight. The sea is calm, but she does not go in straight away: first she sits on the sand and looks." },
    { id: "line-2", text: "As ondas vêm em séries. Depois de cinco ondas grandes, há uma calmaria. «É agora?», pergunta ela ao professor.", translation: "The waves come in sets. After five big waves there is a lull. “Now?” she asks her teacher." },
    { id: "line-3", text: "«Ainda não», diz o Tomás. «Vê onde a onda começa a rebentar. Esse é o pico.»", translation: "“Not yet,” says Tomás. “See where the wave starts to break. That is the peak.”" },
  ],
  next: [
    { title: "Paddling out,", subtitle: "remar para fora.", subtitleLang: "pt-PT", href: "#" },
    { title: "The pop up,", subtitle: "pôr-se de pé.", subtitleLang: "pt-PT", href: "#" },
  ],
}

const culture: Chapter = {
  tag: "Culture",
  back: "Back to Culture",
  title: ["The sea at Nazaré,", "o mar da Nazaré."],
  action: "Start reading",
  seconds: 112,
  facts: ["Places", "8 min", "12 words"],
  part: { title: "The valley under the sea", note: "Part 1 of 4" },
  read: "4 parts",
  parts: [
    { id: "n1", number: "1", title: "The valley under the sea", meta: "O vale debaixo do mar", metaLang: "pt-PT", end: "2 min", status: "current", href: "#" },
    { id: "n2", number: "2", title: "By the lighthouse", meta: "Junto ao farol", metaLang: "pt-PT", end: "2 min", status: "next", href: "#" },
    { id: "n3", number: "3", title: "A fishing town", meta: "Uma terra de pescadores", metaLang: "pt-PT", end: "3 min", status: "next", href: "#" },
    { id: "n4", number: "4", title: "Words from the beach", meta: "Palavras da praia", metaLang: "pt-PT", end: "1 min", status: "next", href: "#" },
  ],
  story: [
    { id: "line-1", text: "No inverno, as ondas da Nazaré são das maiores do mundo. Há gente que passa a manhã inteira junto ao farol, só a olhar.", translation: "In winter the waves at Nazaré are among the biggest in the world. Some people spend the whole morning by the lighthouse, just looking." },
    { id: "line-2", text: "Debaixo do mar há um vale muito fundo, que chega quase à praia. É ele que faz crescer as ondas.", translation: "Under the sea there is a very deep valley that comes almost to the beach. It is what makes the waves grow." },
    { id: "line-3", text: "Mas a Nazaré é, antes de tudo, uma terra de pescadores. Na praia, ainda se vê o peixe a secar ao sol.", translation: "But Nazaré is, first of all, a fishing town. On the beach you can still see fish drying in the sun." },
  ],
  next: [
    { title: "Fado in Lisbon,", subtitle: "o fado em Lisboa.", subtitleLang: "pt-PT", href: "#" },
    { title: "Coffee, standing,", subtitle: "um café ao balcão.", subtitleLang: "pt-PT", href: "#" },
  ],
}

const chapters: CourseOutlineItem[] = [
  { id: "1", number: "1", title: "Safety first", meta: "4 lessons", status: "done", href: "#" },
  { id: "2", number: "2", title: "Your board", meta: "5 lessons", status: "done", href: "#" },
  { id: "3", number: "3", title: "Reading the waves", meta: "5 lessons", end: "2 of 5", status: "current", href: "#" },
  { id: "4", number: "4", title: "Paddling out", meta: "4 lessons", status: "next", href: "#" },
  { id: "5", number: "5", title: "The pop up", meta: "5 lessons", status: "next", href: "#" },
  { id: "6", number: "6", title: "Level 1 water check", meta: "3 parts", status: "locked", end: "After chapter 5" },
]

const due = [
  { term: "a maré", meaning: "the tide" },
  { term: "remar", meaning: "to paddle" },
  { term: "o pico", meaning: "the peak" },
  { term: "a série", meaning: "the set" },
]

const search = <Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>

const dock = (action: string) => (
  <>
    <Button variant="surface" size="icon-xl" aria-label="Practise"><PencilIcon /></Button>
    <Button>{action}</Button>
    <Button variant="surface" size="icon-xl" aria-label="Save"><BookmarkIcon /></Button>
  </>
)

// The app plays the recording; here a clock stands in for it.
function useRecording(seconds: number) {
  const [playing, setPlaying] = React.useState(false)
  const [value, setValue] = React.useState(36)
  React.useEffect(() => {
    if (!playing) return
    const clock = setInterval(() => setValue((was) => (was >= 100 ? 0 : was + 25 / seconds)), 250)
    return () => clearInterval(clock)
  }, [playing, seconds])
  return { duration: seconds, playing, value, onPlay: () => setPlaying(true), onPause: () => setPlaying(false), onSeek: setValue }
}

function Home() {
  return (
    <CourseFrame
      brand={sidebar.brand}
      opener
      rail={
        <SectionReaderContents
          title="Course"
          items={sidebar.nav.map((n) => ({ id: n.label, title: n.label, href: "#" }))}
          current="Home"
        />
      }
      dock={dock("Continue lesson 3.3")}
      tools={search}
    >
      <PageSections>
        <IntroCard
          eyebrow="Level 1"
          title="Good morning, Inês,"
          subtitle="twelve minutes left today."
          media={picture}
          facts={["11 of 29 lessons", "4 days in a row", "48 words"]}
          actions={<Button>Continue lesson 3.3</Button>}
        />
        <CourseSection title="Chapters" note="6 · 2 done">
          <CourseOutline look="route" items={chapters} className="pt-2" />
        </CourseSection>
        <CourseSection title="Words to review" action={<Button variant="ghost" className="h-9">Review all</Button>}>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {due.map((w) => <WordCard key={w.term} term={w.term} meaning={w.meaning} onListen={() => {}} />)}
          </div>
        </CourseSection>
      </PageSections>
    </CourseFrame>
  )
}

function ChapterPage({ chapter, open = false, inSidebar = false }: { chapter: Chapter; open?: boolean; inSidebar?: boolean }) {
  const recording = useRecording(chapter.seconds)
  // Read Along finds a sentence by its id, so each page has its own.
  const own = React.useId()
  const lines = chapter.story.map((line) => ({ ...line, id: `${own}${line.id}` }))
  const said = lines[Math.min(lines.length - 1, Math.floor((recording.value / 100) * lines.length))]
  const player = <ListenPlayer look="wave" {...recording} className="-mx-2 md:mx-0" />
  const story = (
    <>
      <IntroCardFacts facts={chapter.facts} />
      <ReadAlong current={recording.playing ? said.id : undefined}>
        <ReaderStory lines={lines} />
      </ReadAlong>
    </>
  )
  return (
    <CourseFrame
      sidebar={inSidebar ? sidebar : undefined}
      brand={sidebar.brand}
      opener
      width={open ? "open" : "text"}
      rail={
        open ? undefined : (
          <SectionReaderContents
            title="In this chapter"
            items={chapter.parts.map(({ id, title }) => ({ id, title, href: "#" }))}
            current={chapter.parts.find((part) => part.status === "current")?.id}
            foot={chapter.read}
          />
        )
      }
      dock={dock(chapter.action)}
      tools={search}
    >
      <div className="flex flex-col gap-3 md:gap-4">
        <IntroCard
          eyebrow={chapter.tag}
          back={{ label: chapter.back, href: "#" }}
          title={chapter.title[0]}
          subtitle={chapter.title[1]}
          subtitleLang="pt-PT"
          media={picture}
          actions={<Button>{chapter.action}</Button>}
        />
        {open ? (
          <CourseColumns start={<>{player}<CourseOutline look="route" items={chapter.parts} fold={{ ...chapter.part, until: "md" }} /></>}>{story}</CourseColumns>
        ) : (
          <>
            {player}
            <CourseOutline look="route" items={chapter.parts} fold={chapter.part} className="lg:hidden" />
            <div className="flex flex-col gap-6 pt-3">{story}</div>
          </>
        )}
        <ReaderNext look="pictures" title="Next" items={chapter.next} className="pt-10" />
      </div>
    </CourseFrame>
  )
}

function ChapterBlock({ state = "chapter" }: { state?: string }) {
  if (state === "home") return <Home />
  if (state === "open") return <ChapterPage key="open" chapter={culture} open />
  return <ChapterPage key={state} chapter={lesson} inSidebar={state === "sidebar"} />
}

export { ChapterBlock }
