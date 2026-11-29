import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "./shell"
import { pieces } from "./pieces"
import { codePanelScript } from "@/lib/code-panel"

const links = [
  { href: "/library", name: "Overview", icon: <LayoutDashboardIcon />, updated: "2026-11-28" },
  ...pieces.map(({ slug, name, icon: Icon, added, updated }) => ({
    href: `/library/${slug}`,
    name,
    icon: <Icon />,
    added,
    updated,
  })),
]

// The same for the overview's Grid or List choice: a stored List shows List
// at once; with nothing stored it is Grid.
const libraryViewScript = `try{if(localStorage.getItem("antonio:library-view")==="list")document.documentElement.dataset.libraryView="list"}catch(e){}`

export default function LibraryLayout({ children }: LayoutProps<"/library">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: codePanelScript }} />
      <script dangerouslySetInnerHTML={{ __html: libraryViewScript }} />
      <LibraryShell links={links} label="Library">{children}</LibraryShell>
    </>
  )
}
