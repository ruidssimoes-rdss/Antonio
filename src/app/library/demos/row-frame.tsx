"use client"

import { useContext, type ReactNode } from "react"
import { cn } from "cn"

import { Example, Examples } from "@/app/system/example"

import { RowBody } from "../stage"
import { RowAnchor } from "./row-anchor"

// What a demo row draws: an example, box and all, on a piece's page, and the
// plain titled row everywhere else (Row says how that one looks).
function RowFrame({
  label,
  id,
  anchorAt,
  alsoAt,
  className,
  children,
}: {
  label?: string
  id?: string
  anchorAt: "start" | "end"
  alsoAt: string[]
  className: string
  children: ReactNode
}) {
  const plain = label?.replace(/^[A-Z] (?=[A-Z])/, "")
  const examples = useContext(Examples)
  if (examples)
    return (
      <Example name={plain} id={id}>
        {children}
      </Example>
    )
  return (
    <div id={id} data-slot="demo-row" className={cn("flex flex-col gap-3", className)}>
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      {label !== undefined && (
        <p className="text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium text-foreground in-data-[demo-stage]:truncate in-data-[demo-stage]:text-xs in-data-[demo-stage]:font-normal in-data-[demo-stage]:text-muted-foreground">
          {plain === label ? (
            label
          ) : (
            <>
              <span className="in-data-[demo-stage]:hidden">{label}</span>
              <span className="hidden in-data-[demo-stage]:inline">{plain}</span>
            </>
          )}
        </p>
      )}
      <RowBody
        className={cn(
          label === undefined
            ? "flex flex-col in-data-[demo-stage]:mx-auto in-data-[demo-stage]:w-full in-data-[demo-stage]:max-w-(--demo-width)"
            : "flex flex-wrap items-start gap-3 in-data-[demo-stage]:mx-auto in-data-[demo-stage]:w-full in-data-[demo-stage]:max-w-(--demo-width) in-data-[demo-stage]:min-w-0 in-data-[demo-stage]:justify-center-safe in-data-[demo-stage]:pt-8 in-data-[demo-stage]:pb-10"
        )}
      >
        {children}
      </RowBody>
    </div>
  )
}

export { RowFrame }
