"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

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

// A detail page's head (a piece, a Motion page, a foundation): its name at
// the section step in ink, weight 500, and its one muted line 8 under it,
// 32 above the page's own row of controls. Browse pages (an overview, the
// Catalogue) keep PageIntro: the breadcrumb names them and nothing written
// sits above their cards.
function DetailHead({ title, children, className }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <div data-slot="detail-head" data-register="site" className={cn("mb-8 flex flex-col gap-2", className)}>
      <h1 className="text-[length:var(--text-section)] leading-(--text-section--line-height) font-medium tracking-(--text-section--letter-spacing) text-foreground">{title}</h1>
      {children && <p className="max-w-150 text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground">{children}</p>}
    </div>
  )
}

// A section head on a site page: the heading step (20 on 28) at weight 500 in ink,
// how many it holds beside it in quiet brackets, its muted line 4 under it.
// Sections sit 64 apart, their cards 24 under the head.
function SectionHead({ id, title, count, line }: { id?: string; title: ReactNode; count?: number; line?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium tracking-(--text-heading--letter-spacing) text-foreground">
        {title}
        {count !== undefined && (
          <span className="ml-1.5 font-normal text-muted-foreground tabular-nums">
            <span aria-hidden="true" className="text-quiet-foreground">[</span>
            {count}
            <span aria-hidden="true" className="text-quiet-foreground">]</span>
          </span>
        )}
      </h2>
      {line && <p className="max-w-150 text-sm text-muted-foreground">{line}</p>}
    </div>
  )
}

export { DetailHead, PageIntro, SectionHead }
