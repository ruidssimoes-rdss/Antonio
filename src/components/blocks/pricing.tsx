"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { PageSection, PageSections } from "@/components/ui/page-column"
import { PriceBuilder } from "@/components/ui/price-builder"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { SiteColumn } from "@/components/ui/site-column"
import { Text } from "@/components/ui/text"

// Pricing: a Section header with a Segmented Control for monthly or yearly
// billing, then three plans as Cards in the plain look, the popular one
// marked with a Badge on its title row. Each has its price on a Rolling
// Counter, a short list and one action. Three states: monthly and yearly,
// which the switch moves between and tells onStateChange, and build, for what
// is priced by size: a Price Builder in place of the plans.

type PricingState = "monthly" | "yearly" | "build"

const plans = [
  {
    name: "Weekend",
    line: "Two lessons a month, Saturday or Sunday.",
    price: { monthly: 70, yearly: 58 },
    points: ["2 group lessons a month", "Gear included", "Weather holds refunded"],
  },
  {
    name: "Regular",
    line: "Six lessons a month, any day of the week.",
    price: { monthly: 180, yearly: 150 },
    points: ["6 group lessons a month", "Move a lesson up to 2 hours before", "First pick of weekend slots"],
    popular: true,
  },
  {
    name: "Every swell",
    line: "As many lessons as the sea allows.",
    price: { monthly: 260, yearly: 217 },
    points: ["Unlimited group lessons", "1 private lesson a month", "Bring a friend twice a month"],
  },
]

const euros = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } satisfies Intl.NumberFormatOptions

const extras = [
  { id: "lunch", label: "Lunch on the beach" },
  { id: "photos", label: "Photographs" },
  { id: "van", label: "The van from Lisbon" },
]

function PriceForACompany() {
  return (
    <SiteColumn>
      <PageSections>
        <PageSection className="gap-6">
          <PageHeader align="center">
            <PageHeaderContent>
              <PageHeaderTitle level={2} size="heading">A day for your company</PageHeaderTitle>
              <PageHeaderDescription>Gear, teachers and dry towels are in every price.</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeader>
          <PriceBuilder
            className="mx-auto max-w-100"
            periods={[
              { id: "once", label: "Once", note: "for the day" },
              { id: "monthly", label: "Every month", note: "a month" },
            ]}
            amount={{ label: "People", min: 8, max: 40, step: 2 }}
            extras={extras}
            defaultChoice={{ period: "once", amount: 16, extras: ["lunch"] }}
            price={({ period, amount, extras: chosen }) =>
              amount * (period === "once" ? 38 : 31) + (chosen.includes("lunch") ? amount * 9 : 0) + (chosen.includes("photos") ? 120 : 0) + (chosen.includes("van") ? 180 : 0)
            }
            says={({ amount }) => (amount > 24 ? "Two groups, four teachers, a whole beach" : amount > 12 ? "One group and two teachers" : "A small group and Marta")}
            onSend={() => {}}
          />
        </PageSection>
      </PageSections>
    </SiteColumn>
  )
}

function PricingBlock({
  state,
  onStateChange,
}: {
  state?: PricingState
  onStateChange?: (state: PricingState) => void
}) {
  const [own, setOwn] = React.useState<"monthly" | "yearly">("monthly")
  if (state === "build") return <PriceForACompany />
  const billing = state ?? own

  return (
    <SiteColumn>
      <PageSections>
        <PageSection wide>
          <PageHeader align="center">
            <PageHeaderRow>
              <PageHeaderContent>
                <PageHeaderTitle level={2} size="heading">A plan for every swell</PageHeaderTitle>
                <PageHeaderDescription>Gear and weather holds in every plan. Yearly saves two months.</PageHeaderDescription>
              </PageHeaderContent>
              <SegmentedControl
                aria-label="Billing"
                value={billing}
                onValueChange={(value) => {
                  if (value !== "monthly" && value !== "yearly") return
                  setOwn(value)
                  onStateChange?.(value)
                }}
              >
                <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
                <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
              </SegmentedControl>
            </PageHeaderRow>
          </PageHeader>
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name} look="plain">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between overflow-visible">
                    {plan.name}
                    {plan.popular && <Badge>Popular</Badge>}
                  </CardTitle>
                  <CardDescription>{plan.line}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <Text variant="figure">
                      <RollingCounter value={plan.price[billing]} format={euros} />
                    </Text>
                    <Text variant="muted">{billing === "monthly" ? "a month" : "a month, billed yearly"}</Text>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {plan.points.map((point) => (
                      <li key={point}>
                        <Text className="flex items-start gap-2">
                          <CheckIcon className="mt-1 size-3.5 shrink-0" />
                          {point}
                        </Text>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto">
                  <Button variant={plan.popular ? "default" : "outline"} className="w-full">
                    Choose {plan.name}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </PageSection>
      </PageSections>
    </SiteColumn>
  )
}

export { PricingBlock }
export type { PricingState }
