"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, PlusIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"

// Price Builder: for something with no fixed price. People set how often, how
// many and what else, the price rolls to match, and one line says what that
// buys in words. The way on is an address, not a form. Plans side by side are
// the Pricing block. The sums are the app's own.

type PriceChoice = { period: string; amount: number; extras: string[] }

const priceBuilderLabels = { period: "How often", start: "Hold a date", email: "Your email", send: "Send", sent: "We will write today" }

function PriceBuilder({
  periods,
  amount: range,
  extras,
  defaultChoice,
  price,
  says,
  onSend,
  currency = "EUR",
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // note stands after the price: "a month".
  periods: { id: string; label: string; note: string }[]
  amount: { label: string; min: number; max: number; step?: number }
  extras: { id: string; label: string }[]
  defaultChoice: PriceChoice
  price: (choice: PriceChoice) => number
  // What the choice buys: "A day for the whole office".
  says: (choice: PriceChoice) => string
  onSend: (choice: PriceChoice & { email: string }) => void
  currency?: string
  labels?: Partial<typeof priceBuilderLabels>
}) {
  const labels = { ...priceBuilderLabels, ...given }
  const [choice, setChoice] = React.useState(defaultChoice)
  const [stage, setStage] = React.useState<"look" | "ask" | "sent">("look")
  const change = (part: Partial<PriceChoice>) => {
    setChoice({ ...choice, ...part })
    if (stage === "sent") setStage("look")
  }
  const words = says(choice)
  return (
    <div data-slot="price-builder" className={cn("w-full rounded-xl bg-card p-5 text-sm ring-1 ring-(--raised-edge)", className)} {...props}>
      <SegmentedControl aria-label={labels.period} value={choice.period} onValueChange={(period) => period && change({ period: String(period) })}>
        {periods.map(({ id, label }) => (
          <SegmentedControlItem key={id} value={id}>
            {label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <p className="mt-5 flex items-baseline gap-1.5">
        <RollingCounter value={price(choice)} format={{ style: "currency", currency, maximumFractionDigits: 0 }} className="text-figure font-(--weight-display)" />
        <span className="text-muted-foreground">{periods.find(({ id }) => id === choice.period)?.note}</span>
      </p>
      <p key={words} aria-live="polite" className="mt-1 text-body animate-in fade-in-0 duration-move motion-reduce:animate-none">
        {words}
      </p>
      <Slider
        label={range.label}
        showValue
        min={range.min}
        max={range.max}
        step={range.step ?? 1}
        value={choice.amount}
        onValueChange={(amount) => change({ amount: Array.isArray(amount) ? amount[0] : (amount as number) })}
        className="mt-6"
      />
      <div className="mt-5 flex flex-wrap gap-2">
        {extras.map(({ id, label }) => {
          const on = choice.extras.includes(id)
          return (
            <Button key={id} size="lg" variant={on ? "default" : "secondary"} aria-pressed={on} onClick={() => change({ extras: on ? choice.extras.filter((each) => each !== id) : [...choice.extras, id] })} className="rounded-full px-3">
              {on ? <CheckIcon /> : <PlusIcon />}
              {label}
            </Button>
          )
        })}
      </div>
      <div className="mt-5">
        {stage === "ask" ? (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              onSend({ ...choice, email: String(new FormData(event.currentTarget).get("email")) })
              setStage("sent")
            }}
            className="flex items-center gap-2 animate-in fade-in-0 duration-move motion-reduce:animate-none"
          >
            <Input autoFocus required type="email" name="email" autoComplete="email" aria-label={labels.email} placeholder={labels.email} className="h-11 flex-1" />
            <Button size="xl" type="submit">
              {labels.send}
            </Button>
          </form>
        ) : stage === "sent" ? (
          <p role="status" className="flex h-11 items-center justify-center gap-2 rounded-lg bg-secondary text-body">
            <CheckIcon className="size-4" />
            {labels.sent}
          </p>
        ) : (
          <Button size="xl" className="w-full" onClick={() => setStage("ask")}>
            {labels.start}
          </Button>
        )}
      </div>
    </div>
  )
}

export { PriceBuilder, priceBuilderLabels }
export type { PriceChoice }
