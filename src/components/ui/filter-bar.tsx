"use client"

import * as React from "react"
import { cn } from "cn"

import { createPortal } from "react-dom"

import { FilterLinesIcon, PlusIcon, XIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MenuGlide, useMenuGlide } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { useStageTheme } from "@/components/ui/stage-theme"

// Filter Bar: the filters on a list as removable chips, an Add filter
// button that opens a Popover of choices, and Clear all once anything is on.
// The bar is a labelled group; each chip's remove button names its filter.
// Beside other controls in a wrapping row it never folds into a column: it
// keeps its chips on one line and drops below them whole when there is no
// room, wrapping its chips only when a full line cannot hold them.

// size "default" sets the chips, Add filter and Clear all at the 28 control
// height, for a controls row where everything is one height (an app
// panel's); sm, the default, keeps them at 24.
const FilterBarSize = React.createContext<"sm" | "default">("sm")

function FilterBar({
  className,
  size = "sm",
  ...props
}: React.ComponentProps<"div"> & { size?: "sm" | "default" }) {
  return (
    <FilterBarSize.Provider value={size}>
      <div
        role="group"
        data-slot="filter-bar"
        data-size={size}
        className={cn("flex min-h-7 min-w-fit flex-wrap items-center gap-2", className)}
        {...props}
      />
    </FilterBarSize.Provider>
  )
}

// A chip: "Status: Built" on a secondary Badge, with a small remove button.
function FilterChip({
  field,
  value,
  onRemove,
  className,
}: {
  field: string
  value: string
  onRemove: () => void
  className?: string
}) {
  const size = React.useContext(FilterBarSize)
  return (
    <Badge
      variant="secondary"
      data-slot="filter-chip"
      className={cn("h-6 gap-1 pr-0.5 pl-2 text-xs font-normal", size === "default" && "h-7 pr-1 pl-2.5", className)}
    >
      <span className="text-muted-foreground">{field}:</span>
      <span className="font-medium">{value}</span>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label={`Remove filter ${field} ${value}`}
        onClick={onRemove}
        className="size-5 rounded-full text-muted-foreground hover:bg-secondary-hover hover:text-foreground"
      >
        <XIcon />
      </Button>
    </Badge>
  )
}

// Add filter: an outline button that opens the choices in a Popover.
// label names it otherwise ("Filters", on a phone).
function FilterAdd({
  children,
  open,
  onOpenChange,
  triggerRef,
  label = "Add filter",
}: {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  triggerRef?: React.Ref<HTMLButtonElement>
  label?: string
}) {
  const size = React.useContext(FilterBarSize)
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        ref={triggerRef}
        render={
          <Button variant="outline" size={size === "default" ? "default" : "sm"} className={cn("border-dashed", size === "sm" && "h-6")} />
        }
      >
        <PlusIcon data-icon="inline-start" />
        {label}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 gap-3 p-2">
        {children}
      </PopoverContent>
    </Popover>
  )
}

