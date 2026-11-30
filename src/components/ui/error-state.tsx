import * as React from "react"
import { cn } from "cn"

import { Empty, EmptyBox, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

// Error State: Empty's sibling, with the same layout, for when content could
// not load or does not exist. Panel fills the space of the part that failed;
// page fills a whole page with a larger title. The media icon takes the
// destructive tone for a failure, or stays neutral for not found.
// look "box", as Empty's: the plain icon (ErrorStateMedia variant plain) 20
// above the box (ErrorStateBox) with the title and the line, the action
// (ErrorStateContent) 16 under it at the box's width.

function ErrorState({
  size = "panel",
  className,
  ...props
}: React.ComponentProps<typeof Empty> & { size?: "panel" | "page" }) {
  return (
    <Empty
      data-slot="error-state"
      data-size={size}
      className={cn("group/error-state", size === "page" && "min-h-80 gap-5 p-10", className)}
      {...props}
    />
  )
}

const ErrorStateHeader = EmptyHeader

// variant "plain" drops the tile: the icon alone at 20, as Empty's, in the
// red ink for a failure.
function ErrorStateMedia({
  tone = "destructive",
  variant = "icon",
  className,
  ...props
}: React.ComponentProps<"div"> & { tone?: "destructive" | "neutral"; variant?: "icon" | "plain" }) {
  if (variant === "plain")
    return (
      <EmptyMedia
        data-tone={tone}
        className={cn(tone === "destructive" && "text-destructive-ink", className)}
        {...props}
      />
    )
  return (
    <EmptyMedia
      variant="icon"
      data-tone={tone}
      className={cn(
        tone === "destructive" && "bg-destructive/10 text-destructive-ink dark:bg-destructive/20",
        "group-data-[size=page]/error-state:size-10 group-data-[size=page]/error-state:[&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

function ErrorStateTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <EmptyTitle
      role="heading"
      aria-level={2}
      className={cn("group-data-[size=page]/error-state:text-xl", className)}
      {...props}
    />
  )
}

const ErrorStateDescription = EmptyDescription
const ErrorStateContent = EmptyContent
const ErrorStateBox = EmptyBox

// A small muted code above the title, like 404 or 503.
function ErrorStateCode({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="error-state-code" className={cn("text-xs text-muted-foreground tabular-nums", className)} {...props} />
}

export {
  ErrorState,
  ErrorStateHeader,
  ErrorStateMedia,
  ErrorStateTitle,
  ErrorStateDescription,
  ErrorStateContent,
  ErrorStateCode,
  ErrorStateBox,
}
