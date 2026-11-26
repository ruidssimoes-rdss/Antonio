"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "/foundations", label: "Foundations" },
  { href: "/library", label: "Library" },
]

// The piece pages' columns: sidebar 240, main 1000, an empty 240 that only
// balances the page from 1600px up, 48px gaps, centred as a group.
const pieceGrid =
  "grid w-full grid-cols-1 gap-x-12 px-6 md:grid-cols-[240px_minmax(0,1000px)] md:justify-center min-[1600px]:grid-cols-[240px_1000px_240px] min-[1600px]:px-0"

// A piece page is /library/<slug>, not the overview and not a preview.
function isPiecePage(pathname: string) {
  return /^\/library\/[^/]+$/.test(pathname)
}

// The site's top bar, after shadcn's own docs site: name, page links, theme.
// Its content lines up with the main column: the piece pages' grid, or a
// centred 1000px container everywhere else.
function SiteHeader() {
  const pathname = usePathname()

  // The landing and the bare piece previews have no top bar.
  if (pathname === "/" || /^\/library\/[^/]+\/preview$/.test(pathname)) return null

  const content = (
    <div className="flex h-14 min-w-0 items-center">
      <Link href="/" className="rounded-md text-sm font-medium">
        António
      </Link>
      <nav className="ml-6 flex items-center gap-4">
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
  )

  return (
    <header className="sticky top-0 z-40 bg-background">
      {isPiecePage(pathname) ? (
        <div className={pieceGrid}>
          <div className="hidden md:block" />
          {content}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[calc(1000px+3rem)] px-6">{content}</div>
      )}
    </header>
  )
}

export { SiteHeader, isPiecePage, pieceGrid }
