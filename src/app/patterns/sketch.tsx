import { cn } from "cn"

import type { Sketch as Kind } from "./patterns"

// A pattern's tile: a schematic of its screen, drawn from the tokens only
// (bars on the border colour, the primary fill for the one primary action,
// the attention ink only where the screen has it), so the tiles read as
// arrangements, not as screenshots. Inert and hidden from assistive tech.

function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-border", className)} style={{ width: w }} />
}

function Row({ cells = 4, mark, lit }: { cells?: number; mark?: "warn" | "ok" | "none"; lit?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2 border-b border-border px-2 py-1.5 last:border-b-0", lit && "bg-muted")}>
      <Bar w="22%" className="bg-muted-foreground/35" />
      {Array.from({ length: cells - 2 }).map((_, i) => (
        <Bar key={i} w={`${12 + ((i * 7) % 10)}%`} />
      ))}
      <span
        className={cn(
          "ml-auto block h-2 w-6 rounded-full",
          mark === "warn" ? "bg-warning" : mark === "ok" ? "bg-success/70" : "bg-border"
        )}
      />
    </div>
  )
}

function Top({ primary = true, extra = 1 }: { primary?: boolean; extra?: number }) {
  return (
    <div className="flex items-center gap-1.5 pb-2">
      <Bar w="28%" className="h-2 bg-muted-foreground/45" />
      <span className="ml-auto flex gap-1">
        {Array.from({ length: extra }).map((_, i) => (
          <span key={i} className="block h-3.5 w-7 rounded-xs border border-border" />
        ))}
        {primary && <span className="block h-3.5 w-9 rounded-xs bg-primary" />}
      </span>
    </div>
  )
}

function SketchBody({ kind }: { kind: Kind }) {
  switch (kind) {
    case "list":
      return (
        <>
          <Top extra={2} />
          <div className="mb-2 flex gap-1">
            <span className="block h-3 w-14 rounded-xs border border-border" />
            <span className="block h-3 w-8 rounded-xs border border-border" />
          </div>
          <div className="rounded-sm border border-border">
            <Row mark="warn" />
            <Row mark="ok" />
            <Row />
            <Row mark="ok" />
            <Row />
          </div>
        </>
      )
    case "record":
      return (
        <>
          <Top extra={1} />
          <div className="rounded-sm border border-border">
            <Row cells={3} />
            <Row cells={3} mark="warn" />
            <Row cells={3} />
            <div className="flex justify-end gap-2 bg-muted px-2 py-1.5">
              <Bar w="18%" className="bg-muted-foreground/45" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-2">
            <Bar w="70%" />
            <Bar w="50%" />
            <Bar w="60%" />
          </div>
        </>
      )
    case "overview":
      return (
        <>
          <Top primary={false} extra={1} />
          <div className="mb-2 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xs border border-border p-1.5">
                <Bar w="50%" />
                <Bar w="70%" className="mt-1.5 h-2 bg-muted-foreground/45" />
              </div>
            ))}
          </div>
          <div className="flex h-12 items-end gap-1 rounded-xs border border-border p-1.5">
            {[40, 65, 50, 80, 60, 90, 70, 55, 85].map((h, i) => (
              <span key={i} className="block flex-1 rounded-t-xs bg-chart-1/70" style={{ height: `${h}%` }} />
            ))}
          </div>
        </>
      )
    case "sign-in":
      return (
        <div className="mx-auto flex w-3/4 gap-3 py-3">
          <div className="w-1/3 space-y-1.5">
            <span className="block size-3 rounded-full bg-muted-foreground/45" />
            <Bar w="80%" />
            <Bar w="60%" />
          </div>
          <div className="flex-1 space-y-1.5">
            <Bar w="80%" className="h-2 bg-muted-foreground/45" />
            <span className="block h-3.5 w-full rounded-xs border border-border" />
            <span className="block h-3.5 w-full rounded-xs border border-border" />
            <span className="block h-3 w-full rounded-xs bg-primary" />
            <span className="block h-3 w-full rounded-xs bg-muted" />
          </div>
        </div>
      )
    case "settings":
    case "unsaved":
      return (
        <div className="mx-auto w-3/4">
          <Top primary={kind === "settings"} extra={0} />
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-b border-border py-2">
              <Bar w="30%" className="bg-muted-foreground/40" />
              <span className="mt-1.5 block h-3.5 w-full rounded-xs border border-border" />
            </div>
          ))}
          {kind === "unsaved" && (
            <div className="mt-2 flex items-center gap-1.5 rounded-xs border border-border bg-muted px-2 py-1">
              <Bar w="30%" />
              <span className="ml-auto block h-2.5 w-8 rounded-xs bg-primary" />
            </div>
          )}
        </div>
      )
    case "document":
      return (
        <div className="grid grid-cols-[1fr_44%] gap-2">
          <div>
            <Top extra={0} />
            <div className="rounded-sm border border-border">
              <Row cells={3} mark="ok" />
              <Row cells={3} mark="warn" lit />
              <Row cells={3} mark="ok" />
              <Row cells={3} mark="ok" />
            </div>
          </div>
          <div className="space-y-1.5 border-l border-border pl-2">
            <div className="space-y-1.5 rounded-xs bg-accent p-2">
              <Bar w="60%" className="h-2 bg-muted-foreground/45" />
              <Bar w="90%" />
              <Bar w="90%" className="bg-warning/50" />
              <Bar w="80%" />
            </div>
            <div className="flex gap-1">
              <span className="block h-3 flex-1 rounded-xs bg-muted" />
              <span className="block h-3 flex-1 rounded-xs border border-border" />
            </div>
          </div>
        </div>
      )
    case "agent":
      return (
        <div className="mx-auto w-4/5 space-y-2">
          <span className="ml-auto block h-3 w-2/3 rounded-sm bg-muted" />
          <div className="rounded-sm border border-border p-2">
            <div className="flex items-center gap-2">
              <Bar w="45%" className="h-2 bg-muted-foreground/45" />
              <span className="ml-auto block h-2 w-8 rounded-full bg-warning/70" />
            </div>
            <Bar w="35%" className="mt-2" />
            <div className="mt-2 space-y-1">
              <Bar w="90%" />
              <Bar w="80%" />
            </div>
            <div className="mt-2 flex gap-1">
              <span className="block h-3 flex-1 rounded-xs border border-border" />
              <span className="block h-3 flex-1 rounded-xs bg-primary" />
            </div>
          </div>
        </div>
      )
    case "empty":
    case "error":
    case "filtered":
      return (
        <>
          <Top extra={1} />
          <div className="flex h-24 flex-col items-center justify-center gap-1.5 rounded-sm border border-dashed border-border">
            <span className={cn("block size-5 rounded-sm", kind === "error" ? "bg-destructive/25" : "bg-muted")} />
            <Bar w="30%" className="bg-muted-foreground/40" />
            <span className={cn("block h-3 w-12 rounded-xs", kind === "empty" ? "bg-primary" : "border border-border")} />
          </div>
        </>
      )
  }
}

function Sketch({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("w-full rounded-md border border-border bg-background p-3", className)}>
      <SketchBody kind={kind} />
    </div>
  )
}

export { Sketch }
