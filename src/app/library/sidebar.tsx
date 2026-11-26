"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

type SidebarLink = { href: string; name: string }

// The Library's side list, built from the Nav item.
function LibrarySidebar({ links }: { links: SidebarLink[] }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Library" className="flex flex-col gap-0.5">
      {links.map(({ href, name }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-7 items-center rounded-md px-2.5 text-sm",
              active ? "bg-muted font-medium" : "hover:bg-accent"
            )}
          >
            {name}
          </Link>
        )
      })}
    </nav>
  )
}

export { LibrarySidebar }
