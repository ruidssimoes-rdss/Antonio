import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { blocks } from "./blocks"

const links = [
  { href: "/blocks", name: "Overview", icon: <LayoutDashboardIcon /> },
  ...blocks.map(({ slug, name, icon: Icon }) => ({ href: `/blocks/${slug}`, name, icon: <Icon /> })),
]

// The same section shell as the Library: the sidebar lists the blocks.
export default function BlocksLayout({ children }: LayoutProps<"/blocks">) {
  return (
    <LibraryShell links={links} label="Blocks">
      {children}
    </LibraryShell>
  )
}