// One set of choices inside Add filter: a small heading and its values as
// pressed or unpressed buttons.
function FilterOptions({
  field,
  options,
  selected,
  onToggle,
}: {
  field: string
  options: string[]
  selected: string[]
  onToggle: (value: string) => void
}) {
  const id = React.useId()
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-0.5">
      <p id={id} className="px-2 pb-1 text-xs text-muted-foreground">
        {field}
      </p>
      {options.map((option) => {
        const on = selected.includes(option)
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(option)}
            className="flex h-7 items-center rounded-md px-2 text-left text-sm transition-colors duration-quick outline-none hover:bg-popover-accent aria-pressed:bg-popover-selected aria-pressed:font-medium"
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

function FilterClear({ className, ...props }: React.ComponentProps<typeof Button>) {
  const size = React.useContext(FilterBarSize)
  return (
    <Button
      variant="ghost"
      size={size === "default" ? "default" : "sm"}
      className={cn("text-muted-foreground", size === "sm" && "h-6", className)}
      {...props}
    >
      Clear all
    </Button>
  )
}

// Filter Query: the same filters, typed or picked, in one field. Each filter
// is a term, a field, an operator and a value, shown as an operator pill:
// "Status is Pending", "Amount > 500". Type key:value (status:pending),
// with an operator after the colon for numbers (amount:>500, amount:<=90)
// and ! for not (status:!refunded); quotes keep spaces in a value
// (instructor:"Miguel Costa"). Or click the field and pick: fields first,
// then their values, the same list the typing fills. The first suggestion
// shows ahead of the caret in quiet text; Tab takes it. Enter takes the
// highlighted suggestion, Space ends a finished term, Backspace on an empty
// field marks the last pill and a second press removes it. A pill's
// operator cycles on click; its value puts the term back in the field to
// edit. The live count at the end rolls to the new number of rows.
// Terms on one field with "is" match any of them; every other term must
// match too (filterQueryMatch).

type FilterOperator = "is" | "not" | "gt" | "gte" | "lt" | "lte" | "has"

type FilterField<TRow = never> = {
  // What is typed before the colon: "status".
  key: string
  // What the pill and the list show: "Status".
  label: string
  // option: one of options (the default when options are given). number:
  // compared with > < >= <=. text: matched by what it contains.
  kind?: "option" | "number" | "text"
  options?: string[]
  // Reads the value off a row for filterQueryMatch (row[key] by default).
  get?: (row: TRow) => unknown
}

type FilterTerm = { field: string; operator: FilterOperator; value: string }

const filterQueryLabels = {
  placeholder: "Add filter",
  placeholderMore: "Add filter",
  filters: "Filters",
  clear: "Clear filters",
  remove: "Remove filter {term}",
  editValue: "Edit {term}",
  changeOperator: "Change operator, now {operator}",
  count: "{count} of {total} {noun}",
  suggestions: "Suggestions",
  noField: "No field called {key}",
  needsNumber: "{field} needs a number",
  noValue: "No {field} called {value}",
  moreThan: "more than",
  lessThan: "less than",
  atLeast: "at least",
  atMost: "at most",
  contains: "contains",
}

type FilterQueryLabels = Record<keyof typeof filterQueryLabels, string>

const operatorText: Record<FilterOperator, string> = {
  is: "is",
  not: "is not",
  gt: ">",
  gte: "≥",
  lt: "<",
  lte: "≤",
  has: "has",
}

const operatorSymbol: Record<FilterOperator, string> = {
  is: "",
  not: "!",
  gt: ">",
  gte: ">=",
  lt: "<",
  lte: "<=",
  has: "",
}

const operatorsFor = {
  option: ["is", "not"],
  number: ["is", "gt", "gte", "lt", "lte"],
  text: ["has", "not"],
} satisfies Record<string, FilterOperator[]>

function kindOf<TRow>(field: FilterField<TRow>) {
  return field.kind ?? (field.options ? "option" : "text")
}

function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ""))
}

function quote(value: string) {
  return /\s/.test(value) ? `"${value}"` : value
}

// A term as it is typed: status:pending, amount:>500.
function termText<TRow>(term: FilterTerm, fields: FilterField<TRow>[]) {
  const field = fields.find((f) => f.key === term.field)
  const symbol = term.operator === "not" ? "!" : field && kindOf(field) === "number" ? operatorSymbol[term.operator] : ""
  return `${term.field}:${symbol}${quote(term.value)}`
}

// A term as it is read: "Status is Pending".
function termLabel<TRow>(term: FilterTerm, fields: FilterField<TRow>[]) {
  const field = fields.find((f) => f.key === term.field)
  return `${field?.label ?? term.field} ${operatorText[term.operator]} ${term.value}`
}

function findField<TRow>(fields: FilterField<TRow>[], key: string) {
  const k = key.toLowerCase()
  return fields.find((f) => f.key.toLowerCase() === k || f.label.toLowerCase().replace(/\s+/g, "") === k)
}

type Draft<TRow> =
  | { stage: "field"; query: string }
  | { stage: "value"; field: FilterField<TRow>; operator: FilterOperator | null; value: string; quoted: boolean; open: boolean }
  | { stage: "unknown"; key: string }

