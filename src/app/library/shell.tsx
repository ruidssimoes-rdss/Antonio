"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "cn"

import { isPiecePage, pieceGrid } from "@/components/site-header"
import { LibrarySidebar, type SidebarLink } from "./sidebar"

// Piece pages get the sidebar and are exactly one screen high below the top
// bar: the sidebar scrolls on its own, the page does not. The overview and
// the bare previews pass straight through.
function LibraryShell({ links, children }: { links: SidebarLink[]; children: ReactNode }) {
  const pathname = usePathname()
  if (!isPiecePage(pathname)) return children

  return (
    <div className={cn(pieceGrid, "h-[calc(100dvh-56px)] grid-rows-[minmax(0,1fr)]")}>
      <aside className="hidden overflow-y-auto pb-10 [scrollbar-width:thin] md:block">
        <LibrarySidebar links={links} />
      </aside>
      <main className="flex min-h-0 min-w-0 flex-col pb-10">{children}</main>
    </div>
  )
}

export { LibraryShell }
