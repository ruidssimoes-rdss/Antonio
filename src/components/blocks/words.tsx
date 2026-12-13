"use client"

import * as React from "react"

import { BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { CourseFrame, CourseHeading, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Text } from "@/components/ui/text"
import { WordList, type WordListItem } from "@/components/ui/word-list"

// Words: a set of words in the library. A head with the set's name at 44
// and how many are known, learning and new; a search and a Segmented Control to
// show all or one status; then the Word List. Search and the filter work
// together as you type. The sidebar state shows it in Course Frame's
// sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", active: true, group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Words / In the water",
}

const words: WordListItem[] = [
  { term: "a onda", meaning: "the wave", kind: "fem.", status: "known" },
  { term: "a prancha", meaning: "the board", kind: "fem.", status: "known" },
  { term: "o pico", meaning: "the peak", kind: "masc.", status: "learning" },
  { term: "a série", meaning: "the set", kind: "fem.", status: "learning" },
  { term: "a maré", meaning: "the tide", kind: "fem.", status: "new" },
  { term: "remar", meaning: "to paddle", kind: "verb", status: "new" },
  { term: "o fato", meaning: "the wetsuit", kind: "masc.", status: "new" },
  { term: "a corrente", meaning: "the current", kind: "fem.", status: "known" },
]

function WordsBlock({ state = "list" }: { state?: string }) {
  const [query, setQuery] = React.useState("")
  const [show, setShow] = React.useState("all")
  const shown = words.filter(
    (w) => (show === "all" || w.status === show) && (w.term.includes(query.toLowerCase()) || String(w.meaning).includes(query.toLowerCase()))
  )
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: "Words", href: "#" }} width="wide">
      <div className="flex flex-col gap-8">
        <CourseHeading eyebrow="Library · Words" title="In the water" line="8 words · 3 known · 2 learning · 3 new" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput placeholder="Search words" aria-label="Search words" value={query} onValueChange={setQuery} className="h-10 sm:max-w-72" />
          <SegmentedControl value={show} onValueChange={setShow} aria-label="Show" className="h-10 sm:ms-auto">
            <SegmentedControlItem value="all">All</SegmentedControlItem>
            <SegmentedControlItem value="new">New</SegmentedControlItem>
            <SegmentedControlItem value="learning">Learning</SegmentedControlItem>
            <SegmentedControlItem value="known">Known</SegmentedControlItem>
          </SegmentedControl>
        </div>
        {shown.length ? <WordList words={shown} onListen={() => {}} /> : <Text>No words match.</Text>}
      </div>
    </CourseFrame>
  )
}

export { WordsBlock }
