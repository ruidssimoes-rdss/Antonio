"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { cn } from "cn"

type Neighbour = { href: string; name: string }

// The foot of every page in an order (Foundations, pieces, Motion, blocks,
// Patterns): the previous page on the left, the next on the right, as quiet
// text links, 40 under the content.
function PageFoot({
  prev,
  next,
  label = "Foundations",
  className,
}: {
  prev: Neighbour
  next: Neighbour
  label?: string
  className?: string
}) {
  return (
    <nav aria-label={label} className={cn("-my-3 flex items-center justify-between gap-4 text-sm", className)}>
      <Link href={prev.href} rel="prev" className="rounded-md py-3 text-muted-foreground hover:text-foreground">
        ‹ {prev.name}
      </Link>
      <Link href={next.href} rel="next" className="rounded-md py-3 text-muted-foreground hover:text-foreground">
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
