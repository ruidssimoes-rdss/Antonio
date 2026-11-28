import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { behaviours } from "./motion"

const links = [
  { href: "/motion", name: "Overview", icon: <LayoutDashboardIcon />, added: "2026-11-28" },
  ...behaviours.map(({ slug, name, icon: Icon, added }) => ({ href: `/motion/${slug}`, name, icon: <Icon />, added })),
]

// The same pre-paint script as the Library's: the code panel starts closed.
const codePanelScript = `try{document.documentElement.dataset.codePanel=localStorage.getItem("antonio:code-panel")==="open"?"open":"closed"}catch(e){document.documentElement.dataset.codePanel="closed"}`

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
