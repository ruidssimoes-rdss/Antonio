"use client"

import Link from "next/link"
import { cn } from "cn"

import { AiSparkleFilledIcon, FileSearchIcon, FileTextIcon, ListViewIcon, LogInIcon, SettingsIcon } from "@/components/icons"
import { ErrorStateIcon, LayoutDashboardIcon, ListSearchIcon, RocketIcon, RulerIcon, SaveIcon } from "@/components/site-icons"
import { patterns } from "@/app/patterns/patterns"

import { Tabs } from "./strips"

// The patterns, and the rules they keep: twelve cards that fill two columns, or a
// strip of tabs with no room for them.

const icons: Record<string, typeof ListViewIcon> = {
  list: ListViewIcon,
  record: FileTextIcon,
  overview: LayoutDashboardIcon,
  settings: SettingsIcon,
  "sign-in": LogInIcon,
  "first-run": RocketIcon,
  "no-results": ListSearchIcon,
  error: ErrorStateIcon,
  "document-check": FileSearchIcon,
  "unsaved-changes": SaveIcon,
  "review-agent-work": AiSparkleFilledIcon,
  rules: RulerIcon,
}

const tiles = [...patterns.map(({ slug, name }) => ({ slug, name })), { slug: "rules", name: "Rules" }].map((tile) => ({ ...tile, href: `/patterns/${tile.slug}`, Icon: icons[tile.slug] ?? ListViewIcon }))

function PatternTiles({ pathname }: { pathname: string }) {
  return (
    <>
      <div className="pt-2 wide:hidden">
        <Tabs label="Patterns" list={tiles} at={pathname} />
      </div>
      <nav aria-label="Patterns" className="col-span-2 hidden min-h-0 auto-rows-fr grid-cols-2 gap-2.5 wide:grid">
        {tiles.map(({ href, name, Icon }) => {
          const on = href === pathname
          return (
            <Link
              key={href}
              href={href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "relative min-h-0 site-card text-faint outline-none transition-[color,box-shadow] duration-quick ease-even hover:text-foreground hover:shadow-(--site-shadow-up) focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid",
                on && "text-foreground ring-2 ring-cobalt ring-inset"
              )}
            >
              <Icon className="absolute top-4 left-4 size-5" />
              <span className="absolute bottom-3 left-4 text-xs">{name}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}

export { PatternTiles }
