import type { Metadata } from "next"

import { PageScrollProgress } from "@/components/ui/scroll-progress"

import { LibraryOverview } from "./overview"
import { groups, pieces } from "./pieces"

export const metadata: Metadata = {
  title: "Library",
  description: "Every António piece with its kinds, states and code.",
}

// No sidebar here: the content is at most 1280px wide, centred in the window,
// 40px below the top bar.
export default function Library() {
  const items = [...pieces]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, group, icon: Icon }) => ({ slug, name, group, icon: <Icon /> }))

  return (
    <main className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
      <LibraryOverview items={items} groups={[...groups]} />
      <PageScrollProgress />
    </main>
  )
}
