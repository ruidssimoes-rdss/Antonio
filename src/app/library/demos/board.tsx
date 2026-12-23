import type { ReactNode } from "react"

// The first example of a piece with many faces: all of them at once, in
// named groups, centred. The names are the page's, never part of the code an
// example hands over (scripts/examples.mjs writes them as comments).
function Board({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-2xl flex-col items-center gap-8">{children}</div>
}

function BoardGroup({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={name} className="flex w-full flex-col items-center gap-3">
      <p aria-hidden="true" className="text-sm text-muted-foreground">
        {name}
      </p>
      <div className="flex w-full flex-wrap items-center justify-center gap-3">{children}</div>
    </div>
  )
}

export { Board, BoardGroup }
