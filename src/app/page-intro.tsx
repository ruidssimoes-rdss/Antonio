"use client"

import { useContext, type ReactNode } from "react"
import { createPortal } from "react-dom"

import { TopRowStartSlot } from "@/app/site-shell"

// The page skeleton's first line (rule 13): the page's h1 for screen readers
// only, since the top strip's breadcrumb names the page, and one quiet line
// saying what is on it, at the start of the top row with the page's buttons
// at its end. Two lines at most, so it never cuts off: written to fit one at
// 1440, it wraps only where the buttons leave less room.
function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  const slot = useContext(TopRowStartSlot)
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      {slot &&
        createPortal(
          <p data-slot="page-intro" className="line-clamp-2 min-w-0 text-sm text-muted-foreground">
            {children}
          </p>,
          slot
        )}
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
