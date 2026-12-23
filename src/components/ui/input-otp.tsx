"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "@/components/icons"

// aria-invalid on InputOTP goes on the real input, where a screen reader
// hears it, and every slot shows it too. A slot given aria-invalid (the
// older way) marks the real input as well.
const InputOTPInvalidContext = React.createContext<{
  invalid: boolean
  mark: (index: number, invalid: boolean) => void
}>({ invalid: false, mark: () => {} })

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  const [marked, setMarked] = React.useState<number[]>([])
  const mark = React.useCallback((index: number, on: boolean) => {
    setMarked((now) => (on === now.includes(index) ? now : on ? [...now, index] : now.filter((i) => i !== index)))
  }, [])
  const own = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  const invalid = own || marked.length > 0
  const context = React.useMemo(() => ({ invalid: own, mark }), [own, mark])
  return (
    <InputOTPInvalidContext.Provider value={context}>
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
      aria-invalid={invalid || props["aria-invalid"]}
    />
    </InputOTPInvalidContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}
  const { invalid, mark } = React.useContext(InputOTPInvalidContext)
  const slotInvalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  React.useEffect(() => {
    mark(index, slotInvalid)
    return () => mark(index, false)
  }, [mark, index, slotInvalid])

  return (
    <div
      aria-invalid={invalid || undefined}
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-(--size-control) items-center justify-center border-y border-r border-input text-sm transition outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon
      />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
