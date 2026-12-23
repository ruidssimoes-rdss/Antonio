"use client"

import * as React from "react"

import { BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, RotateCwIcon, TypeIcon, VolumeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { IntroCard } from "@/components/ui/intro-card"
import { Note } from "@/components/ui/note"
import { PageSections } from "@/components/ui/page-column"
import { SectionReaderContents } from "@/components/ui/section-reader"
import { WordList, SentenceList } from "@/components/ui/word-list"

// Word: one word's page, led by the word itself. The Intro Card's page look
// without a picture: the word as its title with listen beside it, the
// meaning as the lead, how to say it and its plural on a ruled row, two
// actions. A Note keeps what is good to know; then the word in sentences
// and the words that go with it. From 1024 the set's words sit in a rail
// beside it. The Flashcard draws the same word on its picture. The sidebar
// state shows it in Course Frame's sidebar.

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
  trail: "Words / a maré",
}

function WordBlock({ state = "word" }: { state?: string }) {
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Words", href: "#" }}
      rail={
        <SectionReaderContents
          title="In the water"
          items={["a onda", "a prancha", "o pico", "a série", "a maré", "remar"].map((term) => ({ id: term, title: term, lang: "pt-PT", href: "#" }))}
          current="a maré"
          foot="8 words · 3 known"
        />
      }
    >
      <PageSections>
        <div className="flex flex-col gap-8">
          <IntroCard
            media={false}
            eyebrow="Noun, feminine · Lesson 3.3"
            title="a maré"
            titleLang="pt-PT"
            after={
              <Button variant="outline" size="icon-xl" className="mt-1 shrink-0" aria-label="Listen to a maré">
                <VolumeIcon />
              </Button>
            }
            description="The tide. The sea rising and falling twice a day; surfers check it before every session."
            points={[
              { title: "Say it", text: "ma-RÉ, the stress on the last syllable." },
              { title: "Plural", text: <span lang="pt-PT">as marés</span> },
            ]}
            actions={
              <>
                <Button><RotateCwIcon />Review with cards</Button>
                <Button variant="outline">Mark as known</Button>
              </>
            }
          />
          <Note kind="info" title="Good to know">
            Maré is feminine, so it takes a: a maré alta, never o maré.
          </Note>
        </div>
        <CourseSection title="In a sentence">
          <SentenceList
            onListen={() => {}}
            sentences={[
              { text: "A maré está a subir.", translation: "The tide is coming in." },
              { text: "Com a maré baixa, o pico fica mais longe.", translation: "At low tide, the peak is further out." },
            ]}
          />
        </CourseSection>
        <CourseSection title="Goes with">
          <WordList
            onListen={() => {}}
            words={[
              { term: "a maré alta", meaning: "high tide", kind: "fem.", status: "new" },
              { term: "a maré baixa", meaning: "low tide", kind: "fem.", status: "new" },
              { term: "a corrente", meaning: "the current", kind: "fem.", status: "known" },
            ]}
          />
        </CourseSection>
      </PageSections>
    </CourseFrame>
  )
}

export { WordBlock }
