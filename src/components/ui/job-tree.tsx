"use client"

import * as React from "react"
import { cn } from "cn"

import { CircleCheckIcon } from "@/components/icons"

// Job Tree: one job split between helpers. Each branch says how far it is, and
// the one that needs an answer stops and asks where it stands: its question
// and its buttons open inside it, and the others carry on.
// A small dot runs down the branch of every job at work. Reduced motion: no
// dots, the rings fill all the same.

type JobState = "waiting" | "working" | "asking" | "done" | "left"

function JobTree({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="job-tree" className={cn("w-full text-sm", className)} {...props} />
}

// The job itself, at the top: its icon, its name and one action.
function JobTreeRoot({ icon, action, className, children, ...props }: React.ComponentProps<"div"> & { icon?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div data-slot="job-tree-root" className={cn("flex min-h-11 items-center gap-2 rounded-xl bg-card px-3 py-2 ring-1 ring-(--raised-edge) [&_svg:not([class*='size-'])]:size-4", className)} {...props}>
      {icon}
      <span className="min-w-0 flex-1">{children}</span>
      {action}
    </div>
  )
}

function Ring({ state, progress }: { state: JobState; progress: number }) {
  if (state === "done") return <CircleCheckIcon className="size-4 shrink-0 text-success" />
  return (
    <svg viewBox="0 0 16 16" fill="none" strokeWidth="1.5" aria-hidden="true" className="size-4 shrink-0 -rotate-90">
      <circle cx="8" cy="8" r="6" className="stroke-control-edge" />
      <circle cx="8" cy="8" r="6" pathLength={100} strokeDasharray={`${progress} 100`} className={cn("stroke-foreground transition-[stroke-dasharray] duration-quick ease-even motion-reduce:transition-none", !progress && "opacity-0")} />
    </svg>
  )
}

const jobTreeCss = `
@keyframes antonio-job-go{0%{opacity:0;transform:translate(-50%,-10px)}30%{opacity:1}100%{opacity:0;transform:translate(14px,34px)}}
[data-slot=job-dot]{animation:antonio-job-go 900ms var(--ease-even) infinite}
@media (prefers-reduced-motion:reduce){[data-slot=job-dot]{display:none}}
[data-reduced-motion] [data-slot=job-dot]{display:none}
`

function Job({
  name,
  state = "waiting",
  progress = 0,
  note,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  name: React.ReactNode
  state?: JobState
  // From 0 to 100.
  progress?: number
  // Said on the right: how far it is, what came of it, or that it waits.
  note?: React.ReactNode
}) {
  const asking = state === "asking"
  return (
    <div data-slot="job" data-state={state} className={cn("group/job relative pt-3 pl-9", className)} {...props}>
      <style href="antonio-job-tree" precedence="default">
        {jobTreeCss}
      </style>
      <span aria-hidden="true" className="absolute -top-8 left-5 h-17 w-4 rounded-bl-lg border-b border-l border-control-edge group-first-of-type/job:h-17" />
      <span aria-hidden="true" className="absolute inset-y-0 left-5 border-l border-control-edge group-last-of-type/job:hidden" />
      {state === "working" && <span aria-hidden="true" data-slot="job-dot" className="absolute top-0 left-5 size-1.5 rounded-full bg-foreground" />}
      <div className="relative rounded-xl bg-card px-3 py-2.5 ring-1 ring-(--raised-edge)">
        <div className="flex items-start gap-2">
          <Ring state={state} progress={progress} />
          <span className={cn("min-w-0 flex-1", state === "left" && "text-muted-foreground")}>{name}</span>
          <span aria-live="polite" className={cn("text-muted-foreground tabular-nums", asking && "text-warning-ink")}>
            {note}
          </span>
        </div>
        {children && (
          <div inert={!asking} className={cn("grid transition-[grid-template-rows,opacity] duration-move ease-even motion-reduce:transition-none", asking ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-col gap-2 pt-2 pb-1 pl-6">{children}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Job, JobTree, JobTreeRoot }
export type { JobState }
