"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "cn"

type SidebarLink = { href: string; name: string; icon: ReactNode }

// The Library's side list, built from the Nav item. Overview sits alone in a
// 100px block, its text about 40px from the top like the page title beside
// it; the pieces start 40px lower. Only the active link shows its icon, in
// weight 500 on the muted fill, which moves the text to 36px.
function LibrarySidebar({ links }: { links: SidebarLink[] }) {
  const pathname = usePathname()
  const [overview, ...rest] = links

  function item({ href, name, icon }: SidebarLink) {
    const active = pathname === href
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-7 items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground hover:bg-muted",
          active && "bg-muted font-medium"
        )}
      >
        {active && icon}
        {name}
      </Link>
    )
  }

  return (
    <nav aria-label="Library">
      <div className="flex h-[100px] flex-col pt-[34px]">{item(overview)}</div>
      <div className="mt-10 flex flex-col gap-0.5">{rest.map(item)}</div>
    </nav>
  )
}

export { LibrarySidebar }
export type { SidebarLink }
