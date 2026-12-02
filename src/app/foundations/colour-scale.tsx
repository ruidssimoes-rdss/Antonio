"use client"

import { useState } from "react"

import { useCopied } from "@/components/ui/copy-button"

// The Colour page's scale strip: every step, its number, and a dot under the
// steps a role points to in the current mode (Day dots hide in Night and the
// other way round). Hovering or focusing a step names the roles on it in Day
// and in Night, in the line under the strip; a click copies its hex.

type Step = { step: string; hex: string; day: string[]; night: string[] }

const names = (tokens: string[]) => (tokens.length === 0 ? "none" : tokens.map((token) => `--${token}`).join(", "))

function ScaleStrip({ steps, lead }: { steps: Step[]; lead: string }) {
  const [on, setOn] = useState<Step | null>(null)
  const { copied, copy } = useCopied()
  const [last, setLast] = useState("")

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto rounded-md border border-border">
        <ul className="flex min-w-max">
          {steps.map((item) => (
            <li key={item.step} className="min-w-10 flex-1 border-l border-border first:border-l-0">
              <button
                type="button"
                aria-label={`antonio ${item.step}, ${item.hex}. Copy`}
                onPointerEnter={() => setOn(item)}
                onPointerLeave={() => setOn(null)}
                onFocus={() => setOn(item)}
                onBlur={() => setOn(null)}
                onClick={() => {
                  setLast(item.hex)
                  void copy(item.hex)
                }}
                data-on={on?.step === item.step || undefined}
                className="flex w-full cursor-pointer flex-col items-center gap-1.5 px-1 pt-2 pb-3 outline-none -outline-offset-2 transition-colors focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid duration-quick data-on:bg-muted"
              >
                <span
                  className="aspect-square w-full rounded-sm border border-border"
                  style={{ background: `var(--antonio-${item.step})` }}
                />
                <span className="font-mono text-xs text-muted-foreground tabular-nums">{item.step}</span>
                <span aria-hidden="true" className="grid size-1 place-items-center">
                  {item.day.length > 0 && <span className="col-start-1 row-start-1 size-1 rounded-full bg-foreground dark:invisible" />}
                  {item.night.length > 0 && (
                    <span className="invisible col-start-1 row-start-1 size-1 rounded-full bg-foreground dark:visible" />
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="min-h-10 text-sm md:min-h-5 leading-5 text-muted-foreground">
        {on ? (
          <>
            <span className="font-mono text-xs text-foreground">
              {on.step} {on.hex}
            </span>
            {`. Day: ${names(on.day)}. Night: ${names(on.night)}.`}
          </>
        ) : (
          lead
        )}
      </p>
      <span aria-live="polite" className="sr-only">
        {copied ? `${last} copied to the clipboard` : ""}
      </span>
    </div>
  )
}

export { ScaleStrip }
export type { Step }
