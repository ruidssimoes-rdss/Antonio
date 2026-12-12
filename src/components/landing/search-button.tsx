"use client"

import { cn } from "cn"

import { useSiteSearch } from "@/app/site-shell"
import { SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useSearchShortcut } from "@/components/ui/app-shell"
import { Kbd } from "@/components/ui/kbd"

// The landing's Search button: it opens the site's one Search, the same as
// in the sidebar. Its key cap reads ⌘K on a Mac, Ctrl K elsewhere, and is
// left out on a touch screen.
function SearchButton({ className }: { className?: string }) {
  const openSearch = useSiteSearch()
  const shortcut = useSearchShortcut()
  return (
    // Night: the border is --border, as in Day. The key cap 4px from the
    // top, bottom and right edge.
    <Button variant="outline" aria-haspopup="dialog" onClick={() => openSearch?.()} className={cn("pr-1 pointer-coarse:pr-3 dark:border-border", className)}>
      <SearchIcon data-icon="inline-start" className="size-4" />
      Search
      <Kbd className="ml-1 pointer-coarse:hidden">{shortcut}</Kbd>
    </Button>
  )
}

export { SearchButton }
