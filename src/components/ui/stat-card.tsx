"use client"

import * as React from "react"
import { cn } from "cn"
import { Line, LineChart, YAxis } from "recharts"

import { ArrowDownIcon, ArrowUpIcon } from "@/components/icons"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

// Stat Card: a Card with a label, one number in tabular figures, an optional
// change and an optional sparkline. Only the change takes a status colour:
// up is success and down is destructive, unless `good` says a fall is good
// (fewer errors, for example).

const sparkConfig = {
  value: { label: "Value", color: "var(--chart-3)" },
} satisfies ChartConfig

function StatCard({
  label,
  value,
  change,
  caption,
  sparkline,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "children"> & {
  label: string
  // Text, or a node such as a Rolling Counter.
  value: React.ReactNode
  change?: { value: string; direction: "up" | "down"; good?: "up" | "down" }
  caption?: string
  sparkline?: number[]
}) {
  const good = change ? (change.good ?? "up") === change.direction : false
  const Arrow = change?.direction === "down" ? ArrowDownIcon : ArrowUpIcon
  const points = React.useMemo(() => sparkline?.map((point, index) => ({ index, value: point })), [sparkline])

  return (
    <Card data-slot="stat-card" className={cn("w-64", className)} {...props}>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <p className="text-2xl font-medium tabular-nums">{value}</p>
        {(change || caption) && (
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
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
            <LineChart data={points} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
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

export { StatCard }
