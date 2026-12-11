"use client"

import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { cn } from "cn"

import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { PageActions } from "@/app/site-shell"

import { specColumn } from "@/app/foundations/spec-list"
import { PageFoot } from "@/app/foundations/page-foot"

import { ShowCode } from "./piece-bottom"
import { Workbench } from "./workbench"

type Neighbour = { href: string; name: string }

// One piece page, a column of the page's width centred in the panel and as
// tall as the panel's body: the one stage (its controls in the top row, one
// demo at a time), then under it the part under the stage (bottom: the code
// row, Use, Props and the cards either side; a Motion page passes its own
// reference instead and gets the same cards), and a page's lab. Nothing written above the stage: the breadcrumb names
// the page, and the h1 and its line stay for screen readers (rule 13).
function PieceView({
  previewHref,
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
  reference,
  bottom,
  children,
}: {
  // Replaces head, reference and the foot links: the part under the stage.
  bottom?: ReactNode
  // Under the stage on a page with no bottom (Motion): its specs.
  reference?: ReactNode
  previewHref: string | null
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

        <Workbench tall={tall} defaultWidth={defaultWidth}>
          {children}
        </Workbench>

        {bottom ?? (
          <>
            <ShowCode code={code} previewHref={previewHref} />
            {/* Lists under the stage sit in the same 768 column as the
                cards at the foot, as on Library pages. */}
            {reference && <div className={specColumn}>{reference}</div>}
          </>
        )}

        {foot}

        {!bottom && (
          <div className={cn(specColumn, "mb-10", (reference || foot) && "mt-10")}>
            <PageFoot label="Pieces" prev={prev} next={next} />
          </div>
        )}
      </div>
    </PageTransition>
  )
}

export { PieceView }
