"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import { PageTransition, SidebarTransition } from "@/app/page-transition"
import { isPiecePage } from "@/components/site-header-bar"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { LibrarySidebar, type SidebarLink } from "./sidebar"

// Piece, foundation and motion pages get the sidebar, 262px with a hairline at its right (the
// widest row, Springs (Slider and Switch), active with its icon and a New mark, on one line), which
// stays put and scrolls on its own, with Scroll Progress ticks. The content
// is at most 1280px wide, centred in the space right of the sidebar, 40px
// below the top bar, 24px above the bottom from lg.
// The overview sits in the same row without the sidebar; the bare previews
// pass straight through.
// Page transitions: React animates a ViewTransition only when it is itself
// the thing added or removed, so the row stays mounted across the section,
// and the sidebar and the main column each carry their own: between an
// overview and a page the sidebar fades and the column slides. From page to
// page the column stays and the page inside it slides (PieceView). The whole
// row comes and goes with its section.
function LibraryShell({
  links,
  label,
  children,
}: {
  links: SidebarLink[]
  label: string
  children: ReactNode
}) {
  const pathname = usePathname()
  if (pathname.endsWith("/preview") || pathname.endsWith("/phone")) return children
  const piecePage = isPiecePage(pathname)

  return (
    <PageTransition>
      <div className="flex flex-1">
        {piecePage && (
          <SidebarTransition>
            <aside className="sticky top-14 hidden h-[calc(100dvh-(--spacing(14)))] w-(--size-library-nav) shrink-0 border-r border-border md:block">
              <ScrollProgress className="h-full">
                <div className="px-3 pb-10">
                  <LibrarySidebar links={links} label={label} />
                </div>
              </ScrollProgress>
            </aside>
          </SidebarTransition>
        )}
        {piecePage ? (
          <PageTransition>
            <main className="min-w-0 flex-1 px-6 pt-10 pb-10 md:px-10 xl:pb-6">
              <div className="mx-auto flex w-full max-w-(--size-page) flex-col">{children}</div>
            </main>
          </PageTransition>
        ) : (
          children
        )}
      </div>
    </PageTransition>
  )
}

export { LibraryShell }
