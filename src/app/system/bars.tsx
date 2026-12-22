"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type ReactElement } from "react"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { ChevronDownIcon, MenuIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { CatalogueRow } from "@/catalogue"

import type { Place } from "./places"
import { Search } from "./search"

// The four bars at the top of every page, each two tiles wide: a tint of the
// ground, and the section on screen a card among them. With no room for four
// they are one bar, with Search and a menu of every section at its end.

const bar =
  "flex h-(--size-site-bar) min-w-0 items-center rounded-md bg-bar px-3.5 text-left text-sm outline-none transition-colors duration-quick ease-even hover:bg-lit focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid data-popup-open:bg-lit aria-[current]:site-on data-lit:site-on"

const barIcon = "size-11 shrink-0 rounded-md wide:size-8 [&_svg:not([class*='size-'])]:size-5 wide:[&_svg:not([class*='size-'])]:size-4"

function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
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

const menu = [
  [
    { href: "/", name: "Catalogue", section: "catalogue" },
    ...design,
  ],
  [
    { href: "/get-started", name: "Get started", section: "docs" },
    { href: "/get-started/install", name: "Install guide", section: "" },
    { href: "/credits", name: "Credits", section: "" },
  ],
]

// Every section, and Day or Night, on a small screen.
function Menu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const section = sectionOf(pathname)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Menu" className={cn(barIcon, "-mr-3 wide:hidden")} />}>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent className="gap-0 p-2 wide:hidden">
        <SheetTitle className="px-3 py-2.5">Menu</SheetTitle>
        {menu.map((list, index) => (
          <nav key={index} aria-label={index ? "Docs" : "Sections"} className="border-b border-border py-2">
            {list.map(({ href, name, section: own }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href || (own && own !== "docs" && own === section) ? "page" : undefined}
                className="flex h-12 items-center rounded-md px-3 text-section outline-none focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid aria-[current]:bg-popover-selected"
              >
                {name}
              </Link>
            ))}
          </nav>
        ))}
        <div className="flex h-16 items-center justify-between pl-3 text-section">
          Day or Night
          <ThemeToggle className={barIcon} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

function Bars({ places, rows, searching, onSearch }: { places: Place[]; rows: CatalogueRow[]; searching: boolean; onSearch: (open: boolean) => void }) {
  const pathname = usePathname()
  const section = sectionOf(pathname)
  const inDesign = design.find((each) => each.section === section)
  const current = (name: string) => (section === name ? "true" : undefined)
  return (
    <header data-site-header="" className="sticky top-0 z-40 border-b border-border bg-ground wide:border-transparent">
      <nav aria-label="António" className="relative flex h-14 items-center px-4 wide:grid wide:h-auto wide:grid-cols-4 wide:gap-2.5 wide:p-2.5">
        <div className="flex min-w-0 flex-1 items-center wide:relative wide:h-(--size-site-bar) wide:rounded-md wide:bg-bar wide:pr-0.5">
          <Link href="/" className="mr-auto flex h-11 items-center gap-2.5 rounded-md text-section font-medium outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid wide:h-full wide:flex-1 wide:px-3.5 wide:text-sm">
            <AntonioMark size={18} />
            António
          </Link>
          <Tip label="Day or Night">
            <ThemeToggle className={cn(barIcon, "hidden wide:inline-flex")} />
          </Tip>
          <Search places={places} rows={rows} open={searching} onOpenChange={onSearch} triggerClass={barIcon} />
        </div>
        <Link href="/get-started" aria-current={current("docs")} className={cn(bar, "hidden wide:flex")}>
          Docs
        </Link>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger data-lit={inDesign ? "" : undefined} className={cn(bar, "hidden gap-3 wide:flex")}>
            Design
            <span className="mr-auto truncate text-faint">{inDesign?.name}</span>
            <ChevronDownIcon className="size-4 shrink-0 transition-transform duration-quick ease-drum in-data-popup-open:rotate-180 motion-reduce:transition-none" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--anchor-width) site-menu">
            {design.map(({ href, name }) => (
              <DropdownMenuItem key={href} aria-current={href === inDesign?.href ? "page" : undefined} render={<Link href={href} />} className="aria-[current]:bg-popover-selected">
                {name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Link href="/" aria-current={current("catalogue")} className={cn(bar, "hidden wide:flex")}>
          Catalogue
        </Link>
        <Menu pathname={pathname} />
      </nav>
    </header>
  )
}

export { Bars, sectionOf, Tip }
