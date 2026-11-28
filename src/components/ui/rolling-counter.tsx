"use client"

import * as React from "react"
import { cn } from "cn"

import { useReducedMotion } from "@/components/ui/use-reduced-motion"

const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

// Rolling Counter: a number whose digits roll like an odometer. Each digit is
// a column of 0 to 9 behind a one line window; a new value slides each column
// to its digit, 300 on the drum curve, so only the digits that changed move.
// Columns are kept from the right, so units stay units when the number grows.
// Intl formats it (thousands, currency, percent), in tabular figures so the
// width never jitters. Screen readers read one hidden copy, updated once the
// roll has settled. Reduced motion: the number swaps with a fade.
function RollingCounter({
  value,
  format,
  locale = "en-GB",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  value: number
  format?: Intl.NumberFormatOptions
  locale?: string
}) {
  const reduced = useReducedMotion()
  const text = React.useMemo(() => new Intl.NumberFormat(locale, format).format(value), [locale, format, value])
  const chars = text.split("")

  // The spoken copy waits for the roll to settle, so a quick run of changes
  // is read once, with the last value.
  const [spoken, setSpoken] = React.useState(text)
  React.useEffect(() => {
    const timer = window.setTimeout(() => setSpoken(text), 300)
    return () => window.clearTimeout(timer)
  }, [text])

  // Only a change fades; the first paint does not.
  const [shown, setShown] = React.useState(text)
  const [changed, setChanged] = React.useState(false)
  if (shown !== text) {
    setShown(text)
    setChanged(true)
  }

  return (
    <span data-slot="rolling-counter" className={cn("relative inline-flex tabular-nums", className)} {...props}>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {spoken}
      </span>
      {reduced ? (
        <span
          key={text}
          aria-hidden="true"
          className={cn(changed && "animate-in fade-in-0 duration-quick ease-drum")}
        >
          {text}
        </span>
      ) : (
        <span aria-hidden="true" className="inline-flex">
          {chars.map((char, i) => {
            const key = chars.length - i
            const digit = digits.indexOf(char)
            if (digit === -1) return <span key={`c${key}${char}`}>{char}</span>
            return (
              <span key={`d${key}`} className="relative inline-block h-[1lh] overflow-hidden">
                {/* Holds the width of one figure. */}
                <span className="invisible">0</span>
                <span
                  style={{ transform: `translateY(${-digit * 10}%)` }}
                  className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-move ease-drum"
                >
                  {digits.map((d) => (
                    <span key={d} className="h-[1lh] text-center">
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            )
          })}
        </span>
      )}
    </span>
  )
}

export { RollingCounter }
