import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { foundations } from "./foundations"

const links = [
  { href: "/foundations", name: "Overview", icon: <LayoutDashboardIcon />, updated: "2026-11-28" },
  ...foundations.map(({ slug, name, icon: Icon, updated }) => ({
    href: `/foundations/${slug}`,
    name,
    icon: <Icon />,
    updated,
  })),
]

// The same pre-paint script as the Library's: the code panel starts closed.
const codePanelScript = `try{document.documentElement.dataset.codePanel=localStorage.getItem("antonio:code-panel")==="open"?"open":"closed"}catch(e){document.documentElement.dataset.codePanel="closed"}`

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
