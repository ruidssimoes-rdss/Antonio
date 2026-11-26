"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import { Row } from "./row"

const piecesData = [
  { month: "Jul", built: 6, tweaked: 2 },
  { month: "Aug", built: 11, tweaked: 4 },
  { month: "Sep", built: 9, tweaked: 7 },
  { month: "Oct", built: 14, tweaked: 5 },
  { month: "Nov", built: 23, tweaked: 9 },
]

const piecesConfig = {
  built: { label: "Built", color: "var(--chart-1)" },
  tweaked: { label: "Tweaked", color: "var(--chart-2)" },
} satisfies ChartConfig

const tokensData = [
  { month: "Jul", day: 12, night: 8 },
  { month: "Aug", day: 28, night: 19 },
  { month: "Sep", day: 41, night: 33 },
  { month: "Oct", day: 52, night: 47 },
  { month: "Nov", day: 64, night: 64 },
]

const tokensConfig = {
  day: { label: "Day tokens", color: "var(--chart-3)" },
  night: { label: "Night tokens", color: "var(--chart-5)" },
} satisfies ChartConfig

function ChartDemo() {
  return (
    <>
    <Row label="Bar, pieces built per month">
      <ChartContainer config={piecesConfig} className="h-64 w-full max-w-xl">
        <BarChart accessibilityLayer data={piecesData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dashed" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="built" fill="var(--color-built)" radius={4} />
          <Bar dataKey="tweaked" fill="var(--color-tweaked)" radius={4} />
        </BarChart>
      </ChartContainer>
    </Row>
    <Row label="Line, tokens per mode">
      <ChartContainer config={tokensConfig} className="h-64 w-full max-w-xl">
        <LineChart
          accessibilityLayer
          data={tokensData}
          margin={{ left: 12, right: 12 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            dataKey="day"
            type="monotone"
            stroke="var(--color-day)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            dataKey="night"
            type="monotone"
            stroke="var(--color-night)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
    </Row>
    </>
  )
}

export { ChartDemo }
