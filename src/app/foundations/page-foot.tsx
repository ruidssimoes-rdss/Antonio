"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

type Neighbour = { href: string; name: string }

// The foot of a Foundations page: the previous page on the left, the next
// on the right.
function PageFoot({ prev, next }: { prev: Neighbour; next: Neighbour }) {
  return (
    <nav aria-label="Foundations" className="flex items-center justify-between gap-4 text-sm">
      <Link href={prev.href} rel="prev" className="rounded-md text-muted-foreground hover:text-foreground">
        ‹ {prev.name}
      </Link>
      <Link href={next.href} rel="next" className="rounded-md text-muted-foreground hover:text-foreground">
        {next.name} ›
      </Link>
    </nav>
  )
}

// Option (Alt) with the left and right arrows walks the Foundations order,
// as on piece pages, except while typing.
function NeighbourKeys({ prev, next }: { prev: string; next: string }) {
  const router = useRouter()
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return
      event.preventDefault()
      router.push(event.key === "ArrowLeft" ? prev : next)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router, prev, next])
  return null
}

export { NeighbourKeys, PageFoot }
export type { Neighbour }
