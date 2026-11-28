import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "@/app/library/shell"

import { behaviours } from "./motion"

const links = [
  { href: "/motion", name: "Overview", icon: <LayoutDashboardIcon /> },
  ...behaviours.map(({ slug, name, icon: Icon }) => ({ href: `/motion/${slug}`, name, icon: <Icon /> })),
]

// The same pre-paint script as the Library's: a closed code panel stays closed.
const codePanelScript = `try{if(localStorage.getItem("antonio:code-panel")==="closed")document.documentElement.dataset.codePanel="closed"}catch(e){}`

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
