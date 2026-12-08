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
// tall as the panel's body: the stage (its toolbar at the top, the demos
// centred top to bottom in the space under it), a page's lab, then the
// previous and next pieces at the body's foot. Taller than the body, it
// starts under the top row and scrolls. No visible heading: the top row's breadcrumb names the page,
// and an h1 stays for screen readers. With an intro, the page's quiet line
// (rule 13) sits first, 40 above the stage. Copy prompt and Install sit in
// the top row.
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
  children,
}: {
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
          <PageIntro title={name} className="mb-10">
            {intro}
          </PageIntro>
        ) : (
          <h1 className="sr-only">{name}</h1>
        )}
        <PageActions prompt={prompt} install={install} />

        <Workbench previewHref={previewHref} file={file} code={code} tall={tall} defaultWidth={defaultWidth}>
          {children}
        </Workbench>

        {foot}

        <nav aria-label="Pieces" className={cn("flex items-center justify-between gap-4 text-sm", foot && "mt-7")}>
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
