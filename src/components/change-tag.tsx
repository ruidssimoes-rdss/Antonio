"use client"

import { useSyncExternalStore } from "react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { changeOf, type Dated } from "@/lib/changes"

const noop = () => () => {}

// The New or Updated tag. Pages are built ahead of time, where the date is
// not known, so the built page carries the tag for anything with a date and
// the browser drops it once its 30 days are over.
function ChangeTag({ added, updated, className }: Dated & { className?: string }) {
  const change = useSyncExternalStore(
    noop,
    () => changeOf({ added, updated }, Date.now()),
    () => changeOf({ added, updated }, -Infinity)
  )
  if (!change) return null
  return (
    <Badge variant="new" className={cn("pointer-events-none", className)}>
      {change === "new" ? "New" : "Updated"}
    </Badge>
  )
}

export { ChangeTag }
