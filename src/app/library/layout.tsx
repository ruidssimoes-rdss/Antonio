import { LibrarySidebar } from "./sidebar"
import { pieces } from "./pieces"

const links = [
  { href: "/library", name: "Overview" },
  ...pieces.map(({ slug, name }) => ({ href: `/library/${slug}`, name })),
]

export default function LibraryLayout({ children }: LayoutProps<"/library">) {
  return (
    <div className="mx-auto grid w-full max-w-[calc(1240px+3rem)] grid-cols-1 gap-10 px-6 md:grid-cols-[200px_minmax(0,1fr)]">
      <aside className="hidden md:block">
        <div className="sticky top-14 py-10">
          <LibrarySidebar links={links} />
        </div>
      </aside>
      <main className="min-w-0 pb-24">{children}</main>
    </div>
  )
}
