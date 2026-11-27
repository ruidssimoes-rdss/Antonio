"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import { isPiecePage } from "@/components/site-header-bar"
import { LibrarySidebar, type SidebarLink } from "./sidebar"

// Piece pages get the sidebar, 240px with a hairline at its right, which
// stays put and scrolls on its own. The content is at most 1280px wide,
// centred in the space right of the sidebar, 40px below the top bar.
// The overview and the bare previews pass straight through.
function LibraryShell({ links, children }: { links: SidebarLink[]; children: ReactNode }) {
  const pathname = usePathname()
  if (!isPiecePage(pathname)) return children

  return (
    <div className="flex flex-1">
      <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] w-60 shrink-0 overflow-y-auto border-r border-border px-3 pb-10 [scrollbar-width:thin] md:block">
        <LibrarySidebar links={links} />
      </aside>
      <main className="min-w-0 flex-1 px-6 pt-10 pb-10 md:px-10">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col">{children}</div>
      </main>
    </div>
  )
}

export { LibraryShell }
