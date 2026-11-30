"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"

import { PageTransition } from "@/app/page-transition"

import { Workbench } from "./workbench"

type Neighbour = { href: string; name: string }

// One piece page: a title row (name / description), the workbench with the
// preview and its code, then the previous and next pieces.
function PieceView({
  previewHref,
  name,
  description,
  code,
  prompt,
  prev,
  next,
  tall,
  defaultWidth,
  foot,
  children,
}: {
  previewHref: string | null
  tall?: boolean
  // The width the preview opens at.
  defaultWidth?: "phone" | "tablet" | "full" | "wide"
  // Under the workbench, before Previous and Next: a page's lab.
  foot?: ReactNode
  name: string
  description: string
  code: string
  prompt: string
  prev: Neighbour
  next: Neighbour
  children: ReactNode
}) {
  const router = useRouter()

  // Option (Alt) with the left and right arrows walks the sidebar order,
  // except while typing, where those keys move the caret by word.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select"))
      ) {
        return
      }
      event.preventDefault()
      router.push(event.key === "ArrowLeft" ? prev.href : next.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router, prev.href, next.href])

  // The page's content leaves and arrives as one on a page change.
  return (
    <PageTransition key={name}>
      <div data-page-content className="flex flex-col">
        <h1 className="truncate text-sm" title={`${name} / ${description}`}>
          <span className="font-medium text-foreground">{name}</span>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="text-muted-foreground">{description}</span>
        </h1>

        <Workbench previewHref={previewHref} code={code} prompt={prompt} tall={tall} defaultWidth={defaultWidth}>
          {children}
        </Workbench>

        {foot}

        <nav aria-label="Pieces" className="mt-7 flex items-center justify-between gap-4 text-sm">
          <Link href={prev.href} rel="prev" className="rounded-md text-muted-foreground hover:text-foreground">
            ‹ {prev.name}
          </Link>
          <Link href={next.href} rel="next" className="rounded-md text-muted-foreground hover:text-foreground">
            {next.name} ›
          </Link>
        </nav>
      </div>
    </PageTransition>
  )
}

export { PieceView }
