import { LayoutDashboardIcon } from "@/components/icons"
import { LibraryShell } from "./shell"
import { pieces } from "./pieces"

const links = [
  { href: "/library", name: "Overview", icon: <LayoutDashboardIcon /> },
  ...pieces.map(({ slug, name, icon: Icon }) => ({ href: `/library/${slug}`, name, icon: <Icon /> })),
]

export default function LibraryLayout({ children }: LayoutProps<"/library">) {
  return <LibraryShell links={links}>{children}</LibraryShell>
}
