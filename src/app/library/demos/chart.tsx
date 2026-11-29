"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChartAnimation,
  type ChartConfig,
} from "@/components/ui/chart"

import { Row } from "./row"

const lessonsData = [
  { month: "Jul", beginner: 184, improver: 62 },
  { month: "Aug", beginner: 241, improver: 95 },
  { month: "Sep", beginner: 207, improver: 113 },
  { month: "Oct", beginner: 146, improver: 71 },
  { month: "Nov", beginner: 88, improver: 42 },
]

const lessonsConfig = {
  beginner: { label: "Beginner", color: "var(--chart-1)" },
  improver: { label: "Improver", color: "var(--chart-2)" },
} satisfies ChartConfig

const bookingsData = [
  { month: "Jul", web: 141, ios: 105 },
  { month: "Aug", web: 188, ios: 148 },
  { month: "Sep", web: 172, ios: 148 },
  { month: "Oct", web: 119, ios: 98 },
  { month: "Nov", web: 69, ios: 61 },
]

const bookingsConfig = {
  web: { label: "Web", color: "var(--chart-3)" },
  ios: { label: "iOS", color: "var(--chart-5)" },
} satisfies ChartConfig

function ChartDemo() {
  const lessonsMove = useChartAnimation(lessonsData)
  const bookingsMove = useChartAnimation(bookingsData)
  return (
    <>
    <Row label="Bar, lessons booked per month">
      <ChartContainer config={lessonsConfig} className="h-64 w-full max-w-xl">
        <BarChart accessibilityLayer data={lessonsData}>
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
          <Bar dataKey="beginner" fill="var(--color-beginner)" radius={4} isAnimationActive={lessonsMove} />
          <Bar dataKey="improver" fill="var(--color-improver)" radius={4} isAnimationActive={lessonsMove} />
        </BarChart>
      </ChartContainer>
    </Row>
    <Row label="Line, bookings per platform">
      <ChartContainer config={bookingsConfig} className="h-64 w-full max-w-xl">
        <LineChart
          accessibilityLayer
          data={bookingsData}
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
            dataKey="web"
            type="monotone"
            stroke="var(--color-web)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={bookingsMove}
          />
          <Line
            dataKey="ios"
            type="monotone"
            stroke="var(--color-ios)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={bookingsMove}
          />
        </LineChart>
      </ChartContainer>
    </Row>
    </>
  )
}

export { ChartDemo }
