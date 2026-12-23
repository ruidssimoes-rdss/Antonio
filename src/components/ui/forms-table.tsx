"use client"

import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Forms Table: a word's forms across its sets, such as a verb in every
// tense. Where there is room (its own width 560 and up) it is one table on
// thin rules: the persons down the side in grey, a column per set, each
// form in ink with its ending in the brand. With less room it shows one set
// at a time: a Segmented Control of the sets over rows of person, form and
// a listen button. The same data feeds both; the width decides, not the
// window, so it fits a side panel too.

type FormsTableSet = { name: string; forms: string[] }

function Form({ form, stem }: { form: string; stem?: string }) {
  if (!stem || !form.startsWith(stem)) return <>{form}</>
  return (
    <>
      {stem}
      <span className="font-medium text-primary">{form.slice(stem.length)}</span>
    </>
  )
}

function FormsTable({
  persons,
  sets,
  stem,
  lang = "pt-PT",
  defaultSet,
  onListen,
  label = "Forms",
  // {form} is replaced with the form, so each button is named after it.
  listenLabel = "Listen to {form}",
  className,
}: {
  persons: string[]
  sets: FormsTableSet[]
  // The part every form shares; the rest shows in the brand.
  stem?: string
  lang?: string
  defaultSet?: string
  onListen?: (form: string) => void
  label?: string
  listenLabel?: string
  className?: string
}) {
  const [shown, setShown] = React.useState(defaultSet ?? sets[0]?.name)
  const set = sets.find((s) => s.name === shown) ?? sets[0]
  return (
    <div data-slot="forms-table" className={cn("@container", className)}>
      <div className="overflow-x-auto @max-[35rem]:hidden">
        <table className="w-full text-[length:var(--text-copy)] leading-(--text-copy--line-height)">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr className="border-b">
              <td />
              {sets.map((s) => (
                <th key={s.name} scope="col" className="py-3 pe-4 text-start text-sm font-medium text-muted-foreground">{s.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {persons.map((person, at) => (
              <tr key={person} className="border-b last:border-b-0">
                <th scope="row" lang={lang} className="py-3.5 pe-4 text-start font-normal whitespace-nowrap text-muted-foreground">{person}</th>
                {sets.map((s) => (
                  <td key={s.name} lang={lang} className="py-3.5 pe-4 text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground"><Form form={s.forms[at]} stem={stem} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-4 @min-[35rem]:hidden">
        {/* Up to four sets share the width; more scroll sideways at their own width. */}
        <div className="overflow-x-auto overflow-y-hidden [scrollbar-width:none]">
          <SegmentedControl
            value={shown}
            onValueChange={setShown}
            aria-label={label}
            fullWidth={sets.length <= 4}
            className={cn(sets.length > 4 && "w-max auto-cols-max")}
          >
            {sets.map((s) => <SegmentedControlItem key={s.name} value={s.name} className={cn(sets.length > 4 && "px-3")}>{s.name}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
        <ul className="flex flex-col border-b">
          {persons.map((person, at) => (
            <li key={person} className="flex min-h-14 items-center gap-4 border-t py-3">
              <span lang={lang} className="w-32 shrink-0 text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{person}</span>
              <span lang={lang} className="flex-1 text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground"><Form form={set.forms[at]} stem={stem} /></span>
              {onListen && (
                <Button variant="ghost" size="icon" aria-label={listenLabel.replace("{form}", set.forms[at])} onClick={() => onListen(set.forms[at])}>
                  <VolumeIcon />
                </Button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export { FormsTable, type FormsTableSet }
