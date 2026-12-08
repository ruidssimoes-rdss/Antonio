import type { ReactNode } from "react"
import { cn } from "cn"

// The page skeleton's first line (rule 13): the page's h1 for screen readers
// only, since the top strip's breadcrumb names the page, then one quiet line
// saying what is on it, at most 600 wide. Content follows 40 under it.
function PageIntro({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <p data-slot="page-intro" className={cn("max-w-150 text-sm text-muted-foreground", className)}>
        {children}
      </p>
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