// Reads what is typed so far.
function readDraft<TRow>(text: string, fields: FilterField<TRow>[]): Draft<TRow> {
  const at = text.indexOf(":")
  if (at === -1) return { stage: "field", query: text.trim() }
  const field = findField(fields, text.slice(0, at).trim())
  if (!field) return { stage: "unknown", key: text.slice(0, at).trim() }
  let rest = text.slice(at + 1)
  let operator: FilterOperator | null = null
  const kind = kindOf(field)
  const match = /^(!|>=|<=|>|<|=)/.exec(rest)
  if (match) {
    const symbol = match[1]
    rest = rest.slice(symbol.length)
    if (symbol === "!") operator = "not"
    else if (kind === "number") operator = symbol === ">=" ? "gte" : symbol === "<=" ? "lte" : symbol === ">" ? "gt" : symbol === "<" ? "lt" : "is"
  }
  const quoted = rest.startsWith('"')
  const open = quoted && !(rest.length > 1 && rest.endsWith('"'))
  const value = quoted ? rest.replace(/^"|"$/g, "") : rest
  return { stage: "value", field, operator, value, quoted, open }
}

// A finished term from a draft, or why it is not one.
function termOf<TRow>(draft: Draft<TRow>, labels: FilterQueryLabels): { term?: FilterTerm; error?: string } {
  if (draft.stage === "unknown") return { error: fill(labels.noField, { key: draft.key }) }
  if (draft.stage !== "value") return {}
  const { field, value } = draft
  const v = value.trim()
  if (!v) return {}
  const kind = kindOf(field)
  if (kind === "number") {
    if (!Number.isFinite(Number(v))) return { error: fill(labels.needsNumber, { field: field.label }) }
    return { term: { field: field.key, operator: draft.operator ?? "is", value: v } }
  }
  if (kind === "option") {
    const option = field.options?.find((o) => o.toLowerCase() === v.toLowerCase())
    if (!option) return { error: fill(labels.noValue, { field: field.label.toLowerCase(), value: v }) }
    return { term: { field: field.key, operator: draft.operator === "not" ? "not" : "is", value: option } }
  }
  return { term: { field: field.key, operator: draft.operator === "not" ? "not" : "has", value: v } }
}

