"use client"

import * as React from "react"

import {
  FilterAdd,
  FilterBar,
  FilterChip,
  FilterClear,
  FilterOptions,
  FilterQuery,
  filterQueryMatch,
  type FilterField,
  type FilterTerm,
} from "@/components/ui/filter-bar"
import { Kbd } from "@/components/ui/kbd"

import { sampleBookings, type SampleBooking } from "./bookings-sample"
import { demoColumns, Row } from "./row"

const queryFields: FilterField<SampleBooking>[] = [
  { key: "status", label: "Status", options: ["Confirmed", "Pending", "Weather hold", "Refunded"] },
  { key: "lesson", label: "Lesson", options: ["Beginner", "Improver", "Private"] },
  { key: "school", label: "School", options: ["Ericeira", "Peniche", "Carcavelos", "Costa da Caparica", "Nazaré", "Sagres"] },
  { key: "amount", label: "Amount", kind: "number" },
  { key: "student", label: "Student", kind: "text" },
]

function QueryDemo({ initial }: { initial: FilterTerm[] }) {
  const [terms, setTerms] = React.useState<FilterTerm[]>(initial)
  const count = sampleBookings.filter((row) => filterQueryMatch(row, terms, queryFields)).length
  return (
    <div className="flex w-full flex-col gap-3">
      <FilterQuery
        aria-label="Filter bookings"
        fields={queryFields}
        value={terms}
        onValueChange={setTerms}
        count={count}
        total={sampleBookings.length}
        noun="bookings"
      />
      <p className="text-xs text-muted-foreground">
        Type <Kbd>status:pending</Kbd> or <Kbd>amount:&gt;50</Kbd>, or click the field and pick.
      </p>
    </div>
  )
}

const fields = [
  { field: "Status", options: ["Confirmed", "Weather hold", "Refunded"] },
  { field: "Lesson", options: ["Beginner", "Improver", "Private"] },
  { field: "Instructor", options: ["Miguel Costa", "Unassigned"] },
]

type Filter = { field: string; value: string }

function FilterBarDemo() {
  const [filters, setFilters] = React.useState<Filter[]>([
    { field: "Status", value: "Weather hold" },
    { field: "Instructor", value: "Miguel Costa" },
  ])
  const add = React.useRef<HTMLButtonElement>(null)

  const toggle = (field: string, value: string) =>
    setFilters((current) =>
      current.some((f) => f.field === field && f.value === value)
        ? current.filter((f) => !(f.field === field && f.value === value))
        : [...current, { field, value }]
    )

  // A removed chip takes its button with it, so focus moves to Add filter.
  const remove = (filter: Filter) => {
    toggle(filter.field, filter.value)
    add.current?.focus()
  }

  return (
    <div className={demoColumns.xl}>
      <Row label="Typed or picked, with a live count" id="query">
        <QueryDemo
          initial={[
            { field: "status", operator: "is", value: "Pending" },
            { field: "amount", operator: "gt", value: "50" },
          ]}
        />
      </Row>
      <Row label="Typed, nothing on yet">
        <QueryDemo initial={[]} />
      </Row>
      <Row label="Active filters, add filter, Clear all">
        <div className="flex w-full flex-col gap-3">
          <FilterBar aria-label="Filters for bookings">
            {filters.map((filter) => (
              <FilterChip
                key={`${filter.field}-${filter.value}`}
                field={filter.field}
                value={filter.value}
                onRemove={() => remove(filter)}
              />
            ))}
            <FilterAdd triggerRef={add}>
              {fields.map(({ field, options }) => (
                <FilterOptions
                  key={field}
                  field={field}
                  options={options}
                  selected={filters.filter((f) => f.field === field).map((f) => f.value)}
                  onToggle={(value) => toggle(field, value)}
                />
              ))}
            </FilterAdd>
            {filters.length > 0 && (
              <FilterClear
                onClick={() => {
                  setFilters([])
                  add.current?.focus()
                }}
              />
            )}
          </FilterBar>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {filters.length === 0 ? "Showing all 104 bookings" : `${filters.length} ${filters.length === 1 ? "filter" : "filters"} on`}
          </p>
        </div>
      </Row>
      <Row label="No filters yet">
        <FilterBar aria-label="Filters for schools">
          <FilterAdd>
            <FilterOptions field="Place" options={["Ericeira", "Peniche"]} selected={[]} onToggle={() => {}} />
          </FilterAdd>
        </FilterBar>
      </Row>
    </div>
  )
}

export { FilterBarDemo }
