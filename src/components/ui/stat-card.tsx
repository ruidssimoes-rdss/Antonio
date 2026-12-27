"use client"

import * as React from "react"
import { cn } from "cn"
import { useMergedRefs } from "@/components/ui/use-genie"
import { Line, LineChart, YAxis } from "recharts"

import { ArrowDownIcon, ArrowUpIcon } from "@/components/icons"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { useFluidHover } from "@/components/ui/use-fluid-hover"

// Stat Card: a Card with a label, one number in tabular figures, an optional
// change and an optional sparkline. Only the change takes a status colour:
// up is success and down is destructive, unless `good` says a fall is good
// (fewer errors, for example).
// look "tab": a metric tab in a row of them (StatCardTabs), no box of its
// own. The label quiet grey at the start of its top line and the change at
// the end, green when it is good and red when it is bad (good or bad, not up
// or down); the figure 16 at 500 under it, 4 apart, quiet grey until the tab
// is chosen. The chosen tab sits on the card surface with the raised edge
// (a hairline in Day, none in Night, where the fill alone shows it), a
// state, not a card. Give it a value.

const sparkConfig = {
  value: { label: "Value", color: "var(--chart-3)" },
} satisfies ChartConfig

type StatCardChange = { value: string; direction: "up" | "down"; good?: "up" | "down" }

// The row of metric tabs: one radio group. Arrow keys move and choose (Home
// and End too), the chosen tab takes Tab focus; one surface glides to the
// chosen tab, 300 on the even curve; reduced motion: it jumps. Six equal
// columns 8 apart; below 768 the row scrolls sideways, snapping to tabs,
// 4 above and below (given back by the margin) so a focus ring is not cut.
// The row hangs 16 out on both sides (the tab's own padding), so the words
// of the first tab sit on the page's edge, not the tab's.
const StatCardTabsContext = React.createContext<{ value: string; choose: (value: string) => void } | null>(null)

