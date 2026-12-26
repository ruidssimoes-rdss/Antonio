import * as React from "react"
import { cn } from "cn"

// Split Layout: two cards side by side that fill the app panel (App Shell
// contentAlign "fill"), with an optional bar card pinned under them. The
// numbers are Paged Reader's spread: cards radius 6 with a 1px border, 12
// apart, 12 in from the panel's edge, on the faint brand ground with its
// grain (or on the panel itself with ground "plain"). The foot is a 44 tall
// bar card 12 under the cards, as wide as both, like the reader's folio.
// From a 1000 panel (stackBelow, or 896 or 768) the cards share the row (ratio, 1:1 by default) and fill
// its height, each scrolling on its own when its content is taller. Below,
// they stack in one column that scrolls, the foot still pinned;
// stackOrder "end-first" puts the end card on top. Each card centres its
// content both ways (align "center") or starts it at the top, inside 24 of
// room (48 once the card is 512 wide), or none (inset "none") for a picture
// that runs to the card's edge. Without end, one card fills the row.

type SplitLayoutRatio = "1:1" | "2:1" | "1:2" | "3:2" | "2:3"
type SplitLayoutAlign = "top" | "center"
type SplitLayoutInset = "default" | "none"
type SplitLayoutSide = "start" | "end"
// One value for both cards, or one per card.
type PerSide<T> = T | Partial<Record<SplitLayoutSide, T>>

// The row's columns once the cards sit side by side (a 1000 panel). Spelled
// out so the classes are found at build.
// Where the cards stop stacking: a 1000 panel by default (@split), or 896
// (@4xl) or 768 (@3xl) for content that sits well in narrower cards. Each
// threshold's classes in full, so they are found at build.
type SplitLayoutStackBelow = 1000 | 896 | 768
const sideBySide: Record<SplitLayoutStackBelow, { row: string; cols: Record<SplitLayoutRatio, string>; first: string; second: string }> = {
  1000: {
    row: "@split/split-layout:grid-rows-[minmax(0,1fr)] @split/split-layout:content-stretch @split/split-layout:overflow-visible",
    cols: {
      "1:1": "@split/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
      "2:1": "@split/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
      "1:2": "@split/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
      "3:2": "@split/split-layout:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
      "2:3": "@split/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
    },
    first: "@split/split-layout:*:order-1",
    second: "@split/split-layout:*:order-2",
  },
  896: {
    row: "@4xl/split-layout:grid-rows-[minmax(0,1fr)] @4xl/split-layout:content-stretch @4xl/split-layout:overflow-visible",
    cols: {
      "1:1": "@4xl/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
      "2:1": "@4xl/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
      "1:2": "@4xl/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
      "3:2": "@4xl/split-layout:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
      "2:3": "@4xl/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
    },
    first: "@4xl/split-layout:*:order-1",
    second: "@4xl/split-layout:*:order-2",
  },
  768: {
    row: "@3xl/split-layout:grid-rows-[minmax(0,1fr)] @3xl/split-layout:content-stretch @3xl/split-layout:overflow-visible",
    cols: {
      "1:1": "@3xl/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
      "2:1": "@3xl/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
      "1:2": "@3xl/split-layout:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
      "3:2": "@3xl/split-layout:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
      "2:3": "@3xl/split-layout:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
    },
    first: "@3xl/split-layout:*:order-1",
    second: "@3xl/split-layout:*:order-2",
  },
}

function sideValue<T>(value: PerSide<T> | undefined, side: SplitLayoutSide, fallback: T): T {
  if (value === undefined) return fallback
  if (typeof value === "object" && value !== null && ("start" in value || "end" in value)) {
    return (value as Partial<Record<SplitLayoutSide, T>>)[side] ?? fallback
  }
  return value as T
}

