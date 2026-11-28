import type { Metadata } from "next"
import type { ReactNode } from "react"

import { groupIcons, groups, pieces } from "@/app/library/pieces"

import { HeaderLab } from "./lab"

export const metadata: Metadata = {
  title: "Header lab",
  robots: { index: false, follow: false },
}

// Not linked anywhere: three versions of the site header, each over a
// sample of the Library page, for Rui to compare. The live header is
// unchanged.
export default function HeaderLabPage() {
  const items = [...pieces]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, group, icon: Icon, added, updated }) => ({ slug, name, group, icon: <Icon />, added, updated }))

  const icons = Object.fromEntries(
    Object.entries(groupIcons).map(([group, Icon]) => [group, <Icon key={group} />])
  ) as Record<keyof typeof groupIcons, ReactNode>

  return (
    <HeaderLab
      items={items}
      groups={[...groups]}
      groupIcons={icons}
      search={pieces.map(({ slug, name, added, updated }) => ({ slug, name, added, updated }))}
    />
  )
}
