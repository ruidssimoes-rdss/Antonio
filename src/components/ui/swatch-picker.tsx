"use client"

import * as React from "react"
import { cn } from "cn"

// Swatch Picker: pick a colour for a tag, a calendar category or a label
// from the theme's own colours, never a free colour. Each swatch names a
// token (chart-3, cobalt, success), so the colour follows Day and Night and
// a brand.css change, and what an app saves is the token's name, not a hex.
// Swatches are 20 dots in 28 hit boxes, 4 apart, wrapping in rows. The
// chosen one carries a 1.5 ring in the text colour 2 clear of its edge.
// Keyboard: one tab stop; arrows move and choose, Home and End jump, as a
// radio group. none adds a first swatch for no colour: an empty dot with a
// dashed edge, value null.
// Swatch on its own is the dot, for a trigger, a tag or a legend.
// Sets: swatchSets.inks, five greys from ink to paper in Day and in Night
// (--swatch-1 to --swatch-5, the mark's own steps); and
// swatchSets.accents, cobalt and the four status colours. Pass your own
// list for brand tokens (a --brand-1 in brand.css is "brand-1").

type SwatchOption = { token: string; label: string }

const swatchSets = {
  inks: [
    { token: "swatch-1", label: "Ink" },
    { token: "swatch-2", label: "Graphite" },
    { token: "swatch-3", label: "Stone" },
    { token: "swatch-4", label: "Mist" },
    { token: "swatch-5", label: "Paper" },
  ],
  accents: [
    { token: "cobalt", label: "Cobalt" },
    { token: "info", label: "Blue" },
    { token: "success", label: "Green" },
    { token: "warning", label: "Amber" },
    { token: "destructive", label: "Red" },
  ],
} satisfies Record<string, SwatchOption[]>

function Swatch({
  token,
  className,
  style,
  ...props
}: React.ComponentProps<"span"> & { token: string | null }) {
  return (
    <span
      data-slot="swatch"
      aria-hidden="true"
      className={cn(
        "inline-block size-3 shrink-0 rounded-full",
        token ? "inset-ring inset-ring-foreground/10" : "border border-dashed border-control-edge",
        className
      )}
      style={token ? { background: `var(--${token})`, ...style } : style}
      {...props}
    />
  )
}

function SwatchPicker({
  swatches = swatchSets.inks,
  value,
  defaultValue = null,
  onValueChange,
  none,
  disabled,
  className,
  "aria-label": ariaLabel = "Colour",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  swatches?: SwatchOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (token: string | null) => void
  none?: string
  disabled?: boolean
}) {
  const [inner, setInner] = React.useState<string | null>(defaultValue)
  const current = value === undefined ? inner : value
  const options: { token: string | null; label: string }[] = none ? [{ token: null, label: none }, ...swatches] : swatches
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const chosenIndex = Math.max(
    0,
    options.findIndex((option) => option.token === current)
  )

  function choose(index: number, focus: boolean) {
    const next = options[index]
    if (!next) return
    if (value === undefined) setInner(next.token)
    onValueChange?.(next.token)
    if (focus) buttons.current[index]?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    choose(moves[event.key], true)
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      data-slot="swatch-picker"
      className={cn("flex flex-wrap gap-1", className)}
      {...props}
    >
      {options.map((option, index) => {
        const checked = option.token === current
        return (
          <button
            key={option.token ?? "none"}
            ref={(node) => {
              buttons.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={option.label}
            title={option.label}
            disabled={disabled}
            tabIndex={index === chosenIndex ? 0 : -1}
            onClick={() => choose(index, false)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className="group/swatch flex size-7 items-center justify-center rounded-full outline-none disabled:pointer-events-none disabled:opacity-50"
          >
            <Swatch
              token={option.token}
              className={cn(
                "size-5 transition-[outline-color,scale] duration-quick ease-even outline-(length:--size-focus) outline-offset-2 outline-transparent group-hover/swatch:scale-110 motion-reduce:transition-none motion-reduce:group-hover/swatch:scale-100",
                checked && "outline-foreground",
                "group-focus-visible/swatch:outline-ring"
              )}
            />
          </button>
        )
      })}
    </div>
  )
}

export { SwatchPicker, Swatch, swatchSets }
export type { SwatchOption }