function SplitLayoutCard({
  side,
  align,
  inset,
  label,
  children,
}: {
  side: SplitLayoutSide
  align: SplitLayoutAlign
  inset: SplitLayoutInset
  label?: string
  children: React.ReactNode
}) {
  return (
    <section
      data-slot="split-layout-card"
      data-surface="panel"
      data-side={side}
      data-align={align}
      aria-label={label}
      className={cn(
        "@container/split-card relative flex min-h-0 min-w-0 flex-col overflow-y-auto rounded-lg border border-(--raised-edge) bg-card",
        inset === "default" && "p-6 @lg/split-card:p-12"
      )}
    >
      {align === "center" ? <div className="m-auto flex max-w-full min-w-0 flex-col items-center">{children}</div> : children}
    </section>
  )
}

function SplitLayout({
  start,
  end,
  foot,
  ratio = "1:1",
  align,
  inset,
  stackOrder = "start-first",
  stackBelow = 1000,
  ground = "brand",
  labels,
  footLabel,
  className,
}: {
  // The two cards' content: start is the left card (or the first stacked).
  // Without end, start takes the whole row (a view that swaps one card for
  // the two keeps the same frame and foot).
  start: React.ReactNode
  end?: React.ReactNode
  // A 44 tall bar card pinned under the cards: a level, a count, a next step.
  foot?: React.ReactNode
  // The cards' widths once side by side.
  ratio?: SplitLayoutRatio
  // "top" (default) starts a card's content at its top; "center" centres it both ways.
  align?: PerSide<SplitLayoutAlign>
  // "default" gives a card 24 of room inside (48 once it is 512 wide); "none" none.
  inset?: PerSide<SplitLayoutInset>
  // Below a 1000 panel the cards stack; "end-first" puts the end card on top.
  stackOrder?: "start-first" | "end-first"
  // The panel width below which the cards stack: 1000 (default), 896 or 768.
  stackBelow?: SplitLayoutStackBelow
  // "brand": the faint brand ground with grain, as Paged Reader. "plain": the panel's own.
  ground?: "brand" | "plain"
  // Each card is a region; name them for screen readers.
  labels?: Partial<Record<SplitLayoutSide, string>>
  // The foot is a landmark when named.
  footLabel?: string
  className?: string
}) {
  const card = (side: SplitLayoutSide, content: React.ReactNode) => (
    <SplitLayoutCard side={side} align={sideValue(align, side, "top")} inset={sideValue(inset, side, "default")} label={labels?.[side]}>
      {content}
    </SplitLayoutCard>
  )
  return (
    <div data-slot="split-layout" data-ground={ground} className={cn("@container/split-layout flex h-full min-h-0 w-full flex-1 flex-col", className)}>
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-3 p-3",
          ground === "brand" && "bg-(--corner-fold-backdrop) bg-(image:--grain) [--corner-fold-backdrop:color-mix(in_oklab,var(--primary)_5%,var(--sheet))]"
        )}
      >
        <div
          className={cn(
            "-m-1 grid min-h-0 flex-1 auto-rows-max content-start gap-3 overflow-y-auto p-1",
            sideBySide[stackBelow].row,
            end !== undefined && sideBySide[stackBelow].cols[ratio]
          )}
        >
          {end === undefined ? (
            card("start", start)
          ) : stackOrder === "end-first" ? (
            <>
              <div className={cn("contents *:order-2", sideBySide[stackBelow].first)}>{card("start", start)}</div>
              <div className={cn("contents *:order-1", sideBySide[stackBelow].second)}>{card("end", end)}</div>
            </>
          ) : (
            <>
              {card("start", start)}
              {card("end", end)}
            </>
          )}
        </div>
        {foot && (
          <div
            data-slot="split-layout-foot"
            role={footLabel ? "region" : undefined}
            aria-label={footLabel}
            className="flex min-h-11 shrink-0 items-center gap-3 rounded-lg border border-(--raised-edge) bg-card px-4"
          >
            {foot}
          </div>
        )}
      </div>
    </div>
  )
}

export { SplitLayout }
export type { SplitLayoutRatio, SplitLayoutAlign, SplitLayoutInset, SplitLayoutStackBelow }
