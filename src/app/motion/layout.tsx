import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { behaviours } from "./motion"
import { codePanelScript } from "@/lib/code-panel"

const links = [
  { href: "/motion", name: "Overview", icon: <LayoutDashboardIcon /> },
  ...behaviours.map(({ slug, name, icon: Icon }) => ({ href: `/motion/${slug}`, name, icon: <Icon /> })),
]

export default function MotionLayout({ children }: LayoutProps<"/motion">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: codePanelScript }} />
      <LibraryShell links={links} label="Motion">
        {children}
      </LibraryShell>
    </>
  )
}
