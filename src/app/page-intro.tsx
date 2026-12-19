"use client"

import type { ReactNode } from "react"

// The page skeleton's first line (rule 13): the page's h1 and its one line
// for screen readers only. The top strip's breadcrumb names the page and the
// top row holds only the page's buttons, so nothing written sits above the
// content.
function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <p className="sr-only">{children}</p>
    </>
  )
}

// A section head on a site page: the section step (15 on 20) at weight 500
// in ink, its muted line 4 under it. Sections sit 40 apart.
function SectionHead({ id, title, line }: { id?: string; title: ReactNode; line?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="text-[length:var(--text-section)] leading-(--text-section--line-height) font-medium tracking-(--text-section--letter-spacing) text-foreground">
        {title}
      </h2>
      {line && <p className="max-w-150 text-sm text-muted-foreground">{line}</p>}
    </div>
  )
}

export { PageIntro, SectionHead }
