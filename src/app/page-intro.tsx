"use client"

import type { ReactNode } from "react"

// The page skeleton's first line (rule 13): the page's h1 and its one line
// for screen readers only. The top strip's breadcrumb names the page and the
// top row holds only the page's buttons, so nothing written sits above the
// content (Rui's 1920 frames, 8 Dec).
function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <p className="sr-only">{children}</p>
    </>
  )
}

// A section head on a site page: 13 medium on a 16 line, its quiet line 4
// under it. Sections sit 40 apart.
function SectionHead({ id, title, line }: { id?: string; title: ReactNode; line?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="text-sm leading-4 font-medium">
        {title}
      </h2>
      {line && <p className="max-w-150 text-sm text-muted-foreground">{line}</p>}
    </div>
  )
}

export { PageIntro, SectionHead }
