import type { Metadata } from "next"
import type { ReactNode } from "react"

import { PageTransition } from "@/app/page-transition"

import { LibraryOverview } from "./overview"
import { groupIcons, groups, pieces } from "./pieces"

export const metadata: Metadata = {
  title: "Library",
  description: "Every António piece with its kinds, states and code.",
}

// The index: at most the page's width, centred in the panel; List is also
// centred top to bottom while it is shorter than the panel, Grid starts
// under the top row. The filter and the view switch sit in the top row.
export default function Library() {
  const items = [...pieces]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, group, icon: Icon }) => ({ slug, name, group, icon: <Icon /> }))

  const icons = Object.fromEntries(
    Object.entries(groupIcons).map(([group, Icon]) => [group, <Icon key={group} />])
  ) as Record<keyof typeof groupIcons, ReactNode>

  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page) md:in-data-[library-view=list]:my-auto">
        <LibraryOverview items={items} groups={[...groups]} groupIcons={icons} />
      </div>
    </PageTransition>
  )
}
