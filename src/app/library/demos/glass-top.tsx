"use client"

import * as React from "react"

import { BookmarkIcon, ChevronLeftIcon, HomeIcon, ListViewIcon, SearchIcon } from "@/components/icons"
import { ClearButton, ClearGroup, GlassTop } from "@/components/ui/glass-top"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

const days = [
  { name: "Monday", text: "Low cloud over the harbour until noon. The boats went out late and came back early." },
  { name: "Tuesday", text: "The first clear morning in a week. From the wall you can count eleven sails before breakfast." },
  { name: "Wednesday", text: "Wind from the west, and tall white towers building inland by three in the afternoon." },
  { name: "Thursday", text: "Rain at four, over in twenty minutes. Then the light everyone comes here for." },
  { name: "Friday", text: "Nothing moved. The sea and the sky were one colour, and the ferry seemed to hang between them." },
  { name: "Saturday", text: "High thin cloud, and a ring round the sun by noon. The old men on the wall said rain, and packed up." },
  { name: "Sunday", text: "They were right. It rained until six, and the gulls stood in the car park facing the same way." },
]

// Stands in for a phone: the page scrolls inside it.
function Phone({ label, top, children }: { label: string; top: (scroller: React.RefObject<HTMLDivElement | null>) => React.ReactNode; children: React.ReactNode }) {
  const scroller = React.useRef<HTMLDivElement>(null)
  return (
    <div className="relative isolate h-144 w-full max-w-88 overflow-hidden rounded-sheet border bg-background">
      {top(scroller)}
      <div ref={scroller} role="region" aria-label={label} tabIndex={0} className="size-full overflow-y-auto overscroll-contain outline-none">
        {children}
      </div>
    </div>
  )
}

function Days() {
  return (
    <div className="flex flex-col gap-6 p-5">
      {days.map((day) => (
        <div key={day.name} className="flex flex-col gap-1">
          <Text className="font-medium">{day.name}</Text>
          <Text variant="muted">{day.text}</Text>
        </div>
      ))}
    </div>
  )
}

function GlassTopDemo() {
  return (
    <div className="grid w-full justify-items-center gap-10 xl:grid-cols-2">
      <Row label="Inside something">
        <Phone
          label="A week of skies"
          top={(scroller) => (
            <GlassTop
              scroller={scroller}
              title
              tag="7 days"
              media={<span className="bg-cover bg-center" style={{ backgroundImage: "url(/landing/clouds.webp)" }} />}
              start={
                <ClearButton label="Back to the diary">
                  <ChevronLeftIcon />
                </ClearButton>
              }
              end={
                <ClearButton label="Contents">
                  <ListViewIcon />
                </ClearButton>
              }
            />
          )}
        >
          <div className="h-72 bg-cover bg-center" style={{ backgroundImage: "url(/landing/clouds.webp)" }} />
          <div className="px-5 pt-5">
            <Text variant="title" data-glass-title>A week of skies</Text>
          </div>
          <Days />
        </Phone>
      </Row>
      <Row label="A main page">
        <Phone
          label="Diary"
          top={(scroller) => (
            <GlassTop
              scroller={scroller}
              start={
                <ClearButton label="Home">
                  <HomeIcon />
                </ClearButton>
              }
              end={
                <ClearGroup aria-label="Diary actions">
                  <ClearButton label="Search">
                    <SearchIcon />
                  </ClearButton>
                  <ClearButton label="Saved">
                    <BookmarkIcon />
                  </ClearButton>
                </ClearGroup>
              }
            />
          )}
        >
          <div className="px-5 pt-22">
            <Text variant="title">Diary</Text>
          </div>
          <Days />
        </Phone>
      </Row>
    </div>
  )
}

export { GlassTopDemo }