function StatCardTabs({
  value,
  onValueChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & { value: string; onValueChange: (value: string) => void }) {
  const glide = useFluidHover<HTMLDivElement>({
    follow: "[aria-checked=true]",
    duration: "var(--duration-move)",
    mark: "selected",
  })
  const choose = React.useCallback((next: string) => onValueChange(next), [onValueChange])
  // Below 768, while more tabs sit past the right edge, a fade says so.
  const row = React.useRef<HTMLDivElement>(null)
  const ref = useMergedRefs(glide, row)
  const [more, setMore] = React.useState(false)
  React.useEffect(() => {
    const element = row.current
    if (!element) return
    const measure = () => setMore(element.scrollLeft + element.clientWidth < element.scrollWidth - 1)
    measure()
    element.addEventListener("scroll", measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      element.removeEventListener("scroll", measure)
      observer.disconnect()
    }
  }, [])
  return (
    <StatCardTabsContext.Provider value={{ value, choose }}>
      <div data-slot="stat-card-tabs-frame" className="relative min-w-0">
      <div
        ref={ref}
        role="radiogroup"
        data-slot="stat-card-tabs"
        onKeyDown={(event) => {
          const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"]
          if (!keys.includes(event.key)) return
          const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=radio]")]
          const at = tabs.findIndex((tab) => tab.getAttribute("aria-checked") === "true")
          const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1
          const next =
            event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (at + step + tabs.length) % tabs.length
          event.preventDefault()
          tabs[next]?.focus()
          tabs[next]?.click()
          // Below 768 the row scrolls: bring the chosen tab into view.
          tabs[next]?.scrollIntoView({ inline: "nearest", block: "nearest" })
        }}
        className={cn(
          "relative -mx-4 -my-1 flex snap-x snap-mandatory gap-2 overflow-x-auto py-1 [scrollbar-width:none] md:my-0 md:py-0 md:grid md:snap-none md:grid-flow-col md:auto-cols-fr md:overflow-visible md:p-0",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          data-fluid-mark="selected"
          className="pointer-events-none absolute top-0 left-0 rounded-md border border-(--keep-edge,var(--raised-edge)) bg-card opacity-0"
        />
        {children}
      </div>
      {more && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-sheet to-transparent md:hidden"
        />
      )}
      </div>
    </StatCardTabsContext.Provider>
  )
}

// The change's words for a screen reader: "up 12 percent, good".
function changeWords(change: StatCardChange, good: boolean) {
  const amount = change.value.replace(/^[+-]/, "").replace("%", " percent")
  return `${change.direction} ${amount}, ${good ? "good" : "bad"}`
}

function StatCardTab({
  label,
  value,
  tabValue,
  change,
  className,
}: {
  label: string
  value: React.ReactNode
  tabValue: string
  change?: StatCardChange
  className?: string
}) {
  const tabs = React.useContext(StatCardTabsContext)
  const chosen = tabs?.value === tabValue
  const good = change ? (change.good ?? "up") === change.direction : false
  return (
    <button
      type="button"
      role="radio"
      aria-checked={chosen}
      tabIndex={chosen ? 0 : -1}
      data-slot="stat-card"
      data-look="tab"
      onClick={() => tabs?.choose(tabValue)}
      className={cn(
        "group/stat-tab relative flex min-w-36 shrink-0 snap-start flex-col gap-1 rounded-md px-4 py-3 text-left text-sm md:min-w-0",
        // Until the row's script places its surface, the chosen tab draws the same
        // surface itself, so the first paint already shows the choice.
        "in-[[data-slot=stat-card-tabs]:not([data-fluid])]:aria-checked:bg-card in-[[data-slot=stat-card-tabs]:not([data-fluid])]:aria-checked:ring-1 in-[[data-slot=stat-card-tabs]:not([data-fluid])]:aria-checked:ring-(--keep-edge,var(--raised-edge)) in-[[data-slot=stat-card-tabs]:not([data-fluid])]:aria-checked:ring-inset",
        className
      )}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="min-w-0 wrap-break-word text-muted-foreground">{label}</span>
        {change && (
          <span className={cn("shrink-0 tabular-nums", good ? "text-success-ink" : "text-destructive-ink")}>
            <span aria-hidden="true">
              {change.direction === "up" ? "+" : "-"}
              {change.value.replace(/^[+-]/, "")}
            </span>
            <span className="sr-only">{changeWords(change, good)}</span>
          </span>
        )}
      </span>
      <span className="text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) weight-display text-foreground tabular-nums">
        {value}
      </span>
    </button>
  )
}

function StatCard({
  label,
  value,
  change,
  caption,
  sparkline,
  look = "card",
  tabValue,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "children" | "look"> & {
  label: string
  // Text, or a node such as a Rolling Counter.
  value: React.ReactNode
  change?: StatCardChange
  caption?: string
  sparkline?: number[]
  // card, the default, or tab, inside StatCardTabs (with tabValue).
  look?: "card" | "tab"
  tabValue?: string
}) {
  if (look === "tab")
    return <StatCardTab label={label} value={value} tabValue={tabValue ?? label} change={change} className={className} />
  return <StatCardBox label={label} value={value} change={change} caption={caption} sparkline={sparkline} className={className} {...props} />
}

function StatCardBox({
  label,
  value,
  change,
  caption,
  sparkline,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "children" | "look"> & {
  label: string
  value: React.ReactNode
  change?: StatCardChange
  caption?: string
  sparkline?: number[]
}) {
  const good = change ? (change.good ?? "up") === change.direction : false
  const Arrow = change?.direction === "down" ? ArrowDownIcon : ArrowUpIcon
  const points = React.useMemo(() => sparkline?.map((point, index) => ({ index, value: point })), [sparkline])

  return (
    <Card data-slot="stat-card" className={cn("w-64 border-t-0 pt-(--stat-top,var(--card-spacing))", className)} {...props}>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <p className="text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) weight-display tabular-nums">{value}</p>
        {(change || caption) && (
          <p className="flex items-center gap-1.5 text-muted-foreground">
            {change && (
              <span className={cn("inline-flex items-center gap-0.5 tabular-nums", good ? "text-success" : "text-destructive")}>
                <Arrow className="size-3.5" />
                <span className="sr-only">{change.direction === "up" ? "Up" : "Down"}</span>
                {change.value}
              </span>
            )}
            {caption}
          </p>
        )}
        {points && (
          <ChartContainer config={sparkConfig} className="mt-2 aspect-auto h-10 w-full" aria-hidden="true">
            <LineChart data={points} margin={{ top: 2, right: 2, bottom: 2, left: 2 }} accessibilityLayer={false}>
              <YAxis hide domain={["dataMin", "dataMax"]} />
              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--color-value)"
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}

export { StatCard, StatCardTabs }
