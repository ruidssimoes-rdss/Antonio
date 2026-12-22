"use client"

import { useContext, type ReactNode } from "react"

import { Example, Examples } from "@/app/system/example"

import { RowAnchor } from "./row-anchor"

// What a demo row draws: an example, box and all, on a page of the site, and the
// plain titled row everywhere else (Row says how that one looks).
function RowFrame({
  label,
  id,
  anchorAt,
  alsoAt,
  children,
}: {
  label?: string
  id?: string
  anchorAt: "start" | "end"
  alsoAt: string[]
  children: ReactNode
}) {
  const examples = useContext(Examples)
  if (examples)
    return (
      <Example name={label?.replace(/^[A-Z] (?=[A-Z])/, "")} id={id}>
        {children}
      </Example>
    )
  return (
    <div id={id} data-slot="demo-row" className="flex flex-col gap-3">
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      {label !== undefined && <p className="text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium text-foreground">{label}</p>}
      <div className={label === undefined ? "flex flex-col" : "flex flex-wrap items-start gap-3"}>{children}</div>
    </div>
  )
}

export { RowFrame }
