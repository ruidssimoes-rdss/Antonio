"use client"

import * as React from "react"
import { cn } from "cn"
import * as RechartsPrimitive from "recharts"
import type { TooltipValueType } from "recharts"

import { Tooltip, TooltipContent } from "@/components/ui/tooltip"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const

const INITIAL_DIMENSION = { width: 320, height: 200 } as const
type TooltipNameType = number | string

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
>

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }

  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  initialDimension?: {
    width: number
    height: number
  }
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer
          initialDimension={initialDimension}
        >
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme ?? config.color
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      TooltipNameType
    >,
    "accessibilityLayer"
  >) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      !labelKey && typeof label === "string"
        ? (config[label]?.label ?? label)
        : itemConfig?.label

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      )
    }

    if (!value) {
      return null
    }

    return <div className={cn("font-medium", labelClassName)}>{value}</div>
  }, [
    label,
    labelFormatter,
    payload,
    hideLabel,
    labelClassName,
    config,
    labelKey,
  ])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== "dot"

  return (
    <div
      className={cn(
        "grid min-w-32 items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl shadow-antonio-990/10",
        className
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color ?? item.payload?.fill ?? item.color

            return (
              <div
                key={index}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            "shrink-0 rounded-xs border-(--color-border) bg-(--color-bg)",
                            {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            }
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center"
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label ?? item.name}
                        </span>
                      </div>
                      {item.value != null && (
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {typeof item.value === "number"
                            ? item.value.toLocaleString()
                            : String(item.value)}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={index}
              className={cn(
                "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
    </div>
  )
}

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === "string"
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config ? config[configLabelKey] : config[key]
}

// Whether a chart's bars and lines animate, for their isAnimationActive:
// never on the first draw (nothing moves on page load), then on each change
// of data (a new array), from the old values to the new. Reduced motion:
// never. The chart library remembers what it drew while still, so the first
// change animates from there rather than drawing in from nothing.
function useChartAnimation(data: unknown) {
  const reduced = useReducedMotion()
  const [drawn, setDrawn] = React.useState(data)
  const [changed, setChanged] = React.useState(false)
  if (drawn !== data) {
    setDrawn(data)
    setChanged(true)
  }
  return changed && !reduced
}

// Chart, type heatmap: a grid of squares, one ink at five steps (the text
// colour at 14, 32, 56 and 85 percent, the muted fill for nothing; Night
// lifts nothing to the track, since its muted is the app panel's own fill).
// Corners 2, 4 apart; the columns share the width. Row height is the
// square of the widest view (squareColumns, 52 weeks for a year), so a
// view with fewer columns (12 hours) keeps the same rows. Column labels sit
// over the column they start at, row labels on the left, both 12 quiet
// grey. A foot line: the total at the start, Fewer, the five steps, More
// at the end. Every square has a tooltip; to a screen reader the grid is
// one picture described by summary. Nothing moves on load. Below 768 only
// the last phoneColumns columns show.
const heatSteps = ["bg-muted dark:bg-track", "bg-foreground/14", "bg-foreground/32", "bg-foreground/56", "bg-foreground/85"]

function heatStep(value: number, max: number) {
  if (value <= 0 || max <= 0) return 0
  return Math.min(4, Math.max(1, Math.ceil((value / max) * 4)))
}

function ChartHeatmap({
  values,
  columnLabels,
  rowLabels,
  describe,
  summary,
  total,
  squareColumns,
  phoneColumns,
  fewer = "Fewer",
  more = "More",
  className,
}: {
  // values[row][column]
  values: number[][]
  columnLabels?: (string | undefined)[]
  rowLabels?: (string | undefined)[]
  // The tooltip of one square: "12 bookings on Tue 4 Mar".
  describe: (row: number, column: number, value: number) => string
  summary: string
  total?: React.ReactNode
  squareColumns?: number
  phoneColumns?: number
  fewer?: string
  more?: string
  className?: string
}) {
  const all = values[0]?.length ?? 0
  // Below 768 only the last phoneColumns show. The phone's columns and
  // square size are set in CSS beside the wide ones, so the server's markup
  // is already the phone's layout on a phone: nothing changes size once the
  // page's scripts run.
  const from = phoneColumns ? Math.max(0, all - phoneColumns) : 0
  const square = squareColumns ?? all
  const phoneSquare = phoneColumns ? Math.min(phoneColumns, squareColumns ?? all - from) : square
  const max = Math.max(0, ...values.flat())
  const [tip, setTip] = React.useState<{ element: HTMLElement; text: string } | null>(null)
  const columns = Array.from({ length: all }, (_, index) => index)
  const phoneHidden = (column: number) => column < from && "max-md:hidden"
  const grid = {
    gridTemplateColumns: "var(--heat-label) repeat(var(--heat-shown), minmax(0, 1fr))",
    "--heat-label": "2rem",
    "--heat-wide": all,
    "--heat-phone": all - from,
    "--heat-square-wide": square,
    "--heat-square-phone": phoneSquare,
    "--heat-cell": "calc((100cqw - var(--heat-label) - var(--heat-square) * 4px) / var(--heat-square))",
  } as React.CSSProperties

  return (
    <div data-slot="chart" data-type="heatmap" className={cn("flex flex-col gap-3 text-xs text-muted-foreground", className)}>
      <div className="@container w-full">
        <div
          role="img"
          aria-label={summary}
          className="grid gap-1 [--heat-shown:var(--heat-wide)] [--heat-square:var(--heat-square-wide)] max-md:[--heat-shown:var(--heat-phone)] max-md:[--heat-square:var(--heat-square-phone)]"
          style={grid}
          onPointerMove={(event) => {
            const cell = (event.target as HTMLElement).closest<HTMLElement>("[data-heat-cell]")
            if (!cell) return setTip(null)
            const row = Number(cell.dataset.row)
            const column = Number(cell.dataset.column)
            if (tip?.element !== cell) setTip({ element: cell, text: describe(row, column, values[row][column]) })
          }}
          onPointerLeave={() => setTip(null)}
        >
          {columnLabels && (
            <>
              <span aria-hidden="true" />
              {columns.map((column) => (
                <span key={column} aria-hidden="true" className={cn("h-4 overflow-visible leading-4 whitespace-nowrap", phoneHidden(column))}>
                  {columnLabels[column]}
                </span>
              ))}
            </>
          )}
          {values.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <span aria-hidden="true" className="flex h-(--heat-cell) items-center leading-4">
                {rowLabels?.[rowIndex]}
              </span>
              {columns.map((column) => (
                <span
                  key={column}
                  aria-hidden="true"
                  data-heat-cell=""
                  data-row={rowIndex}
                  data-column={column}
                  className={cn("h-(--heat-cell) rounded-xs", heatSteps[heatStep(row[column], max)], phoneHidden(column))}
                />
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span>{total}</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          {fewer}
          <span className="mx-1 flex gap-1">
            {heatSteps.map((step) => (
              <span key={step} className={cn("size-3 rounded-xs", step)} />
            ))}
          </span>
          {more}
        </span>
      </div>
      <Tooltip open={Boolean(tip)} onOpenChange={(open) => !open && setTip(null)}>
        <TooltipContent anchor={tip?.element}>{tip?.text}</TooltipContent>
      </Tooltip>
    </div>
  )
}

// Chart bar (Batch 37): a bar series whose corners read a radius token
// (--radius-xs, 2, on the top corners) instead of a number. highlight picks
// one bar by its place in the data: it is drawn in Primary and every other
// bar in the quiet grey (--quiet-foreground), so one day stands out. Put it
// in a BarChart inside ChartContainer, as the library's own Bar. Nothing
// moves on load.
const noStore = () => () => {}

function useRadiusToken(name: string) {
  return React.useSyncExternalStore(
    noStore,
    () => {
      const root = document.documentElement
      const raw = getComputedStyle(root).getPropertyValue(name).trim()
      const value = Number.parseFloat(raw)
      if (!Number.isFinite(value)) return 0
      return raw.endsWith("rem") ? value * Number.parseFloat(getComputedStyle(root).fontSize) : value
    },
    () => 0
  )
}

function ChartBar({
  highlight,
  radius = "--radius-xs",
  ...props
}: Omit<React.ComponentProps<typeof RechartsPrimitive.Bar>, "radius" | "ref" | "shape"> & {
  highlight?: number
  radius?: `--radius-${string}`
}) {
  const corner = useRadiusToken(radius)
  return (
    <RechartsPrimitive.Bar
      isAnimationActive={false}
      {...props}
      radius={[corner, corner, 0, 0]}
      shape={
        highlight === undefined
          ? undefined
          : (shape: React.ComponentProps<typeof RechartsPrimitive.Rectangle> & { index?: number }) => (
              <RechartsPrimitive.Rectangle
                {...shape}
                fill={shape.index === highlight ? "var(--primary)" : "var(--quiet-foreground)"}
              />
            )
      }
    />
  )
}

export {
  ChartContainer,
  ChartBar,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartHeatmap,
  useChartAnimation,
}
