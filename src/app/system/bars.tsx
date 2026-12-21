"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactElement, ReactNode } from "react"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { CatalogueRow } from "@/catalogue"

import type { Place } from "./places"
import { Search } from "./search"

// The four bars at the top of every page, each two tiles wide. The bar of
// the section on screen stays lit.

// One bar's look: 28 tall with a mouse, 40 on a phone. Its words sit 20 in.
const bar =
  "flex h-10 min-w-0 items-center rounded-md bg-bar px-3 text-left text-sm outline-none transition-colors duration-quick ease-even hover:bg-lit focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid data-popup-open:bg-lit aria-[current]:bg-lit data-lit:bg-lit sm:px-5 md:h-(--size-site-bar)"

// An icon at a bar's end: the bar's height, no box of its own.
const barIcon = "size-10 shrink-0 rounded-md md:size-(--size-site-bar) [&_svg:not([class*='size-'])]:size-4"

const chevron = "size-4 shrink-0 transition-transform duration-quick ease-drum in-data-popup-open:rotate-180 motion-reduce:transition-none"

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

// A bar that opens a menu of pages as wide as itself.
function BarMenu({ children, lit, className, label, list, at }: { children: ReactNode; lit?: boolean; className?: string; label?: string; list: { href: string; name: string }[]; at?: string }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger aria-label={label} data-lit={lit || undefined} className={cn(bar, "w-full gap-3", className)}>
        {children}
        <ChevronDownIcon className={chevron} />
      </DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={10} className="w-(--anchor-width) site-menu">
        {list.map(({ href, name }) => (
          <DropdownMenuItem key={href} aria-current={href === at ? "page" : undefined} render={<Link href={href} />} className="aria-[current]:bg-popover-selected">
            {name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Which bar a page belongs to.
function sectionOf(pathname: string) {
  if (pathname === "/" || /^\/(library|blocks|packs)(\/|$)/.test(pathname)) return "catalogue"
  if (/^\/(foundations|motion)(\/|$)/.test(pathname)) return "foundations"
  if (/^\/patterns(\/|$)/.test(pathname)) return "patterns"
  if (/^\/(get-started|credits)(\/|$)/.test(pathname)) return "docs"
}

const design = [
  { href: "/foundations/colour", name: "Foundations", section: "foundations" },
  { href: "/patterns/list", name: "Patterns", section: "patterns" },
]

function Bars({ places, rows, searching, onSearch }: { places: Place[]; rows: CatalogueRow[]; searching: boolean; onSearch: (open: boolean) => void }) {
  const section = sectionOf(usePathname())
  const inDesign = design.find((each) => each.section === section)
  const current = (name: string) => (section === name ? "true" : undefined)
  return (
    <header data-site-header="" className="sticky top-0 z-40 bg-ground">
      <nav aria-label="António" className="grid grid-cols-3 gap-2.5 p-2.5 md:grid-cols-4">
        <div className={cn("relative col-span-3 flex rounded-md bg-bar transition-colors duration-quick ease-even has-[>a:hover]:bg-lit md:col-span-1", searching && "bg-lit")}>
          <Link href="/" className={cn(bar, "flex-1 bg-transparent hover:bg-transparent")}>
            António
          </Link>
          <Tip label="Day or Night">
            <ThemeToggle className={barIcon} />
          </Tip>
          <Search places={places} rows={rows} open={searching} onOpenChange={onSearch} triggerClass={cn(barIcon, "sm:mr-2")} />
        </div>
        <Link href="/get-started" aria-current={current("docs")} className={cn(bar, "md:justify-end")}>
          Docs
        </Link>
        <BarMenu lit={Boolean(inDesign)} list={design} at={inDesign?.href}>
          Design
          <span className="ml-auto truncate text-faint max-sm:invisible">{inDesign?.name}</span>
        </BarMenu>
        <Link href="/" aria-current={current("catalogue")} className={bar}>
          Catalogue
        </Link>
      </nav>
    </header>
  )
}

export { bar, barIcon, BarMenu, Bars, chevron, sectionOf, Tip }
