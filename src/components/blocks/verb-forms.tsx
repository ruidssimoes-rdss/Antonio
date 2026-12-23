"use client"

import * as React from "react"

import { BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, SearchIcon, TypeIcon, VolumeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, CourseHeading, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { Note } from "@/components/ui/note"
import { PageSections } from "@/components/ui/page-column"
import { FormsTable } from "@/components/ui/forms-table"
import { SentenceList } from "@/components/ui/word-list"

// Verb forms: one verb in the library. Its head (where it sits, the verb
// with listen, what it means and what it is like), then a Forms Table:
// every tense side by side where there is room, one tense at a time with a
// listen button per form on a phone. A Good to know note and the verb in a
// sentence close it. The sidebar state shows it in Course Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", active: true, group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Verb forms / remar",
}

const persons = ["eu", "tu", "ele, ela, você", "nós", "vós", "eles, elas, vocês"]
const sets = [
  { name: "Present", forms: ["remo", "remas", "rema", "remamos", "remais", "remam"] },
  { name: "Past", forms: ["remei", "remaste", "remou", "remámos", "remastes", "remaram"] },
  { name: "Imperfect", forms: ["remava", "remavas", "remava", "remávamos", "remáveis", "remavam"] },
  { name: "Future", forms: ["remarei", "remarás", "remará", "remaremos", "remareis", "remarão"] },
]

function VerbFormsBlock({ state = "forms" }: { state?: string }) {
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Verb forms", href: "#" }}
      width="wide"
      tools={<Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>}
    >
      <PageSections>
        <div className="flex flex-col gap-8">
          <CourseHeading
            eyebrow="Library · Verbs · Regular -ar"
            title="remar"
            lang="pt-PT"
            after={<Button variant="outline" size="icon-xl" aria-label="Listen to remar"><VolumeIcon /></Button>}
            line="to paddle · regular, like falar and nadar"
          />
          <FormsTable label="remar in four tenses" persons={persons} sets={sets} stem="rem" onListen={() => {}} />
          <Note kind="info" title="Good to know">
            In Portugal, nós remámos (past) takes an accent so it does not read as nós remamos (present).
          </Note>
        </div>
        <CourseSection title="In a sentence">
          <SentenceList
            onListen={() => {}}
            sentences={[
              { text: "Remo com os braços, não com os ombros.", translation: "I paddle with my arms, not my shoulders." },
              { text: "Remámos até à onda antes da série.", translation: "We paddled out to the wave before the set." },
            ]}
          />
        </CourseSection>
      </PageSections>
    </CourseFrame>
  )
}

export { VerbFormsBlock }
