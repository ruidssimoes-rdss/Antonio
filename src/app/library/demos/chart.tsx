"use client"

import { AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import * as React from "react"

import {
  ChartArea,
  ChartMarker,
  ChartPoint,
  ChartBar,
  ChartContainer,
  ChartStrip,
  ChartHeatmap,
  ChartMatrix,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChartAnimation,
  type ChartConfig,
  type ChartMatrixColumn,
  type ChartStripPart,
} from "@/components/ui/chart"

import { PeopleChartExample, ReturnChartExample } from "./relatives"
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

// Maré's lesson takings, a column a week from December 2025 to November
// 2026, summer the busiest; November is the chosen period. The week of
// 3 Aug has no data (the app was down for the move), and a week of
// refunds in January dips under zero.
const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const compactEuro = (value: number) =>
  Math.abs(value) >= 1000 ? `${value < 0 ? "-" : ""}€${Math.round(Math.abs(value) / 100) / 10}k` : euro.format(value)

const weekColumns: ChartMatrixColumn[] = Array.from({ length: 52 }, (_, index) => {
  const day = new Date(2025, 11, 1 + index * 7)
  const month = day.getMonth()
  const season = Math.sin(((month + 0.5 - 1.5) / 12) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5
  const value =
    day.getMonth() === 7 && day.getDate() <= 7 ? null : month === 0 && day.getDate() > 7 && day.getDate() <= 14 ? -620 : Math.round((900 + season * 3800 + ((index * 37) % 11) * 90) / 10) * 10
  const title = `Week of ${day.getDate()} ${monthNames[month]}`
  return {
    key: day.toISOString().slice(0, 10),
    label: monthNames[month],
    value,
    selected: month === 10 && day.getFullYear() === 2026,
    title,
    amount: value === null ? "No data" : euro.format(value),
    note: value !== null && value < 0 ? "Refunds after the storm" : undefined,
  }
})

const monthColumns: ChartMatrixColumn[] = [3200, 4100, 6900, 9800, 14200, 19800, 24600, 26100, 18400, 9900, -1400, 5600].map((value, index) => ({
  key: `m${index}`,
  label: monthNames[(index + 11) % 12],
  value,
  selected: index === 11,
  title: `${monthNames[(index + 11) % 12]} ${index === 0 ? 2025 : 2026}`,
  amount: euro.format(value),
  note: value < 0 ? "Board fleet renewed" : undefined,
}))

// Bookings by week for the last 12 weeks, web and iOS stacked.
const weeklyData = [
  { week: "14 Sep", web: 58, ios: 41 },
  { week: "21 Sep", web: 52, ios: 44 },
  { week: "28 Sep", web: 47, ios: 39 },
  { week: "5 Oct", web: 40, ios: 36 },
  { week: "12 Oct", web: 36, ios: 31 },
  { week: "19 Oct", web: 31, ios: 30 },
  { week: "26 Oct", web: 24, ios: 22 },
  { week: "2 Nov", web: 20, ios: 19 },
  { week: "9 Nov", web: 17, ios: 18 },
  { week: "16 Nov", web: 16, ios: 15 },
  { week: "23 Nov", web: 18, ios: 17 },
  { week: "30 Nov", web: 21, ios: 19 },
]

// Takings by month, lessons, board hire and shop stacked.
const takingsData = [
  { month: "Jun", lessons: 14.2, hire: 3.1, shop: 1.2 },
  { month: "Jul", lessons: 19.8, hire: 4.6, shop: 1.9 },
  { month: "Aug", lessons: 24.6, hire: 5.2, shop: 2.4 },
  { month: "Sep", lessons: 18.4, hire: 3.9, shop: 1.6 },
  { month: "Oct", lessons: 9.9, hire: 2.1, shop: 0.9 },
  { month: "Nov", lessons: 5.6, hire: 1.2, shop: 0.7 },
]

const takingsConfig = {
  lessons: { label: "Lessons", color: "var(--chart-5)" },
  hire: { label: "Board hire", color: "var(--chart-1)" },
  shop: { label: "Shop", color: "var(--chart-7)" },
} satisfies ChartConfig

// Where November's 412 bookings came from.
const sources: ChartStripPart[] = [
  { key: "app", label: "Maré app", value: 198 },
  { key: "web", label: "Website", value: 121 },
  { key: "desk", label: "Front desk", value: 54 },
  { key: "partners", label: "Hotels and hostels", value: 36 },
  { key: "phone", label: "Phone", value: 3 },
]

// Seats in Saturday's slots: taken, held for weather, free.
const seats: ChartStripPart[] = [
  { key: "taken", label: "Taken", value: 38 },
  { key: "held", label: "Held for weather", value: 9, token: "cobalt" },
  { key: "free", label: "Free", value: 17, token: "track" },
]

// Bookings a week from July, what came before the new school quiet, what is
// expected dashed inside its range.
const story = [18, 19, 21, 24, 26, 27, 25, 24, 22, 21, 17, 16, 17, 18, 22, 27, 30, 33, 34, 36, 35, 36, 38]
const storyMonths: Record<number, string> = { 0: "Jul", 4: "Aug", 9: "Sep", 13: "Oct", 17: "Nov", 22: "Dec", 26: "Jan" }
const storyData = Array.from({ length: 27 }, (_, week) => ({
  week,
  before: week <= 13 ? story[week] : undefined,
  bookings: week >= 13 && week <= 22 ? story[week] : undefined,
  expected: week >= 22 ? 38 + (week - 22) * 1.2 : undefined,
  range: week >= 22 ? [38 - (week - 22) * 0.8, 38 + (week - 22) * 3] : undefined,
}))
const storyConfig = {
  before: { label: "Before", color: "var(--quiet-foreground)" },
  bookings: { label: "Bookings", color: "var(--foreground)" },
  expected: { label: "Expected", color: "var(--foreground)" },
  range: { label: "Range", color: "var(--foreground)" },
} satisfies ChartConfig

function ChartDemo() {
  const lessonsMove = useChartAnimation(lessonsData)
  const bookingsMove = useChartAnimation(bookingsData)
  const yearTotal = year.flat().reduce((a, b) => a + b, 0)
  return (
    <>
    <Row label="Area, what happened and what is next">
      <div className="flex w-3xl max-w-full flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="text-page-title">38 bookings this week</p>
          <p className="text-sm text-muted-foreground">Twice as many as before the school in Ericeira opened.</p>
        </div>
        <ChartContainer config={storyConfig} className="aspect-auto h-72 w-full" aria-label="Bookings a week: 18 when the school in Ericeira opened in October, 38 now, about 43 expected in January.">
          <AreaChart accessibilityLayer data={storyData} margin={{ top: 8, right: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="week" type="number" domain={[0, 26]} ticks={Object.keys(storyMonths).map(Number)} tickFormatter={(week: number) => storyMonths[week]} tickLine={false} axisLine={false} tickMargin={12} />
            <YAxis orientation="right" width={32} tickLine={false} axisLine={false} ticks={[0, 20, 40, 60]} domain={[0, 60]} />
            <ChartArea dataKey="range" look="range" />
            <ChartArea dataKey="before" look="quiet" />
            <ChartArea dataKey="bookings" look="line" />
            <ChartArea dataKey="expected" look="forecast" />
            <ChartMarker x={13} label="Ericeira opens" detail="1 October" />
            <ChartPoint x={22} y={38} label="38" />
          </AreaChart>
        </ChartContainer>
      </div>
    </Row>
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
    <Row label="Matrix, a year by week">
      <ChartMatrix
        columns={weekColumns}
        formatValue={compactEuro}
        summary="Lesson takings by week, December 2025 to November 2026: summer the busiest"
        className="max-w-3xl"
      />
    </Row>
    <Row label="Matrix, net by month, one month under zero">
      <ChartMatrix
        columns={monthColumns}
        formatValue={compactEuro}
        summary="Net by month, December 2025 to November 2026: October under zero"
        className="max-w-3xl"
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
    <Row label="Area, bookings per week, stacked" id="area">
      <ChartContainer config={bookingsConfig} className="h-64 w-full max-w-xl">
        <AreaChart accessibilityLayer data={weeklyData} margin={{ left: 12, right: 12 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} interval={2} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <ChartArea dataKey="ios" stackId="bookings" />
          <ChartArea dataKey="web" stackId="bookings" />
        </AreaChart>
      </ChartContainer>
    </Row>
    <Row label="Area, one series" id="area-single">
      <ChartContainer config={{ web: { label: "Web", color: "var(--chart-5)" } }} className="h-40 w-full max-w-xl">
        <AreaChart accessibilityLayer data={weeklyData} margin={{ left: 12, right: 12 }}>
          <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} interval={3} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideIndicator />} />
          <ChartArea dataKey="web" />
        </AreaChart>
      </ChartContainer>
    </Row>
    <Row label="Stacked bar, takings by month" id="stacked-bar">
      <ChartContainer config={takingsConfig} className="h-64 w-full max-w-xl">
        <BarChart accessibilityLayer data={takingsData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={40} tickFormatter={(value: number) => `€${value}k`} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <ChartBar dataKey="lessons" stackId="takings" fill="var(--color-lessons)" corners="none" />
          <ChartBar dataKey="hire" stackId="takings" fill="var(--color-hire)" corners="none" />
          <ChartBar dataKey="shop" stackId="takings" fill="var(--color-shop)" />
        </BarChart>
      </ChartContainer>
    </Row>
    <Row label="Strip, where bookings came from" id="strip">
      <ChartStrip
        className="max-w-md"
        parts={sources}
        summary="November's 412 bookings by source: the app 198, the website 121, the front desk 54, hotels and hostels 36, phone 3"
        total={
          <>
            <span>November, by source</span>
            <span className="text-foreground tabular-nums">412 bookings</span>
          </>
        }
      />
    </Row>
    <Row label="Strip, bar only, with its own colours" id="strip-bar">
      <ChartStrip className="max-w-md" parts={seats} legend={false} summary="Saturday's 64 seats: 38 taken, 9 held for weather, 17 free" />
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
      <PeopleChartExample />
      <ReturnChartExample />
    </>
  )
}

export { ChartDemo }
