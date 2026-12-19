"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Empty: a message where content would be, centred, with no box: the icon
// 20 in quiet grey, 20 below it the title (13 at 500 in the text colour), 8
// below that the description (13 quiet grey on the 16 line), at most 360
// wide, then 24 below the action. bordered draws the dashed 1px edge around
// it, where a drop target or a placeholder needs one.
// look "box" holds the message in a box like Sign in's
// fields: the icon (EmptyMedia) 20 above a 400 wide box (EmptyBox: no fill,
// the field border, corner 6, padding 16) with the title and, 12 under it,
// the line, both centred; 16 under the box the action (EmptyContent), the
// box's full width, with no padding of its own (the panel pads). Put the
// three straight in Empty, in that order.
// kind says which empty moment this is: first-run (nothing made yet),
// no-results (a search found nothing), filtered (filters hide every row),
// error, no-access or done (everything dealt with). It sets the colour of
// the tile (EmptyMedia variant tile): neutral for first run, grey for no
// results and filtered, red, amber and green for error, no access and done.
// size sets the scale: page (tile 48, title 16 on 24, a whole page or
// panel), card (tile 40, title 13, inside a card or a small panel) or inline
// (tile 24, one line, inside a table row, a list or a menu). Left out, Empty
// keeps the look it had. The title sits 4 above its line in page and card.
type EmptyKind = "first-run" | "no-results" | "filtered" | "error" | "no-access" | "done"
type EmptySize = "page" | "card" | "inline"

const EmptyContext = React.createContext<{ kind?: EmptyKind; size?: EmptySize }>({})

function Empty({
  className,
  bordered = false,
  look = "default",
  kind,
  size,
  ...props
}: React.ComponentProps<"div"> & { bordered?: boolean; look?: "default" | "box"; kind?: EmptyKind; size?: EmptySize }) {
  const context = React.useMemo(() => ({ kind, size }), [kind, size])
  return (
    <EmptyContext.Provider value={context}>
      <div
        data-slot="empty"
        data-look={look}
        data-kind={kind}
        data-size={size}
        className={cn(
          "group/empty flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-xl p-6 text-center text-balance",
          look === "box" && "gap-4 p-0",
          size === "page" && "gap-5",
          size === "card" && "gap-3 p-4",
          size === "inline" && "flex-none flex-row flex-wrap gap-2 p-0 text-left",
          bordered && "border border-dashed",
          className
        )}
        {...props}
      />
    </EmptyContext.Provider>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex max-w-90 flex-col items-center gap-2",
        "group-data-[size=card]/empty:max-w-80 group-data-[size=card]/empty:gap-1 group-data-[size=page]/empty:gap-1",
        "group-data-[size=inline]/empty:max-w-none group-data-[size=inline]/empty:flex-row group-data-[size=inline]/empty:flex-wrap group-data-[size=inline]/empty:gap-x-2 group-data-[size=inline]/empty:gap-y-1",
        className
      )}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center group-data-[look=box]/empty:mb-1 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "mb-3 bg-transparent text-muted-foreground [&_svg:not([class*='size-'])]:size-5",
        icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
        // The tile: the icon in its layered look (details at full, the solid
        // part washed in its own colour) on a fill in the kind's colour, no
        // edge. 40 with a 20 icon; 48 with 24 at size page, 24 with 14 at
        // size inline.
        tile: "mb-0 size-10 rounded-lg [&_svg:not([class*='size-'])]:size-5 [&_.i2]:opacity-100! [&_.if]:[fill:color-mix(in_oklch,currentColor_20%,transparent)]! group-data-[size=page]/empty:size-12 group-data-[size=page]/empty:rounded-xl group-data-[size=page]/empty:[&_svg:not([class*='size-'])]:size-6 group-data-[size=inline]/empty:size-6 group-data-[size=inline]/empty:rounded-md group-data-[size=inline]/empty:[&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// The tile's colours. tone on EmptyMedia wins over the one Empty's kind gives.
type EmptyTone = "neutral" | "quiet" | "destructive" | "warning" | "success"

const toneOfKind: Record<EmptyKind, EmptyTone> = {
  "first-run": "neutral",
  "no-results": "quiet",
  filtered: "quiet",
  error: "destructive",
  "no-access": "warning",
  done: "success",
}

const tileTones: Record<EmptyTone, string> = {
  neutral: "bg-muted text-foreground",
  quiet: "bg-muted text-muted-foreground",
  destructive: "bg-destructive/10 text-destructive-ink dark:bg-destructive/20",
  warning: "bg-warning/10 text-warning-ink dark:bg-warning/20",
  success: "bg-success/10 text-success-ink dark:bg-success/20",
}

function EmptyMedia({
  className,
  variant = "default",
  tone,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants> & { tone?: EmptyTone }) {
  const { kind } = React.useContext(EmptyContext)
  const ownTone = variant === "tile" ? (tone ?? (kind ? toneOfKind[kind] : "neutral")) : undefined
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      data-tone={ownTone}
      className={cn(emptyMediaVariants({ variant }), ownTone && tileTones[ownTone], className)}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "font-heading text-sm leading-4 font-medium text-foreground group-data-[size=card]/empty:leading-5 group-data-[size=inline]/empty:leading-5 group-data-[size=page]/empty:text-[length:var(--text-section)] group-data-[size=page]/empty:leading-(--text-section--line-height)",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm leading-4 text-muted-foreground group-data-[size]/empty:leading-5 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance group-data-[look=box]/empty:max-w-100 group-data-[look=box]/empty:items-stretch group-data-[size=page]/empty:mt-1 group-data-[size=card]/empty:mt-1 group-data-[size=inline]/empty:w-auto",
        className
      )}
      {...props}
    />
  )
}

// The box of look "box": the title and the line, 12 apart, centred.
function EmptyBox({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-box"
      className={cn("flex w-full max-w-100 flex-col items-center gap-3 rounded-md border border-input p-4 text-center", className)}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
  EmptyBox,
}
export type { EmptyKind, EmptySize, EmptyTone }
