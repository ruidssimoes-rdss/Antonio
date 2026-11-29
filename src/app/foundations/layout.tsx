import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { foundations } from "./foundations"
import { codePanelScript } from "@/lib/code-panel"

const links = [
  { href: "/foundations", name: "Overview", icon: <LayoutDashboardIcon />, updated: "2026-11-28" },
  ...foundations.map(({ slug, name, icon: Icon, updated }) => ({
    href: `/foundations/${slug}`,
    name,
    icon: <Icon />,
    updated,
  })),
]

export default function FoundationsLayout({ children }: LayoutProps<"/foundations">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: codePanelScript }} />
      <LibraryShell links={links} label="Foundations">
        {children}
      </LibraryShell>
    </>
  )
}
