"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"

import * as React from "react"

import {
  ChartBar,
  ChartContainer,
  ChartHeatmap,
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

// A year of bookings by week, and the same by weekday and hour: busier in
// summer and at weekends, mornings and late afternoons.
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const hourNames = Array.from({ length: 12 }, (_, index) => `${String(8 + index).padStart(2, "0")}:00`)
const start = Date.UTC(2025, 11, 1)
const dayOf = (row: number, column: number) => new Date(start + (column * 7 + row) * 86400000)
const year = days.map((_, row) =>
  Array.from({ length: 52 }, (_, column) => {
    const month = dayOf(row, column).getUTCMonth()
    const season = [1, 1, 2, 2, 3, 4, 6, 6, 4, 3, 2, 1][month]
    return (season * (row >= 5 ? 2 : 1) + ((row * 3 + column * 7) % 5)) % 14
  })
)
const byHour = days.map((_, row) => hourNames.map((_, column) => [3, 8, 9, 6, 2, 1, 2, 4, 6, 7, 5, 2][column] * (row >= 5 ? 3 : 2)))
const yearLabels = Array.from({ length: 52 }, (_, column) => {
  const month = dayOf(0, column).getUTCMonth()
  return column === 0 || dayOf(0, column - 1).getUTCMonth() !== month ? monthNames[month] : undefined
})
const dayName = (date: Date) => `${days[(date.getUTCDay() + 6) % 7]} ${date.getUTCDate()} ${monthNames[date.getUTCMonth()]}`
const bookings = (value: number) => `${value} ${value === 1 ? "booking" : "bookings"}`

// November's takings by day; Sat 28 Nov (the 28th, place 27) is highlighted.
const revenueData = [640, 330, 260, 300, 280, 320, 760, 640, 270, 290, 305, 275, 315, 760, 640, 265, 295, 285, 300, 280, 760, 640, 290, 310, 270, 290, 290, 890, 640, 290].map(
  (revenue, index) => ({ day: index + 1, revenue })
)
const revenueConfig = { revenue: { label: "Revenue" } } satisfies ChartConfig

function ChartDemo() {
  const lessonsMove = useChartAnimation(lessonsData)
  const bookingsMove = useChartAnimation(bookingsData)
  const yearTotal = year.flat().reduce((a, b) => a + b, 0)
  return (
    <>
    <Row label="Heatmap, a year by week">
      <ChartHeatmap
        className="w-3xl max-w-full"
        values={year}
        columnLabels={yearLabels}
        rowLabels={["Mon", undefined, "Wed", undefined, "Fri", undefined, undefined]}
        squareColumns={52}
        phoneColumns={13}
        describe={(row, column, value) => `${bookings(value)} on ${dayName(dayOf(row, column))}`}
        summary={`Bookings by week across the last 12 months: ${yearTotal.toLocaleString("en-GB")} in all, busiest in summer and at weekends.`}
        total={`${yearTotal.toLocaleString("en-GB")} bookings in the last year`}
      />
    </Row>
    <Row label="Heatmap, by weekday and hour">
      <ChartHeatmap
        className="w-3xl max-w-full"
        values={byHour}
        columnLabels={hourNames}
        rowLabels={["Mon", undefined, "Wed", undefined, "Fri", undefined, undefined]}
        squareColumns={52}
        describe={(row, column, value) => `${bookings(value)} on ${days[row]} at ${hourNames[column]}`}
        summary="Bookings by weekday and hour: mornings and late afternoons, most at weekends."
        total="Every lesson in the last year, by its start"
      />
    </Row>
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
    <Row label="Bar, one day highlighted" id="bar-highlight">
      <ChartContainer config={revenueConfig} className="h-32 w-full max-w-sm">
        <BarChart accessibilityLayer data={revenueData} margin={{ left: 20, right: 20 }}>
          <XAxis dataKey="day" ticks={[1, 15, 30]} interval={0} tickLine={false} axisLine={false} tickFormatter={(day: number) => `${day} Nov`} />
          <ChartBar dataKey="revenue" highlight={27} />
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
