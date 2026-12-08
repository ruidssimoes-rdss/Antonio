"use client"

import * as React from "react"
import { format } from "date-fns"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { Calendar } from "@/components/ui/calendar"
import { InlineEdit } from "@/components/ui/inline-edit"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem } from "@/components/ui/select"

// Inspector: a record's properties as a dense two column grid, each value
// editable where it sits. Labels in a 112 column in the muted grey, values
// in the rest, one 28 row each (--size-row), 2 between rows. A value reads
// as plain text until the pointer is over it: the muted hover fills its row
// box (corners 6), and a click or Enter opens its editor in the same box,
// so nothing shifts.
// Editors, one per kind of value:
//   InspectorText    a line of text; Enter or leaving saves, Escape puts
//                    the old text back (Inline Edit underneath, so onSave
//                    may be async and return a message).
//   InspectorSelect  one of a set: a status, a person, a level. Each
//                    option may carry an icon (a Status Dot, an Avatar);
//                    an Avatar is drawn at 20, its initials at the tag size.
//   InspectorDate    a day, on the Calendar in a popover.
//   InspectorValue   a value that cannot change (an id, a created date),
//                    in the quiet grey, no hover.
// layout "stacked" puts each label over its value, for a panel under 280
// wide. Inside a Right Panel the Inspector replaces a Description List
// wherever the values can change.

type InspectorItemContext = { label: string }
const ItemContext = React.createContext<InspectorItemContext>({ label: "" })

function Inspector({
  className,
  layout = "columns",
  ...props
}: React.ComponentProps<"dl"> & { layout?: "columns" | "stacked" }) {
  return (
    <dl
      data-slot="inspector"
      data-layout={layout}
      className={cn(
        "group/inspector grid min-w-0 gap-y-0.5 text-sm",
        layout === "columns" ? "grid-cols-[minmax(0,--spacing(28))_minmax(0,1fr)] gap-x-3" : "grid-cols-1 gap-y-2",
        className
      )}
      {...props}
    />
  )
}

function InspectorItem({
  label,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { label: string; children: React.ReactNode }) {
  return (
    <ItemContext.Provider value={{ label }}>
      <div
        data-slot="inspector-item"
        className={cn(
          "col-span-full grid min-w-0 grid-cols-subgrid items-start",
          "group-data-[layout=stacked]/inspector:flex group-data-[layout=stacked]/inspector:flex-col group-data-[layout=stacked]/inspector:items-stretch group-data-[layout=stacked]/inspector:gap-0.5",
          className
        )}
        {...props}
      >
        <dt className="flex h-(--size-row) min-w-0 items-center truncate text-muted-foreground group-data-[layout=stacked]/inspector:h-auto group-data-[layout=stacked]/inspector:text-xs">
          {label}
        </dt>
        <dd className="min-w-0">{children}</dd>
      </div>
    </ItemContext.Provider>
  )
}

// The value's box at rest: the row height, text from 8 in, the muted hover.
// -mx-2 lines the text up with the column's edge, as Inline Edit does.
const valueBox =
  "-mx-2 flex h-(--size-row) w-full min-w-0 items-center gap-2 rounded-lg px-2 text-left text-sm text-foreground outline-none transition-colors duration-quick hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-muted disabled:pointer-events-none disabled:text-muted-foreground motion-reduce:transition-none [&_svg]:shrink-0"

const chevron =
  "ms-auto size-3.5 text-muted-foreground opacity-0 transition-opacity duration-quick group-hover/value:opacity-100 group-focus-visible/value:opacity-100 group-data-popup-open/value:opacity-100 motion-reduce:transition-none [@media(hover:none)]:opacity-100"

function Empty({ text }: { text: string }) {
  return <span className="min-w-0 flex-1 truncate text-quiet-foreground">{text}</span>
}

function InspectorText({
  placeholder = "Empty",
  className,
  ...props
}: Omit<React.ComponentProps<typeof InlineEdit>, "size" | "aria-label"> & { "aria-label"?: string }) {
  const { label } = React.useContext(ItemContext)
  return (
    <InlineEdit
      size="body"
      placeholder={placeholder}
      aria-label={props["aria-label"] ?? label}
      className={className}
      {...props}
    />
  )
}

// An Avatar in an option fits the 28 row: 20 across, initials at the tag size.
const optionIcon = "[&_[data-slot=avatar]]:size-5! [&_[data-slot=avatar-fallback]]:text-tag!"

type InspectorOption = { value: string; label: string; icon?: React.ReactNode }

function InspectorSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "None",
  disabled,
  className,
}: {
  options: InspectorOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const { label } = React.useContext(ItemContext)
  const [inner, setInner] = React.useState<string | null>(defaultValue ?? null)
  const current = value === undefined ? inner : value
  const chosen = options.find((option) => option.value === current)
  return (
    <Select
      value={current}
      onValueChange={(next) => {
        const picked = (next as string | null) ?? null
        if (value === undefined) setInner(picked)
        onValueChange?.(picked)
      }}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        data-slot="inspector-select"
        aria-label={chosen ? `${label}, ${chosen.label}` : label}
        className={cn("group/value", valueBox, className)}
      >
        {chosen ? (
          <span className={cn("flex min-w-0 flex-1 items-center gap-2", optionIcon)}>
            {chosen.icon}
            <span className="truncate">{chosen.label}</span>
          </span>
        ) : (
          <Empty text={placeholder} />
        )}
        <ChevronDownIcon className={chevron} />
      </SelectPrimitive.Trigger>
      <SelectContent align="start" alignItemWithTrigger={false} className="w-auto min-w-48">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className={cn("flex min-w-0 items-center gap-2", optionIcon)}>
              {option.icon}
              {option.label}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function InspectorDate({
  value,
  defaultValue,
  onValueChange,
  placeholder = "No date",
  dateFormat = "EEE d MMM yyyy",
  disabled,
  className,
}: {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (date: Date | null) => void
  placeholder?: string
  dateFormat?: string
  disabled?: boolean
  className?: string
}) {
  const { label } = React.useContext(ItemContext)
  const [inner, setInner] = React.useState<Date | null>(defaultValue ?? null)
  const date = value === undefined ? inner : value
  const [open, setOpen] = React.useState(false)
  const [month, setMonth] = React.useState<Date | undefined>(date ?? undefined)
  const text = date ? format(date, dateFormat) : undefined
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setMonth(date ?? undefined)
      }}
    >
      <PopoverTrigger
        data-slot="inspector-date"
        disabled={disabled}
        aria-label={text ? `${label}, ${text}` : label}
        className={cn("group/value tabular-nums", valueBox, className)}
      >
        {text ? <span className="min-w-0 flex-1 truncate">{text}</span> : <Empty text={placeholder} />}
        <ChevronDownIcon className={chevron} />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          required
          month={month}
          onMonthChange={setMonth}
          selected={date ?? undefined}
          onSelect={(next: Date | undefined) => {
            const picked = next ?? null
            if (value === undefined) setInner(picked)
            onValueChange?.(picked)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function InspectorValue({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="inspector-value"
      className={cn("flex h-(--size-row) min-w-0 items-center gap-1.5 truncate text-sm text-muted-foreground [&_svg]:shrink-0", className)}
      {...props}
    />
  )
}

export { Inspector, InspectorItem, InspectorText, InspectorSelect, InspectorDate, InspectorValue }
export type { InspectorOption }
