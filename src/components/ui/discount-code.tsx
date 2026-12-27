"use client"

import * as React from "react"
import { cn } from "cn"

import { CloseIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { clamp, prefersReducedMotion, useDrag } from "@/components/ui/use-motion"

// Discount Code: the field where a code goes at the till. When the code works
// the field turns over into a ticket that says what it gives, and Price Cut
// strikes the old price through and rolls to the new one. Throw the ticket to
// the side, or press its cross, to take the code off. A code that does not
// work says so under the field and keeps what was typed.
// Reduced motion: field and ticket change places with a fade.

type Discount = { code: string; title: string }

const discountCodeLabels = { field: "Discount code", placeholder: "Code", use: "Use", remove: "Take the code off", failed: "That code does not work. Check the letters." }

function DiscountCode({
  applied,
  checking = false,
  failed = false,
  onApply,
  onRemove,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // The code that is on, with what it gives: "25% off".
  applied: Discount | null
  checking?: boolean
  // The last code did not work.
  failed?: boolean
  onApply: (code: string) => void
  onRemove: () => void
  labels?: Partial<typeof discountCodeLabels>
}) {
  const labels = { ...discountCodeLabels, ...given }
  const [code, setCode] = React.useState("")
  const [typing, setTyping] = React.useState(false)
  const [last, setLast] = React.useState(applied)
  if (applied && applied !== last) setLast(applied)
  const slip = React.useRef<HTMLDivElement>(null)
  const wrong = failed && !typing && !applied
  const id = React.useId()
  const lie = (left: number) => {
    if (slip.current) slip.current.style.transform = `translateX(${left}px) rotate(${left * 0.03}deg)`
  }
  const drag = useDrag({
    move: ({ tx }) => lie(tx),
    up: ({ tx, vx }, moved) => {
      const element = slip.current
      if (!element) return
      const from = element.style.transform || "none"
      element.style.transform = ""
      if (!moved) return
      const thrown = Math.abs(tx) > 90 || Math.abs(vx) > 600
      if (!thrown) return void element.animate([{ transform: from }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.3, 1.4, .5, 1)" })
      const side = Math.sign(tx) || 1
      if (prefersReducedMotion(element)) return onRemove()
      element.animate([{ transform: from, opacity: 1 }, { transform: `translateX(${side * 380}px) rotate(${side * 14}deg)`, opacity: 0 }], { duration: 280, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" }).onfinish = (event) => {
        onRemove()
        // Back in its place once the field has turned to the front.
        window.setTimeout(() => (event.target as Animation).cancel(), 400)
      }
    },
  })
  const side = "absolute inset-0 backface-hidden motion-reduce:transform-none motion-reduce:transition-opacity"
  return (
    <div data-slot="discount-code" className={cn("w-full text-sm", className)} {...props}>
      <div className="h-14 perspective-distant">
        <div className={cn("relative size-full transition-transform duration-theme ease-spring transform-3d motion-reduce:transform-none motion-reduce:transition-none", applied && "transform-[rotateX(180deg)]")}>
          <form
            inert={Boolean(applied)}
            onSubmit={(event) => {
              event.preventDefault()
              setTyping(false)
              if (code.trim()) onApply(code.trim())
            }}
            className={cn(side, "flex items-center rounded-xl p-1.5 pl-4 transition-colors duration-quick", wrong ? "bg-destructive-subtle" : "bg-secondary", applied && "motion-reduce:opacity-0")}
          >
            <input
              aria-label={labels.field}
              aria-invalid={wrong || undefined}
              aria-describedby={wrong ? id : undefined}
              placeholder={labels.placeholder}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={code}
              onChange={(event) => {
                setCode(event.target.value.toUpperCase())
                setTyping(true)
              }}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-body"
            />
            <Button type="submit" size="xl" variant="surface" busy={checking}>
              {labels.use}
            </Button>
          </form>
          <div inert={!applied} className={cn(side, "transform-[rotateX(180deg)]", !applied && "motion-reduce:opacity-0")}>
            <div
              ref={slip}
              {...drag}
              className="flex size-full cursor-grab touch-pan-y items-center rounded-xl bg-ticket text-on-ticket select-none active:cursor-grabbing [mask:radial-gradient(circle_at_0_50%,transparent_7px,black_7.5px)_left/51%_100%_no-repeat,radial-gradient(circle_at_100%_50%,transparent_7px,black_7.5px)_right/51%_100%_no-repeat]"
            >
              <span className="min-w-0 flex-1 pl-6">
                <span className="block text-lead">{last?.title}</span>
                <span className="block truncate text-xs opacity-80">{last?.code}</span>
              </span>
              <span className="h-9 border-l border-dashed border-current opacity-40" />
              <button type="button" aria-label={labels.remove} onClick={onRemove} className="flex h-full w-14 items-center justify-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-current/60 focus-visible:ring-inset">
                <CloseIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {wrong && (
        <p id={id} role="alert" className="pt-2 text-destructive-ink animate-in fade-in-0 duration-quick">
          {labels.failed}
        </p>
      )}
    </div>
  )
}

// A price that a code can bring down. off is how much of it goes, 0 to 1.
function PriceCut({ price, off = 0, currency = "EUR", locale = "en-GB", className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { price: number; off?: number; currency?: string; locale?: string }) {
  const part = clamp(off, 0, 1)
  const format = { style: "currency", currency } as const
  return (
    <span data-slot="price-cut" className={cn("inline-flex items-baseline gap-2", className)} {...props}>
      <s aria-hidden={!part} className={cn("text-sm text-muted-foreground tabular-nums transition-[opacity,translate] duration-move ease-drum motion-reduce:transition-none", !part && "translate-x-3 opacity-0")}>
        {new Intl.NumberFormat(locale, format).format(price)}
      </s>
      <RollingCounter value={price * (1 - part)} format={format} locale={locale} />
    </span>
  )
}

export { DiscountCode, discountCodeLabels, PriceCut }
export type { Discount }
