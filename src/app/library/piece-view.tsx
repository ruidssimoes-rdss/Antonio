"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { cn } from "cn"

import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { PageActions } from "@/app/site-shell"

import { Workbench } from "./workbench"

type Neighbour = { href: string; name: string }

// One piece page, a column of the page's width centred in the panel and as
// tall as the panel's body: the one stage (its controls in the top row, one
// demo at a time), then under it the piece's reference (Use, Install,
// Import, then the props tables), a page's lab, and the previous and next
// pieces at the foot. Nothing written above the stage: the breadcrumb names
// the page, and the h1 and its line stay for screen readers (rule 13).
function PieceView({
  previewHref,
  file,
  name,
  code,
  prompt,
  install,
  prev,
  next,
  tall,
  defaultWidth,
  foot,
  intro,
  head,
  reference,
  children,
}: {
  // Under the stage: Use, Install and Import.
  head?: ReactNode
  // Under the demos, before a lab: the props tables.
  reference?: ReactNode
  previewHref: string | null
  // The code's file name in the Code popover.
  file: string
  tall?: boolean
  // The width the preview opens at.
  defaultWidth?: "phone" | "tablet" | "full" | "wide"
  // Under the stage, before Previous and Next: a page's lab.
  foot?: ReactNode
  // The page's quiet line, 40 above the stage.
  intro?: ReactNode
  name: string
  code: string
  prompt: string
  // The command Install copies.
  install: string
  prev: Neighbour
  next: Neighbour
  children: ReactNode
}) {
  const router = useRouter()

  // Option (Alt) with the left and right arrows walks the nav order,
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
      <div data-page-content className="mx-auto flex w-full max-w-(--size-page) flex-1 flex-col">
        {intro ? (
          <PageIntro title={name}>
            {intro}
          </PageIntro>
        ) : (
          <h1 className="sr-only">{name}</h1>
        )}
        <PageActions prompt={prompt} install={install} />

        <Workbench previewHref={previewHref} file={file} code={code} tall={tall} defaultWidth={defaultWidth}>
          {children}
        </Workbench>

        {head}
        {reference}

        {foot}

        <nav aria-label="Pieces" className={cn("flex items-center justify-between gap-4 text-sm", foot && !reference && "mt-7")}>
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
