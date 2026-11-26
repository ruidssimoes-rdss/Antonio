"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "/foundations", label: "Foundations" },
  { href: "/library", label: "Library" },
]

// The site's top bar, after shadcn's own docs site: name, page links, theme.
function SiteHeader() {
  const pathname = usePathname()

  // The landing has no top bar.
  if (pathname === "/") return null

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 w-full max-w-[calc(1240px+3rem)] items-center gap-6 px-6">
        <Link href="/" className="rounded-md text-sm font-medium">
          António
        </Link>
        <nav className="flex items-center gap-4">
          {links.map(({ href, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-foreground"
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
