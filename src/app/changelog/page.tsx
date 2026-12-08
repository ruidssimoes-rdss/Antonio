import type { Metadata } from "next"

import { AiSparkleFilledIcon } from "@/components/icons"
import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { readChangelog } from "@/lib/changelog"

import { ChangelogDay } from "./day"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in António, newest first.",
}

// The Changelog: one 600 column centred in the panel, the title, the line
// on what the New and Updated marks mean, then a row
// per day, newest first and open.
export default function Changelog() {
  const days = readChangelog()
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-150 pb-24">
        <PageIntro title="Changelog">
          A <AiSparkleFilledIcon aria-label="sparkle" className="inline size-3 -translate-y-px text-cobalt" /> marks a new
          page and a <span aria-label="dot" role="img" className="inline-block size-1.5 -translate-y-0.5 rounded-full bg-cobalt" />{" "}
          an updated one, for 30 days or until the next release.
        </PageIntro>
        <div className="flex flex-col gap-px">
          {days.map((day, i) => (
            <ChangelogDay key={day.date} day={day} defaultOpen={i === 0} />
          ))}
        </div>
      </main>
    </PageTransition>
  )
}