// Splits pasted text into terms' texts, keeping quoted values whole.
function splitTerms(text: string) {
  return text.match(/(?:[^\s"]+|"[^"]*")+/g) ?? []
}

type Suggestion =
  | { id: string; kind: "fill"; text: string; label: string; detail?: string }
  | { id: string; kind: "term"; term: FilterTerm; label: string; detail?: string }

function suggest<TRow>(text: string, fields: FilterField<TRow>[], terms: FilterTerm[], labels: FilterQueryLabels) {
  const draft = readDraft(text, fields)
  const items: Suggestion[] = []
  if (draft.stage === "field") {
    const q = draft.query.toLowerCase()
    for (const field of fields) {
      if (!q || field.key.toLowerCase().startsWith(q) || field.label.toLowerCase().startsWith(q))
        items.push({ id: `f-${field.key}`, kind: "fill", text: `${field.key}:`, label: field.label, detail: `${field.key}:` })
    }
  } else if (draft.stage === "value") {
    const { field } = draft
    const kind = kindOf(field)
    const v = draft.value.trim().toLowerCase()
    if (kind === "option") {
      const operator = draft.operator === "not" ? "not" : "is"
      for (const option of field.options ?? []) {
        const on = terms.some((t) => t.field === field.key && t.value === option && t.operator === operator)
        if (on) continue
        if (!v || option.toLowerCase().startsWith(v) || option.toLowerCase().includes(v))
          items.push({
            id: `v-${option}`,
            kind: "term",
            term: { field: field.key, operator, value: option },
            label: option,
            detail: operator === "not" ? operatorText.not : undefined,
          })
      }
      // Starts-with first, so the quiet completion is the first row.
      items.sort((a, b) => Number(!a.label.toLowerCase().startsWith(v)) - Number(!b.label.toLowerCase().startsWith(v)))
    } else if (kind === "number" && !v && !draft.operator) {
      const words: [FilterOperator, string][] = [
        ["gt", labels.moreThan],
        ["lt", labels.lessThan],
        ["gte", labels.atLeast],
        ["lte", labels.atMost],
      ]
      for (const [operator, word] of words)
        items.push({ id: `o-${operator}`, kind: "fill", text: `${field.key}:${operatorSymbol[operator]}`, label: `${field.label} ${operatorText[operator]}`, detail: word })
    } else {
      const { term } = termOf(draft, labels)
      if (term) items.push({ id: "t", kind: "term", term, label: termLabel(term, fields) })
    }
  }
  return { draft, items }
}

// Whether a row passes every term. Terms on one field with "is" match any
// of their values; all other terms must each match.
function filterQueryMatch<TRow>(row: TRow, terms: FilterTerm[], fields: FilterField<TRow>[]) {
  const anyOf = new Map<string, FilterTerm[]>()
  for (const term of terms) {
    if (term.operator === "is") anyOf.set(term.field, [...(anyOf.get(term.field) ?? []), term])
    else if (!matchTerm(row, term, fields)) return false
  }
  for (const group of anyOf.values()) if (!group.some((term) => matchTerm(row, term, fields))) return false
  return true
}

function matchTerm<TRow>(row: TRow, term: FilterTerm, fields: FilterField<TRow>[]) {
  const field = fields.find((f) => f.key === term.field)
  if (!field) return true
  const raw = field.get ? field.get(row) : (row as Record<string, unknown>)[field.key]
  const kind = kindOf(field)
  if (kind === "number") {
    const a = Number(raw)
    const b = Number(term.value)
    switch (term.operator) {
      case "gt":
        return a > b
      case "gte":
        return a >= b
      case "lt":
        return a < b
      case "lte":
        return a <= b
      case "not":
        return a !== b
      default:
        return a === b
    }
  }
  const text = String(raw ?? "").toLowerCase()
  const value = term.value.toLowerCase()
  if (kind === "option") return term.operator === "not" ? text !== value : text === value
  return term.operator === "not" ? !text.includes(value) : text.includes(value)
}

function FilterQuery<TRow = never>({
  fields,
  value: valueProp,
  defaultValue,
  onValueChange,
  count,
  total,
  noun = "rows",
  labels: labelsSet,
  className,
  "aria-label": ariaLabel,
}: {
  fields: FilterField<TRow>[]
  value?: FilterTerm[]
  defaultValue?: FilterTerm[]
  onValueChange?: (terms: FilterTerm[]) => void
  // The rows the terms leave, of total, for the live count at the end.
  count?: number
  total?: number
  noun?: string
  labels?: Partial<FilterQueryLabels>
  className?: string
  "aria-label"?: string
}) {
  const labels = { ...filterQueryLabels, ...labelsSet }
  const [own, setOwn] = React.useState<FilterTerm[]>(defaultValue ?? [])
  const terms = valueProp ?? own
  const setTerms = (next: FilterTerm[]) => {
    if (valueProp === undefined) setOwn(next)
    onValueChange?.(next)
  }

  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(0)
  const [armed, setArmed] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const frame = React.useRef<HTMLDivElement>(null)
  const listId = React.useId()
  const glide = useMenuGlide<HTMLDivElement>()
  const stage = useStageTheme()

  const { draft, items } = suggest(text, fields, terms, labels)
  const error = termOf(draft, labels).error
  const at = Math.min(active, items.length - 1)

  // The quiet completion: the rest of the first suggestion, when what is
  // typed is its start.
  const first = items[0]
  const firstText = first ? (first.kind === "fill" ? first.text : termText(first.term, fields)) : ""
  const ghost = text && firstText.toLowerCase().startsWith(text.toLowerCase()) ? firstText.slice(text.length) : ""

  const add = (term: FilterTerm) => {
    const same = (t: FilterTerm) => t.field === term.field && t.operator === term.operator && t.value === term.value
    if (!terms.some(same)) setTerms([...terms, term])
    setText("")
    setActive(0)
  }

  const take = (item: Suggestion) => {
    if (item.kind === "term") add(item.term)
    else {
      setText(item.text)
      setActive(0)
    }
    setOpen(true)
    input.current?.focus()
  }

  // Commits the typed term, if it is a finished one.
  const commit = () => {
    const { term } = termOf(draft, labels)
    if (term) add(term)
    return Boolean(term)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Backspace") setArmed(false)
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      if (!open) return setOpen(true)
      if (!items.length) return
      setActive((at + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length)
    } else if (event.key === "Enter") {
      event.preventDefault()
      if (open && items[at]) take(items[at])
      else commit()
    } else if (event.key === "Tab" && ghost) {
      event.preventDefault()
      const done = text + ghost
      if (first?.kind === "term") add(first.term)
      else setText(done)
    } else if (event.key === " " && draft.stage === "value" && !(draft.quoted && draft.open)) {
      if (commit()) event.preventDefault()
    } else if (event.key === "Escape") {
      if (open) setOpen(false)
      else setText("")
    } else if (event.key === "Backspace" && text === "" && terms.length) {
      event.preventDefault()
      if (armed) {
        setTerms(terms.slice(0, -1))
        setArmed(false)
      } else setArmed(true)
    }
  }

  const onPaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text")
    const parts = splitTerms(text + pasted)
    if (parts.length < 2) return
    event.preventDefault()
    const found: FilterTerm[] = []
    let left = ""
    for (const part of parts) {
      const { term } = termOf(readDraft(part, fields), labels)
      if (term) found.push(term)
      else left = left ? `${left} ${part}` : part
    }
    setTerms([...terms, ...found])
    setText(left)
  }

  const cycle = (index: number) => {
    const term = terms[index]
    const field = fields.find((f) => f.key === term.field)
    if (!field) return
    const list: FilterOperator[] = operatorsFor[kindOf(field)]
    const next = list[(list.indexOf(term.operator) + 1) % list.length]
    setTerms(terms.map((t, i) => (i === index ? { ...t, operator: next } : t)))
  }

  const edit = (index: number) => {
    const term = terms[index]
    setTerms(terms.filter((_, i) => i !== index))
    setText(termText(term, fields))
    setOpen(true)
    input.current?.focus()
  }

  // The list hangs under the field, in a portal so a box that clips never
  // cuts it, and follows the field while the page scrolls.
  const [place, setPlace] = React.useState<{ top: number; left: number; width: number } | null>(null)
  const showList = open && (items.length > 0 || Boolean(error))
  React.useLayoutEffect(() => {
    if (!showList) return
    const measure = () => {
      const box = frame.current?.getBoundingClientRect()
      const caret = input.current?.getBoundingClientRect()
      if (!box || !caret) return
      const width = Math.min(288, box.width)
      const left = Math.max(box.left, Math.min(caret.left - 8, box.right - width))
      setPlace({ top: box.bottom + 6, left, width })
    }
    measure()
    window.addEventListener("scroll", measure, true)
    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("scroll", measure, true)
      window.removeEventListener("resize", measure)
    }
  }, [showList, terms.length, text])

  const optionId = (item: Suggestion) => `${listId}-${item.id}`
  const live = count !== undefined && total !== undefined

  return (
    <div
      ref={frame}
      role="group"
      aria-label={ariaLabel ?? labels.filters}
      data-slot="filter-query"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) {
          event.preventDefault()
          input.current?.focus()
          setOpen(true)
        }
      }}
      className={cn(
        "flex min-h-7 w-full min-w-0 cursor-text items-start gap-1 rounded-lg border border-input py-0.5 pr-0.5 pl-2 transition-colors duration-quick ease-even focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30",
        className
      )}
    >
      <FilterLinesIcon className="pointer-events-none mt-1 mr-1 size-4 shrink-0 text-muted-foreground" />
      {/* Pills and the field wrap; the count and Clear stay on the first line. */}
      <div
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) {
            event.preventDefault()
            input.current?.focus()
            setOpen(true)
          }
        }}
        className="flex min-w-0 flex-1 flex-wrap items-center gap-1"
      >
        {terms.map((term, index) => {
          const field = fields.find((f) => f.key === term.field)
          const label = termLabel(term, fields)
          return (
            <span
              key={`${term.field}-${term.operator}-${term.value}`}
              data-slot="filter-term"
              data-armed={armed && index === terms.length - 1 ? "" : undefined}
              className="inline-flex h-5 max-w-full items-center rounded-md bg-secondary text-xs text-secondary-foreground ring-ring/50 transition-shadow duration-quick data-armed:ring-2"
            >
              <span className="truncate pl-1.5 text-muted-foreground">{field?.label ?? term.field}</span>
              <button
                type="button"
                tabIndex={-1}
                aria-label={fill(labels.changeOperator, { operator: operatorText[term.operator] })}
                onClick={() => cycle(index)}
                className="h-full rounded-sm px-1 text-muted-foreground tabular-nums outline-none hover:bg-secondary-hover hover:text-foreground"
              >
                {operatorText[term.operator]}
              </button>
              <button
                type="button"
                tabIndex={-1}
                aria-label={fill(labels.editValue, { term: label })}
                onClick={() => edit(index)}
                className="h-full truncate rounded-sm px-0.5 font-medium tabular-nums outline-none hover:bg-secondary-hover"
              >
                {term.value}
              </button>
              <button
                type="button"
                aria-label={fill(labels.remove, { term: label })}
                onClick={() => {
                  setTerms(terms.filter((_, i) => i !== index))
                  input.current?.focus()
                }}
                className="ml-0.5 flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-secondary-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:size-3"
              >
                <XIcon />
              </button>
            </span>
          )
        })}
        {/* The field grows with its text; the quiet completion sits in the
            same cell, under the input, after a hidden copy of the text. */}
        <span className="relative inline-grid h-6 min-w-20 flex-1 items-center text-sm">
          <span aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 truncate whitespace-pre">
            <span className="invisible">{text}</span>
            <span className="text-muted-foreground">{ghost}</span>
          </span>
          <input
            ref={input}
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="both"
            aria-activedescendant={showList && items[at] ? optionId(items[at]) : undefined}
            aria-invalid={error ? true : undefined}
            aria-label={ariaLabel ?? labels.filters}
            autoComplete="off"
            spellCheck={false}
            value={text}
            placeholder={terms.length ? labels.placeholderMore : labels.placeholder}
            onChange={(event) => {
              setText(event.target.value)
              setActive(0)
              setOpen(true)
              setArmed(false)
            }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onBlur={() => {
              setOpen(false)
              setArmed(false)
            }}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
            className="col-start-1 row-start-1 h-6 w-full min-w-0 bg-transparent max-md:pointer-coarse:text-base outline-none placeholder:text-muted-foreground"
          />
        </span>
      </div>
      {live && (
        <span className="flex h-6 shrink-0 items-center gap-1 px-1.5 text-xs text-muted-foreground tabular-nums">
          <span aria-hidden="true" className="flex items-center gap-1">
            <RollingCounter value={count} className="text-foreground" aria-hidden="true" />
            {/* On a phone the noun drops, so the pills keep the room. */}
            <span className="max-sm:hidden">{fill(labels.count, { count: "", total, noun }).trim()}</span>
            <span className="sm:hidden">{fill(labels.count, { count: "", total, noun: "" }).trim()}</span>
          </span>
          <span className="sr-only" aria-live="polite">
            {fill(labels.count, { count, total, noun })}
          </span>
        </span>
      )}
      {terms.length > 0 && (
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={labels.clear}
          onClick={() => {
            setTerms([])
            setText("")
            input.current?.focus()
          }}
          className="size-6 shrink-0 text-muted-foreground"
        >
          <XIcon />
        </Button>
      )}
      {showList &&
        place &&
        createPortal(
          <div className={stage}>
            <div
              ref={glide}
              id={listId}
              role="listbox"
              aria-label={labels.suggestions}
              data-slot="filter-query-list"
              onPointerDown={(event) => event.preventDefault()}
              style={{ top: place.top, left: place.left, width: place.width }}
              className="fixed z-50 max-h-72 animate-in overflow-y-auto overscroll-contain rounded-xl border border-popover-border bg-popover p-1.5 text-sm text-popover-foreground shadow-paper duration-quick ease-even fade-in-0"
            >
              <MenuGlide />
              {items.map((item, index) => (
                <div
                  key={item.id}
                  id={optionId(item)}
                  role="option"
                  aria-selected={index === at}
                  data-highlighted={index === at ? "" : undefined}
                  onPointerMove={() => index !== at && setActive(index)}
                  onClick={() => take(item)}
                  className="relative flex h-(--size-row) cursor-default items-center justify-between gap-3 rounded-md px-2 select-none"
                >
                  <span className="truncate">{item.label}</span>
                  {item.detail && <span className="shrink-0 text-xs text-muted-foreground">{item.detail}</span>}
                </div>
              ))}
              {error && items.length === 0 && <p className="px-2 py-1.5 text-xs text-muted-foreground">{error}</p>}
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

export {
  FilterBar,
  FilterChip,
  FilterAdd,
  FilterOptions,
  FilterClear,
  FilterQuery,
  filterQueryMatch,
  filterQueryLabels,
}
export type { FilterField, FilterOperator, FilterTerm, FilterQueryLabels }
