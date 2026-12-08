import type { Metadata } from "next"
import type { ReactNode } from "react"

import { PageTransition } from "@/app/page-transition"

import { LibraryOverview } from "./overview"
import { groupIcons, groups, pieces } from "./pieces"

export const metadata: Metadata = {
  title: "Library",
  description: "Every António piece with its kinds, states and code.",
}

// The index on the page skeleton (rule 13): the quiet line, then List or
// Grid 40 under it. The filter and the view switch sit in the top row.
export default function Library() {
  const items = [...pieces]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, group, description, icon: Icon }) => ({ slug, name, group, description, icon: <Icon /> }))

  const icons = Object.fromEntries(
    Object.entries(groupIcons).map(([group, Icon]) => [group, <Icon key={group} />])
  ) as Record<keyof typeof groupIcons, ReactNode>

  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <LibraryOverview items={items} groups={[...groups]} groupIcons={icons} />
      </div>
    </PageTransition>
  )
}
