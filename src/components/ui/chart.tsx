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
          "flex aspect-[var(--chart-shape,16/9)] h-(--chart-height,auto) justify-center text-xs [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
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
        "grid min-w-32 items-start gap-1.5 rounded-lg bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-paper",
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
const heatSteps = ["bg-muted dark:bg-track", "bg-mark/14", "bg-mark/32", "bg-mark/56", "bg-mark/85"]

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
  // Each column label runs to the next one and ends in an ellipsis there, so
  // long labels never run into each other. A run that starts in the columns
  // a phone hides is split where the phone's columns begin.
  const starts = columns.filter((column) => columnLabels?.[column])
  const columnLabelRuns: { column: number; span: number; label?: string; phone: "both" | "hidden" | "only" }[] = []
  const firstStart = starts[0] ?? all
  if (columnLabels && firstStart > 0) {
    if (from > 0 && firstStart > from) {
      columnLabelRuns.push({ column: 0, span: from, phone: "hidden" })
      columnLabelRuns.push({ column: from, span: firstStart - from, phone: "both" })
    } else columnLabelRuns.push({ column: 0, span: firstStart, phone: from > 0 && firstStart <= from ? "hidden" : "both" })
  }
  starts.forEach((column, index) => {
    const end = starts[index + 1] ?? all
    const label = columnLabels?.[column]
    if (column < from && end > from) {
      columnLabelRuns.push({ column, span: end - column, label, phone: "hidden" })
      columnLabelRuns.push({ column: from, span: end - from, label, phone: "only" })
    } else columnLabelRuns.push({ column, span: end - column, label, phone: column < from ? "hidden" : "both" })
  })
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
              {columnLabelRuns.map(({ column, span, label, phone }) => (
                <span
                  key={`${column}-${phone}`}
                  aria-hidden="true"
                  style={{ gridColumn: `span ${span}` }}
                  className={cn("h-4 min-w-0 truncate leading-4", phone === "hidden" && "max-md:hidden", phone === "only" && "md:hidden")}
                >
                  {label}
                </span>
              ))}
            </>
          )}
          {values.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <span aria-hidden="true" className="flex h-(--heat-cell) min-w-0 items-center leading-4">
                <span className="min-w-0 truncate">{rowLabels?.[rowIndex]}</span>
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

// Chart, type matrix: one column per period
// (a week or a month), each a stack of small squares counted up from a
// zero line, one square a round step of the value (1, 2, 2.5 or 5 times a
// power of ten, the smallest that fits every column). A value below zero
// stacks down from the zero line, which shows only then. The chosen
// period's columns (selected) in the text colour at 85 percent, the rest
// at 32; a square not filled is the track; a column with no data is the
// muted fill, whole height. Where a column has room for more than one
// square across (twelve months on a wide chart) it is a block of squares,
// filled row by row. Where it has room for less than two (53 weeks), each
// column widens to fill its room, its squares at most 18 tall, so the chart
// always runs the card's full width. Squares 2 apart, corners 2. The axis on the left
// (top, middle and zero, 12 quiet grey, through formatValue) and the
// labels under the columns, each shown where it changes. A card on the
// popover surface rests on the column at rest (the last with data unless
// set) and follows the pointer, with a dashed line from the top of the
// grid to the column; to a screen reader the chart is one picture,
// described by summary and the card's column. Nothing moves on load.
type ChartMatrixColumn = {
  key: string
  // Under the column, shown where it differs from the column before.
  label?: string
  value: number | null
  selected?: boolean
  // The card: "Week of 2 Nov", "€4,210", and an optional quiet note.
  title: string
  amount: string
  note?: string
}

const matrixSteps = [1, 2, 2.5, 5]

function matrixStep(high: number, low: number, rows: number, across: number) {
  for (let power = 0; power < 12; power++) {
    for (const base of matrixSteps) {
      const step = base * 10 ** power
      const need = Math.ceil(high / (step * across)) + Math.ceil(low / (step * across))
      if (need <= rows) return step
    }
  }
  return 10 ** 12
}

function ChartMatrix({
  columns,
  summary,
  rest,
  formatValue = (value) => String(value),
  height = 240,
  className,
}: {
  columns: ChartMatrixColumn[]
  summary: string
  // The column the card rests on; the last with data unless set.
  rest?: number
  formatValue?: (value: number) => string
  height?: number
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)
  const [hovered, setHovered] = React.useState<number | null>(null)
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => setWidth(Math.round(element.getBoundingClientRect().width))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const left = 48
  const bottom = 24
  const count = Math.max(columns.length, 1)
  const room = Math.floor((width - left) / count)
  // A column wider than two 16px squares holds a block of them.
  const block = room >= 32
  const pitch = block ? 16 : Math.max(4, Math.min(20, room))
  const gap = 2
  const across = block ? Math.floor(room / pitch) - 1 : 1
  // A column one square across takes the whole of its room: its squares
  // stay 18 tall and widen to fill it, so the chart runs to the card's end.
  const columnPitch = block ? room : Math.max(4, room)
  const cell = pitch - gap
  const cellWidth = block ? cell : Math.max(cell, room - gap)
  const columnWidth = block ? across * pitch - gap : cellWidth
  const rows = Math.max(4, Math.floor((height - bottom) / pitch))
  const gridHeight = rows * pitch - gap
  const top = height - bottom - gridHeight
  const known = columns.map((column) => column.value).filter((value): value is number => value !== null)
  const high = Math.max(0, ...known)
  const low = Math.max(0, ...known.map((value) => -value))
  const step = matrixStep(high, low, rows, across)
  const down = Math.min(rows - 1, Math.ceil(low / (step * across)))
  const up = rows - down
  const filled = (value: number, capacity: number) =>
    value === 0 ? 0 : Math.min(capacity, Math.max(1, Math.round(Math.abs(value) / step)))

  const lastKnown = columns.reduce((found, column, index) => (column.value !== null ? index : found), columns.length - 1)
  const active = hovered ?? rest ?? lastKnown
  const item = columns[active]

  const squares = React.useMemo(() => {
    if (!width) return null
    return columns.map((column, index) => {
      const x = index * columnPitch
      const side = (column.value ?? 0) < 0 ? "down" : "up"
      const count = column.value === null ? 0 : filled(column.value, (side === "up" ? up : down) * across)
      const ink = column.selected ? "fill-mark/85" : "fill-mark/32"
      const cells: React.ReactNode[] = []
      for (const where of ["up", "down"] as const) {
        const total = (where === "up" ? up : down) * across
        for (let at = 0; at < total; at++) {
          const layer = Math.floor(at / across)
          const row = where === "up" ? up - 1 - layer : up + layer
          const fill = column.value === null ? "fill-muted" : where === side && at < count ? ink : "fill-track"
          cells.push(
            <rect key={`${where}${at}`} x={x + (at % across) * pitch} y={row * pitch} width={cellWidth} height={cell} rx={2} className={fill} />
          )
        }
      }
      return <g key={column.key}>{cells}</g>
    })
    // filled reads step, up, down and across, all in the list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, width, columnPitch, pitch, cell, cellWidth, up, down, across, step])

  const gridWidth = (count - 1) * columnPitch + columnWidth
  const columnX = left + active * columnPitch
  const columnMid = columnX + columnWidth / 2
  const filledAbove = item && item.value !== null && item.value > 0 ? Math.ceil(filled(item.value, up * across) / across) : 0
  const guide = !item || item.value === null ? gridHeight : Math.max(0, (up - filledAbove) * pitch - gap)
  const opensRight = active < columns.length / 2
  // A label where it changes, dropped when it would crowd the one before.
  const labelPlaces: { index: number; label: string }[] = []
  columns.forEach((column, index) => {
    if (!column.label || column.label === columns[index - 1]?.label) return
    const previous = labelPlaces[labelPlaces.length - 1]
    if (previous && (index - previous.index) * columnPitch < 28) return
    labelPlaces.push({ index, label: column.label })
  })
  // Top, middle, zero and, under zero, the bottom: each only with room for its line.
  const half = Math.floor(up / 2)
  const ticks = [
    { row: 0, label: formatValue(up * across * step) },
    ...(half * pitch >= 16 && (up - half) * pitch >= 16 ? [{ row: up - half, label: formatValue(half * across * step) }] : []),
    { row: up, label: formatValue(0) },
    ...(down * pitch >= 20 ? [{ row: up + down, label: formatValue(-down * across * step) }] : []),
  ]

  return (
    <div
      ref={ref}
      data-slot="chart"
      data-type="matrix"
      className={cn("relative w-full text-xs text-muted-foreground", className)}
      style={{ height }}
      onPointerLeave={() => setHovered(null)}
    >
      {width > 0 && item && (
        <>
          {ticks.map((tick) => (
            <span
              key={tick.row}
              aria-hidden="true"
              className="absolute left-0 leading-4 tabular-nums"
              style={{ top: Math.min(top + gridHeight - 16, top + tick.row * pitch - (tick.row === up ? 8 : 0)) }}
            >
              {tick.label}
            </span>
          ))}
          <svg
            role="img"
            aria-label={`${summary}. ${item.title}: ${item.amount}.${item.note ? ` ${item.note}.` : ""}`}
            className="absolute overflow-visible"
            style={{ left, top }}
            width={gridWidth}
            height={gridHeight}
          >
            {squares}
          </svg>
          {down > 0 && (
            <span aria-hidden="true" className="absolute h-px bg-border" style={{ left, top: top + up * pitch - gap / 2 - 0.5, width: gridWidth }} />
          )}
          {columns.map((column, index) => (
            <span
              key={column.key}
              aria-hidden="true"
              className="absolute"
              style={{ left: left + index * columnPitch, top, width: columnPitch, height: gridHeight }}
              onPointerEnter={() => setHovered(index)}
            />
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute border-l border-dashed border-muted-foreground/60"
            style={{ left: columnMid, top, height: guide }}
          />
          <div
            aria-hidden="true"
            data-slot="chart-matrix-card"
            className="pointer-events-none absolute z-10 flex flex-col gap-0.5 rounded-lg border border-popover-border bg-popover px-3 py-2 whitespace-nowrap text-popover-foreground shadow-paper"
            style={opensRight ? { left: columnX + columnWidth + 12, top } : { right: width - columnX + 12, top }}
          >
            <span className="text-muted-foreground">{item.title}</span>
            <span className={cn("text-sm tabular-nums", item.value === null ? "text-muted-foreground" : "font-medium")}>{item.amount}</span>
            {item.note && <span className="text-muted-foreground">{item.note}</span>}
          </div>
          {labelPlaces.map(({ index, label }) => (
            <span key={index} aria-hidden="true" className="absolute leading-4" style={{ left: left + index * columnPitch, top: top + gridHeight + 8 }}>
              {label}
            </span>
          ))}
        </>
      )}
    </div>
  )
}

// Chart bar: a bar series whose corners read a radius token
// (--radius-xs, 2, on the top corners) instead of a number. highlight picks
// a bar by its place in the data, or several (an array): they are drawn in
// Primary and every other bar in a pale quiet grey, so what
// the chart's title is about stands out. Put it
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

// A bar takes its series' colour from the chart's config unless given a fill.
// corners "none" (added for stacked bars): a segment under another in the
// same stack (stackId) keeps square corners, so only the top one is rounded.
function ChartBar({
  highlight,
  radius = "--radius-xs",
  corners = "top",
  ...props
}: Omit<React.ComponentProps<typeof RechartsPrimitive.Bar>, "radius" | "ref" | "shape"> & {
  highlight?: number | number[]
  radius?: `--radius-${string}`
  corners?: "top" | "none"
}) {
  const token = useRadiusToken(radius)
  const corner = corners === "none" ? 0 : token
  const lit = (index?: number) => (Array.isArray(highlight) ? index !== undefined && highlight.includes(index) : index === highlight)
  return (
    <RechartsPrimitive.Bar
      isAnimationActive={false}
      fill={typeof props.dataKey === "string" ? `var(--color-${props.dataKey})` : undefined}
      {...props}
      radius={[corner, corner, 0, 0]}
      shape={
        highlight === undefined
          ? undefined
          : (shape: React.ComponentProps<typeof RechartsPrimitive.Rectangle> & { index?: number }) => (
              <RechartsPrimitive.Rectangle
                {...shape}
                fill={lit(shape.index) ? "var(--primary)" : "var(--chart-quiet, color-mix(in oklab, var(--quiet-foreground) 45%, var(--background)))"}
              />
            )
      }
    />
  )
}

// Chart area: an area series for a total over time,
// a line on top in its series colour (1.5) over a flat fill of the same
// colour at 12 percent, so stacked areas (stackId) stay readable where they
// meet and gridlines show through. Monotone curve, no dots, but for a point
// with a gap on both sides, which has no line to show it; the active dot
// on hover is 6 in the series colour with a page coloured edge. Put it in an
// AreaChart inside ChartContainer, as the library's own Area. Nothing moves
// on load: pass useChartAnimation's answer to animate a data change.
// look says what the numbers are: fill (the default); line, the series alone
// at 2; quiet, what came before the part that matters, in the quiet grey;
// forecast, not happened yet, dashed; range, how far it may be off, a faint
// band with no line (its values are [low, high]).
type AreaLook = "fill" | "line" | "quiet" | "forecast" | "range"
const areaLooks: Record<AreaLook, (color: string) => { stroke?: string; strokeWidth?: number; strokeDasharray?: string; fill?: string; fillOpacity?: number; activeDot?: false }> = {
  fill: () => ({}),
  line: () => ({ strokeWidth: 2, fill: "none" }),
  quiet: () => ({ stroke: "var(--quiet-foreground)", fill: "none" }),
  forecast: () => ({ strokeDasharray: "3 4", fill: "none" }),
  range: (color) => ({ stroke: "none", fill: color, fillOpacity: 0.08, activeDot: false }),
}

type AreaDot = { cx?: number; cy?: number; index?: number; points?: readonly { y?: number | null }[] }

// A point with nothing on either side is a dot, or nobody would see it.
function lonePoint({ cx, cy, index = 0, points = [] }: AreaDot, color: string) {
  const drawn = (at: number) => points[at]?.y != null
  if (cx == null || cy == null || drawn(index - 1) || drawn(index + 1)) return <g key={index} />
  return <circle key={index} data-slot="chart-lone-point" cx={cx} cy={cy} r={3} fill={color} />
}

function ChartArea({
  dataKey,
  look = "fill",
  ...props
}: Omit<React.ComponentProps<typeof RechartsPrimitive.Area>, "ref"> & { dataKey: string; look?: AreaLook }) {
  const color = `var(--color-${dataKey})`
  return (
    <RechartsPrimitive.Area
      type="monotone"
      isAnimationActive={false}
      stroke={color}
      strokeWidth={1.5}
      fill={color}
      fillOpacity={0.12}
      dot={props.connectNulls ? false : (dot: AreaDot) => lonePoint(dot, color)}
      activeDot={{ r: 3, fill: color, stroke: "var(--background)", strokeWidth: 1.5 }}
      {...areaLooks[look](color)}
      {...props}
      dataKey={dataKey}
    />
  )
}

// Chart marker: something that happened, named where it did: a thin upright
// line at x with its name in the text colour and a line under it in the
// muted grey, at the top, on the side with room (side). Chart point: one
// value called out, a dot with its figure over it.
function MarkerWords({ viewBox, label, detail, side }: { viewBox?: { x?: number; y?: number }; label: string; detail?: string; side: "start" | "end" }) {
  const x = (viewBox?.x ?? 0) + (side === "end" ? 8 : -8)
  return (
    <text x={x} y={(viewBox?.y ?? 0) + 10} fontSize={12} textAnchor={side === "end" ? "start" : "end"}>
      <tspan fill="var(--foreground)" fontWeight={500}>
        {label}
      </tspan>
      {detail && (
        <tspan x={x} dy={16} fill="var(--muted-foreground)">
          {detail}
        </tspan>
      )}
    </text>
  )
}

function ChartMarker({
  label,
  detail,
  side = "end",
  ...props
}: Omit<React.ComponentProps<typeof RechartsPrimitive.ReferenceLine>, "ref" | "label"> & { label: string; detail?: string; side?: "start" | "end" }) {
  return <RechartsPrimitive.ReferenceLine stroke="var(--border)" {...props} label={<MarkerWords label={label} detail={detail} side={side} />} />
}

function ChartPoint({ label, ...props }: Omit<React.ComponentProps<typeof RechartsPrimitive.ReferenceDot>, "ref" | "label"> & { label?: string }) {
  return (
    <RechartsPrimitive.ReferenceDot
      r={4}
      fill="var(--foreground)"
      stroke="var(--background)"
      strokeWidth={2}
      {...props}
      label={label ? { value: label, position: "top", offset: 10, fill: "var(--foreground)", fontSize: 12, fontWeight: 500 } : undefined}
    />
  )
}

// Chart, type strip: a whole split into its parts
// on one bar, 8 tall, the parts 2 apart with corners 2 and the ends round;
// under it a legend row per part: its dot, its name, its amount and its
// share, in tabular figures. Pointing at a part (on the bar or its legend
// row) fades the others to 32 percent; a part's tooltip names it. Colours
// run ink to paper (--swatch-1 to --swatch-5, the same order in Day and
// Night) unless a part names its own token; keep it to five parts or fewer.
// Parts under half a percent still get a 2 sliver so they are not lost.
// To a screen reader the bar is one picture described by summary, and the
// legend is a plain list. A change of data slides the widths, 300 on the
// even curve; nothing moves on load.
type ChartStripPart = { key: string; label: string; value: number; token?: string }

const stripTokens = ["swatch-1", "swatch-2", "swatch-3", "swatch-4", "swatch-5"]

function ChartStrip({
  parts,
  formatValue = (value: number) => value.toLocaleString("en-GB"),
  summary,
  total,
  legend = true,
  className,
}: {
  parts: ChartStripPart[]
  formatValue?: (value: number) => string
  summary: string
  total?: React.ReactNode
  legend?: boolean
  className?: string
}) {
  const [active, setActive] = React.useState<string | null>(null)
  const sum = parts.reduce((acc, part) => acc + Math.max(0, part.value), 0)
  const share = (value: number) => (sum ? Math.max(0, value) / sum : 0)
  const percent = (value: number) => {
    const raw = share(value) * 100
    return raw > 0 && raw < 1 ? "<1%" : `${Math.round(raw)}%`
  }
  const tokenOf = (part: ChartStripPart, index: number) => part.token ?? stripTokens[index % stripTokens.length]
  return (
    <div data-slot="chart-strip" className={cn("flex w-full min-w-0 flex-col gap-3 text-sm", className)} onPointerLeave={() => setActive(null)}>
      {total && <div className="flex items-baseline justify-between gap-3 text-muted-foreground">{total}</div>}
      <div role="img" aria-label={summary} className="flex h-2 w-full min-w-0 gap-0.5">
        {parts.map((part, index) =>
          part.value > 0 ? (
            <span
              key={part.key}
              title={`${part.label}: ${formatValue(part.value)}, ${percent(part.value)}`}
              onPointerEnter={() => setActive(part.key)}
              className={cn(
                "h-full min-w-0.5 rounded-xs transition-[flex-grow,opacity] duration-move ease-even first:rounded-s-full last:rounded-e-full motion-reduce:transition-none",
                active && active !== part.key && "opacity-32"
              )}
              style={{ flexGrow: share(part.value), flexBasis: 0, background: `var(--${tokenOf(part, index)})` }}
            />
          ) : null
        )}
      </div>
      {legend && (
        <ul className="flex flex-col">
          {parts.map((part, index) => (
            <li
              key={part.key}
              onPointerEnter={() => setActive(part.key)}
              className={cn(
                "flex h-7 min-w-0 items-center gap-2 transition-opacity duration-quick motion-reduce:transition-none",
                active && active !== part.key && "opacity-32"
              )}
            >
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ background: `var(--${tokenOf(part, index)})` }} />
              <span className="min-w-0 flex-1 truncate text-foreground">{part.label}</span>
              <span className="shrink-0 text-foreground tabular-nums">{formatValue(part.value)}</span>
              <span className="w-10 shrink-0 text-end text-muted-foreground tabular-nums">{percent(part.value)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export {
  ChartContainer,
  ChartBar,
  ChartArea,
  ChartMarker,
  ChartPoint,
  ChartStrip,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartHeatmap,
  ChartMatrix,
  useChartAnimation,
}

export type { ChartMatrixColumn, ChartStripPart }
