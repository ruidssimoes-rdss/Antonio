"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { cn } from "cn"

import { PlusIcon, TrashIcon } from "@/components/icons"
import { AmountInput } from "@/components/ui/amount-input"
import { Button } from "@/components/ui/button"
import { ComboboxContent, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { FieldError } from "@/components/ui/field"
import { formatMoney, lineAmount, type InvoiceLine, type InvoiceProblem } from "@/components/ui/invoice-rules"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Invoice Lines: the lines of an invoice as they are written. Each is a
// description, a quantity, a price and the amount they make. A description
// that starts like something sold before offers it, and picking it fills the
// price. Enter goes to the next box and, from the last, starts a line;
// Backspace in an empty line takes it away. Where there is room (512) the
// lines share one row of titles; narrower, each line is the description over
// its numbers, every box with its own label. A long description wraps.
// vatRates adds a rate to each line, for an invoice that mixes them.
// problem marks the box that stops the invoice from being sent, says why
// under it and goes there. onRemove gets the line and a way to put it back,
// for a toast with Undo.

const invoiceLinesLabels = {
  line: "Line {line}",
  description: "Description",
  quantity: "Quantity",
  price: "Price",
  vat: "VAT",
  amount: "Amount",
  add: "Add line",
  remove: "Remove line {line}",
  needsDescription: "Line {line} needs a description",
  needsPrice: "Line {line} needs a price",
}

type InvoiceSuggestion = { description: string; price: number }

const newLine = (): InvoiceLine => ({ id: crypto.randomUUID(), description: "", quantity: 1, price: 0 })

// Taller than one row only when the words need it.
const area =
  "col-start-1 row-start-1 min-h-(--size-control) w-full px-2.5 py-[calc((var(--size-control)-1lh)/2-(--spacing(0.25)))] text-base md:text-sm wrap-break-word whitespace-pre-wrap"

function InvoiceLines({
  lines,
  onLinesChange,
  suggestions = [],
  problem,
  onRemove,
  vatRates,
  vat,
  currency,
  locale,
  labels: labelsSet,
  className,
}: {
  lines: InvoiceLine[]
  onLinesChange: (lines: InvoiceLine[]) => void
  suggestions?: InvoiceSuggestion[]
  problem?: InvoiceProblem
  onRemove?: (line: InvoiceLine, restore: () => void) => void
  // Rates to pick from, per line. Without them the invoice has one rate.
  vatRates?: number[]
  // The rate a line has until it is given its own.
  vat?: number
  currency?: string
  locale?: string
  labels?: Partial<typeof invoiceLinesLabels>
  className?: string
}) {
  const labels = { ...invoiceLinesLabels, ...labelsSet }
  const money = { currency, locale }
  const root = React.useRef<HTMLDivElement>(null)
  const base = React.useId()
  // The newest lines, for an Undo pressed later.
  const latest = React.useRef(lines)
  React.useEffect(() => {
    latest.current = lines
  }, [lines])

  const goTo = React.useCallback((id: string, field: string) => {
    window.requestAnimationFrame(() => {
      const box = root.current?.querySelector<HTMLElement>(`[data-line="${CSS.escape(id)}"] [data-field="${field}"]`)
      box?.focus()
      box?.scrollIntoView({ block: "nearest" })
    })
  }, [])

  React.useEffect(() => {
    if (problem) goTo(problem.id, problem.field)
  }, [problem, goTo])

  const change = (id: string, part: Partial<InvoiceLine>) => onLinesChange(lines.map((line) => (line.id === id ? { ...line, ...part } : line)))
  const add = () => {
    const line = newLine()
    onLinesChange([...lines, line])
    goTo(line.id, "description")
  }
  const remove = (index: number, quiet = false) => {
    const line = lines[index]
    const rest = lines.filter((each) => each.id !== line.id)
    const next = rest.length ? rest : [newLine()]
    onLinesChange(next)
    goTo(next[Math.max(0, quiet ? index - 1 : Math.min(index, next.length - 1))].id, "description")
    if (quiet) return
    onRemove?.(line, () => {
      const now = latest.current.filter((each) => rest.length || each.description || each.price)
      onLinesChange([...now.slice(0, index), line, ...now.slice(index)])
      goTo(line.id, "description")
    })
  }

  const columns = vatRates
    ? "@lg/invoice-lines:grid-cols-[minmax(0,1fr)_--spacing(15)_--spacing(28)_--spacing(20)_minmax(--spacing(22),auto)_var(--size-control)]"
    : "@lg/invoice-lines:grid-cols-[minmax(0,1fr)_--spacing(17)_--spacing(30)_minmax(--spacing(26),auto)_var(--size-control)]"
  const label = "mb-1 block text-xs text-muted-foreground @lg/invoice-lines:sr-only"

  return (
    <div ref={root} data-slot="invoice-lines" className={cn("@container/invoice-lines w-full min-w-0 text-sm", className)}>
      <div className={cn("@lg/invoice-lines:grid @lg/invoice-lines:gap-x-2", columns)}>
        <div aria-hidden="true" className="col-span-full hidden grid-cols-subgrid pb-1.5 text-muted-foreground @lg/invoice-lines:grid">
          <span>{labels.description}</span>
          <span className="pr-2.5 text-right">{labels.quantity}</span>
          <span className="pr-2.5 text-right">{labels.price}</span>
          {vatRates && <span className="pr-2.5 text-right">{labels.vat}</span>}
          <span className="text-right">{labels.amount}</span>
        </div>
        {lines.map((line, index) => {
          const number = String(index + 1)
          const wrong = problem?.id === line.id ? problem.field : undefined
          const id = `${base}${line.id}`
          const query = line.description.trim().toLocaleLowerCase()
          const matches = query
            ? suggestions.filter((each) => each.description.toLocaleLowerCase().includes(query) && each.description.toLocaleLowerCase() !== query).slice(0, 5)
            : []
          return (
            <div
              key={line.id}
              role="group"
              aria-label={labels.line.replace("{line}", number)}
              data-line={line.id}
              className="flex flex-wrap items-end gap-x-2 gap-y-3 border-t border-border py-4 @lg/invoice-lines:col-span-full @lg/invoice-lines:grid @lg/invoice-lines:grid-cols-subgrid @lg/invoice-lines:items-start @lg/invoice-lines:border-0 @lg/invoice-lines:py-1"
            >
              <div className="min-w-0 flex-[1_0_100%]">
                <label htmlFor={`${id}d`} className={label}>
                  {labels.description}
                </label>
                <AutocompletePrimitive.Root
                  items={matches}
                  filteredItems={matches}
                  value={line.description}
                  itemToStringValue={(item: InvoiceSuggestion) => item.description}
                  onValueChange={(text, details) => {
                    // Escape closes the suggestions and never clears what was written: it can't be undone.
                    if (details.reason === "escape-key") return
                    const picked = details.reason === "item-press" ? suggestions.find((each) => each.description === text) : undefined
                    change(line.id, picked ? { description: picked.description, price: picked.price } : { description: text.replace(/\n/g, " ") })
                    if (picked) goTo(line.id, "quantity")
                  }}
                >
                  <div className="grid">
                    <span aria-hidden="true" className={cn(area, "invisible border border-transparent")}>
                      {line.description || " "}
                    </span>
                    <AutocompletePrimitive.Input
                      id={`${id}d`}
                      data-field="description"
                      aria-invalid={wrong === "description" || undefined}
                      aria-describedby={wrong ? `${id}e` : undefined}
                      onKeyDown={(event) => {
                        const list = event.currentTarget.getAttribute("aria-activedescendant")
                        if (event.key === "Enter" && !list) {
                          event.preventDefault()
                          goTo(line.id, "quantity")
                        }
                        if (event.key === "Backspace" && !line.description && !line.price && lines.length > 1) {
                          event.preventDefault()
                          remove(index, true)
                        }
                      }}
                      render={
                        <textarea
                          rows={1}
                          className={cn(
                            area,
                            "resize-none overflow-hidden rounded-lg border border-input bg-transparent transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
                          )}
                        />
                      }
                    />
                  </div>
                  {matches.length > 0 && (
                    <ComboboxContent className="min-w-(--anchor-width)">
                      <ComboboxList>
                        {(item: InvoiceSuggestion) => (
                          <ComboboxItem key={item.description} value={item} className="h-auto min-h-(--size-row) justify-between gap-4 py-1 pr-2">
                            <span className="min-w-0">{item.description}</span>
                            <span className="shrink-0 text-muted-foreground tabular-nums">{formatMoney(item.price, money)}</span>
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  )}
                </AutocompletePrimitive.Root>
              </div>
              <div className="min-w-0 flex-[1_1_--spacing(16)]">
                <label htmlFor={`${id}q`} className={label}>
                  {labels.quantity}
                </label>
                <AmountInput
                  id={`${id}q`}
                  data-field="quantity"
                  kind="number"
                  locale={locale}
                  value={line.quantity}
                  onValueChange={(quantity) => change(line.id, { quantity })}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter") return
                    event.preventDefault()
                    goTo(line.id, "price")
                  }}
                />
              </div>
              <div className="min-w-0 flex-[2_1_--spacing(28)]">
                <label htmlFor={`${id}p`} className={label}>
                  {labels.price}
                </label>
                <AmountInput
                  id={`${id}p`}
                  data-field="price"
                  locale={locale}
                  emptyZero
                  value={line.price}
                  aria-invalid={wrong === "price" || undefined}
                  aria-describedby={wrong ? `${id}e` : undefined}
                  onValueChange={(price) => change(line.id, { price })}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter") return
                    event.preventDefault()
                    if (index === lines.length - 1) add()
                    else goTo(lines[index + 1].id, "description")
                  }}
                />
              </div>
              {vatRates && (
                <div className="min-w-0 flex-[1_1_--spacing(18)]">
                  <label htmlFor={`${id}v`} className={label}>
                    {labels.vat}
                  </label>
                  <Select items={vatRates.map((rate) => ({ value: rate, label: `${rate}%` }))} value={line.vat ?? vat ?? vatRates[0]} onValueChange={(rate) => rate !== null && change(line.id, { vat: rate })}>
                    <SelectTrigger id={`${id}v`} className="w-full tabular-nums">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {vatRates.map((rate) => (
                        <SelectItem key={rate} value={rate}>
                          {rate}%
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <output aria-label={labels.amount} className="flex h-(--size-control) flex-[1_0_auto] items-center justify-end whitespace-nowrap tabular-nums">
                {formatMoney(lineAmount(line), money)}
              </output>
              <Button variant="ghost" size="icon" aria-label={labels.remove.replace("{line}", number)} onClick={() => remove(index)} className="size-(--size-control) text-muted-foreground hover:text-foreground">
                <TrashIcon />
              </Button>
              {wrong && (
                <FieldError id={`${id}e`} className="flex-[1_0_100%] @lg/invoice-lines:col-span-full">
                  {(wrong === "description" ? labels.needsDescription : labels.needsPrice).replace("{line}", number)}
                </FieldError>
              )}
            </div>
          )
        })}
      </div>
      <Button variant="outline" onClick={add} className="mt-2">
        <PlusIcon data-icon="inline-start" />
        {labels.add}
      </Button>
    </div>
  )
}

export { InvoiceLines, newLine, type InvoiceSuggestion }
