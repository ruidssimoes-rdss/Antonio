import * as React from "react"
import { cn } from "cn"

import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from "@/components/icons"

// Note: a short aside in the flow of a read, on a tinted fill with no edge:
// Good to know (info), Watch out (warning), and the marks after an answer
// (success, destructive). An icon, a title in medium and a line or two in
// full ink, on 16px corners, at the size of the text around it. Not an
// announcement: it is part of the page, so it carries no role; a result
// that appears after a check sets live on the piece that shows it.

const kinds = {
  info: { fill: "bg-info-subtle", ink: "text-info-ink", title: "text-foreground", Icon: InfoIcon },
  warning: { fill: "bg-warning-subtle", ink: "text-warning-ink", title: "text-warning-ink", Icon: TriangleAlertIcon },
  success: { fill: "bg-success-subtle", ink: "text-success-ink", title: "text-success-ink", Icon: CircleCheckIcon },
  destructive: {
    fill: "bg-[color-mix(in_oklab,var(--destructive)_9%,var(--background))]",
    ink: "text-destructive-ink",
    title: "text-destructive-ink",
    Icon: OctagonXIcon,
  },
} as const

type NoteKind = keyof typeof kinds

function Note({
  kind = "info",
  title,
  icon,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { kind?: NoteKind; title?: React.ReactNode; icon?: React.ReactNode }) {
  const k = kinds[kind]
  return (
    <div data-slot="note" data-kind={kind} className={cn("flex gap-3 rounded-2xl p-4 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-foreground", k.fill, className)} {...props}>
      <span className={cn("flex h-(--text-copy--line-height) shrink-0 items-center [&_svg]:size-5", k.ink)} aria-hidden="true">{icon ?? <k.Icon />}</span>
      <div className="flex min-w-0 flex-col gap-0.5">
        {title && <p className={cn("font-medium", k.title)}>{title}</p>}
        {children && <div className="[&_p]:m-0">{children}</div>}
      </div>
    </div>
  )
}

export { Note, type NoteKind }
