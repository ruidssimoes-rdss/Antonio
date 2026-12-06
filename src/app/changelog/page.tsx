import type { Metadata } from "next"

import { PageTransition } from "@/app/page-transition"
import { readChangelog } from "@/lib/changelog"

import { ChangelogDay } from "./day"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in António, newest first.",
}

// The Changelog: one 600 column centred in the panel, the title, then a row
// per day, newest first and open.
export default function Changelog() {
  const days = readChangelog()
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-150 px-6 pb-24 md:px-0">
        <h1 className="text-sm font-medium">Changelog</h1>
        <div className="mt-6 flex flex-col gap-px">
          {days.map((day, i) => (
            <ChangelogDay key={day.date} day={day} defaultOpen={i === 0} />
          ))}
        </div>
      </main>
    </PageTransition>
  )
}
