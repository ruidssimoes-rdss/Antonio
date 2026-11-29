import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { blocks } from "./blocks"

const links = [
  { href: "/blocks", name: "Overview", icon: <LayoutDashboardIcon />, updated: "2026-11-29" },
  ...blocks.map(({ slug, name, icon: Icon, added, updated }) => ({
    href: `/blocks/${slug}`,
    name,
    icon: <Icon />,
    added,
    updated,
  })),
]

// The same section shell as the Library: the sidebar lists the blocks.
export default function BlocksLayout({ children }: LayoutProps<"/blocks">) {
  return (
    <LibraryShell links={links} label="Blocks">
      {children}
    </LibraryShell>
  )
}
