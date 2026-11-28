import type { Metadata } from "next"
import type { ReactNode } from "react"

import { PageScrollProgress } from "@/components/ui/scroll-progress"
import { PageTransition } from "@/app/page-transition"

import { LibraryOverview } from "./overview"
import { groupIcons, groups, pieces } from "./pieces"

export const metadata: Metadata = {
  title: "Library",
  description: "Every António piece with its kinds, states and code.",
}

// No sidebar here: the content is at most 1280px wide, centred in the window,
// 40px below the top bar.
export default function Library() {
  const items = [...pieces]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, group, icon: Icon, added, updated }) => ({ slug, name, group, icon: <Icon />, added, updated }))

  const icons = Object.fromEntries(
    Object.entries(groupIcons).map(([group, Icon]) => [group, <Icon key={group} />])
  ) as Record<keyof typeof groupIcons, ReactNode>

  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
        <LibraryOverview items={items} groups={[...groups]} groupIcons={icons} />
        <PageScrollProgress />
      </main>
    </PageTransition>
  )
}
