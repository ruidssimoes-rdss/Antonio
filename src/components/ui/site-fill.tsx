"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, LinkIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Site Fill: a form that fills itself from someone's own website. They paste
// the address, the app reads the site and hands over what it found, and each
// field comes up out of coarse blocks in turn. The colours it found can be
// left out one by one. What the site did not say is said as it is, never
// guessed. The app does the reading; this shows it.
// Reduced motion: what was found is simply there.

type SiteFound = { logo?: string; colours?: string[]; values: Record<string, string | undefined> }

const siteFillLabels = { address: "Your website", placeholder: "yourschool.com", fill: "Fill it in", reading: "Reading", clear: "Clear", empty: "Empty", missing: "Not on the site", leaveOut: "Leave out {colour}" }

function SiteFill({
  fields,
  found,
  reading = false,
  defaultAddress = "",
  onRead,
  onClear,
  onColoursChange,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // The fields, in order: the key the app fills and the word people read.
  fields: { key: string; label: string }[]
  found?: SiteFound
  reading?: boolean
  defaultAddress?: string
  onRead: (address: string) => void
  onClear?: () => void
  onColoursChange?: (colours: string[]) => void
  labels?: Partial<typeof siteFillLabels>
}) {
  const labels = { ...siteFillLabels, ...given }
  const [address, setAddress] = React.useState(defaultAddress)
  const waiting = "block h-3 w-2/3 rounded-full bg-secondary"
  return (
    <div data-slot="site-fill" className={cn("w-full rounded-xl bg-card p-4 text-sm ring-1 ring-(--raised-edge)", className)} {...props}>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (found) onClear?.()
          else if (address.trim()) onRead(address.trim())
        }}
        className="flex min-h-10 items-center gap-2 rounded-lg border border-input pr-1 pl-3 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50"
      >
        <LinkIcon className="size-4 shrink-0 text-muted-foreground" />
        <input
          type="text"
          inputMode="url"
          autoCapitalize="none"
          aria-label={labels.address}
          placeholder={labels.placeholder}
          value={address}
          readOnly={reading || Boolean(found)}
          onChange={(event) => setAddress(event.target.value)}
          className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm"
        />
        <Button type="submit" variant={found ? "ghost" : "default"} busy={reading}>
          {found ? labels.clear : reading ? labels.reading : labels.fill}
        </Button>
      </form>
      <div className="mt-4 flex min-h-12 items-center gap-3">
        <span className="size-12 overflow-hidden rounded-xl bg-secondary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {found?.logo && <img src={found.logo} alt="" className="size-full object-cover animate-in fade-in-0 duration-theme motion-reduce:animate-none" />}
        </span>
        {found?.colours?.map((colour, i) => (
          <button
            key={colour}
            type="button"
            aria-label={labels.leaveOut.replace("{colour}", colour)}
            onClick={() => onColoursChange?.((found.colours ?? []).filter((each) => each !== colour))}
            style={{ background: colour, animationDelay: `${i * 90}ms` }}
            className="relative size-6 rounded-full ring-1 ring-border outline-none ring-inset animate-in fade-in-0 fill-mode-backwards zoom-in-50 duration-move ease-spring focus-visible:ring-3 focus-visible:ring-ring motion-reduce:animate-none pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
          />
        ))}
      </div>
      <dl aria-busy={reading} className="mt-3 divide-y">
        {fields.map(({ key, label }, i) => {
          const value = found?.values[key]
          return (
            <div key={key} className="flex min-h-10 items-center gap-4 py-2">
              <dt className="w-24 shrink-0 text-muted-foreground">{label}</dt>
              <dd className={cn("min-w-0 flex-1", !value && "text-muted-foreground")}>
                {reading ? <span className={cn(waiting, "animate-pulse motion-reduce:animate-none")} /> : !found ? labels.empty : value ? <Arriving key={value} text={value} after={i * 220} /> : labels.missing}
              </dd>
              {value && <CheckIcon style={{ animationDelay: `${i * 220 + 400}ms` }} className="size-4 text-muted-foreground animate-in fade-in-0 fill-mode-backwards duration-move motion-reduce:animate-none" />}
            </div>
          )
        })}
      </dl>
    </div>
  )
}

// Letters come out of coarse blocks from the left. The whole word is there
// for a screen reader, and holds the line's height, from the start.
function Arriving({ text, after }: { text: string; after: number }) {
  const [shown, setShown] = React.useState(0)
  const root = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.current?.closest("[data-reduced-motion]")
    let tick = 0
    const start = window.setTimeout(
      () => {
        if (still) return setShown(text.length + 3)
        tick = window.setInterval(() => setShown((n) => Math.min(text.length + 3, n + 1)), 22)
      },
      still ? 0 : after
    )
    return () => {
      window.clearTimeout(start)
      window.clearInterval(tick)
    }
  }, [text, after])
  const solid = Math.max(0, shown - 3)
  return (
    <span ref={root} className="relative block">
      <span className="opacity-0">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, solid)}
        <span className="text-quiet-foreground">{text.slice(solid, shown).replace(/\S/g, (_, i: number) => "▓▒░"[i % 3])}</span>
      </span>
    </span>
  )
}

export { SiteFill, siteFillLabels }
export type { SiteFound }
