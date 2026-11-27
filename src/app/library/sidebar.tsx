"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "cn"

type SidebarLink = { href: string; name: string; icon: ReactNode }

// The side list for the Library and Foundations, built from the Nav item. Overview sits on its own
// row, level with the page title; the pieces follow after one row of space.
// Only the active link shows its icon, in weight 500 on the selected fill, which
// moves the text to 36px.
function LibrarySidebar({ links, label }: { links: SidebarLink[]; label: string }) {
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
          active && "bg-selected font-medium hover:bg-selected"
        )}
      >
        {active && icon}
        {name}
      </Link>
    )
  }

  return (
    <nav aria-label={label}>
      <div className="flex flex-col pt-[34px]">{item(overview)}</div>
      <div className="mt-4 flex flex-col gap-0.5">{rest.map(item)}</div>
    </nav>
  )
}

export { LibrarySidebar }
export type { SidebarLink }
