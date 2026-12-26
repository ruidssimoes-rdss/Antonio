"use client"

import * as React from "react"
import { cn } from "cn"

import { Input } from "@/components/ui/input"
import { formatAmount, readMoney, readNumber } from "@/components/ui/invoice-rules"

// Amount Input: a field for an amount as people type it or paste it. It takes
// 1250,50 and 1.250,50 and 1,250.50 alike, says the value on every key, and
// tidies what is written when it is left. kind "money" (the default) speaks
// in whole cents; kind "number" in plain numbers, for a quantity or a
// percentage. It selects itself on focus, so typing replaces. 0 shows as an
// empty field with emptyZero.

function AmountInput({
  value,
  onValueChange,
  kind = "money",
  locale = "en-GB",
  emptyZero = false,
  className,
  onFocus,
  onBlur,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "value" | "defaultValue" | "onValueChange" | "type"> & {
  value: number
  onValueChange: (value: number) => void
  kind?: "money" | "number"
  locale?: string
  emptyZero?: boolean
}) {
  // What is being typed, until the field is left.
  const [typed, setTyped] = React.useState<string | null>(null)
  const tidy = !value && emptyZero ? "" : kind === "money" ? formatAmount(value, { locale }) : new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(value)
  return (
    <Input
      data-slot="input"
      inputMode="decimal"
      autoComplete="off"
      value={typed ?? tidy}
      onChange={(event) => {
        const text = event.target.value
        setTyped(text)
        onValueChange(kind === "money" ? readMoney(text) : readNumber(text))
      }}
      onFocus={(event) => {
        event.currentTarget.select()
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setTyped(null)
        onBlur?.(event)
      }}
      className={cn("text-right tabular-nums", className)}
      {...props}
    />
  )
}

export { AmountInput }
