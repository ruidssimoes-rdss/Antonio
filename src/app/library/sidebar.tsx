"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { SearchInput } from "@/components/ui/search-input"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"

type SidebarLink = { href: string; name: string; icon: ReactNode; added?: string; updated?: string }

// The filter text lives in session storage with its section, so it stays
// while moving between pages of one section and clears in another.
const filterKey = "antonio:nav-filter"

function readFilter(section: string) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(filterKey) ?? "null") as unknown
    if (saved && typeof saved === "object" && "section" in saved && "text" in saved) {
      if (saved.section === section && typeof saved.text === "string") return saved.text
    }
  } catch {}
  return ""
}

function writeFilter(section: string, text: string) {
  try {
    if (text) sessionStorage.setItem(filterKey, JSON.stringify({ section, text }))
    else sessionStorage.removeItem(filterKey)
  } catch {}
}

// Case and accent insensitive.
function fold(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}

// One group of rows with its own fluid hover: the highlight glides inside a
// group and never crosses into the next.
function Rows({ links, className }: { links: SidebarLink[]; className?: string }) {
  const pathname = usePathname()
  const hover = useFluidHover<HTMLDivElement>({ rows: "a" })
  return (
    <div ref={hover} className={cn("relative flex flex-col gap-0.5", className)}>
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {links.map(({ href, name, icon, added, updated }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-7 items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground",
              active && "bg-selected font-medium"
            )}
          >
            {active && icon}
            {name}
            <ChangeTag added={added} updated={updated} className="ml-auto" />
          </Link>
        )
      })}
    </div>
  )
}

// The side list for the Library, Foundations and Motion, built from the Nav
// item. A filter sits on top, level with the page title, and stays at the top
// while the rows scroll under it; Overview follows, then the pages after one
// row of space. Only the active link shows its icon, in weight 500 on the
// selected fill, which moves the text to 36px.
// The filter keeps rows whose name holds the text. Enter opens the first
// match, Escape clears and a second Escape leaves the field, Arrow Down moves
// into the rows.
function LibrarySidebar({ links, label }: { links: SidebarLink[]; label: string }) {
  const router = useRouter()
  const [text, setText] = useState("")
  const nav = useRef<HTMLElement>(null)

  // Restored before the first paint of the sidebar, so the list does not flash.
  useLayoutEffect(() => {
    const saved = readFilter(label)
    if (saved) setText(saved)
    else writeFilter(label, "")
  }, [label])

  const query = fold(text.trim())
  const matches = (link: SidebarLink) => !query || fold(link.name).includes(query)
  const [overview, ...rest] = links
  const groups = [[overview].filter(matches), rest.filter(matches)]
  const first = groups.flat()[0]

  function change(next: string) {
    setText(next)
    writeFilter(label, next)
  }

  return (
    <nav ref={nav} aria-label={label}>
      <div className="sticky -top-[22px] z-10 bg-background pt-[34px] pb-3">
        <SearchInput
          aria-label={`Filter ${label}`}
          placeholder="Filter"
          value={text}
          onValueChange={change}
          className="w-full"
          onKeyDown={(event) => {
            if (event.key === "Enter" && first) {
              event.preventDefault()
              router.push(first.href)
            } else if (event.key === "Escape" && !text) {
              event.currentTarget.blur()
            } else if (event.key === "ArrowDown") {
              const row = nav.current?.querySelector<HTMLElement>("a[href]")
              if (row) {
                event.preventDefault()
                row.focus()
              }
            }
          }}
        />
      </div>
      {groups[0].length > 0 && <Rows links={groups[0]} />}
      {groups[1].length > 0 && <Rows links={groups[1]} className={groups[0].length > 0 ? "mt-4" : undefined} />}
      {!first && <p className="flex h-7 items-center px-2.5 text-sm text-muted-foreground">No matches</p>}
    </nav>
  )
}

export { LibrarySidebar }
export type { SidebarLink }
