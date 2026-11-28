"use client"

import * as React from "react"

import { SearchIcon } from "@/components/icons"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteHighlight,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"

import { Row } from "./row"

const topics = [
  "Beginner lessons", "Board hire", "Booking changes", "Cancel a booking", "Change instructor", "Gift cards",
  "Group lessons", "Improver lessons", "Instructors", "Invoices", "Lesson times", "Meeting point", "Payouts",
  "Private lessons", "Refunds", "Reschedule a lesson", "Safety in the water", "Schools", "Surf levels",
  "Swell forecast", "Tide times", "Weather holds", "Wetsuit sizes",
]

const spots = ["Baleal", "Carcavelos", "Costa da Caparica", "Ericeira", "Nazaré", "Peniche", "Sagres"]

function TopicAutocomplete({ defaultValue = "", label }: { defaultValue?: string; label: string }) {
  const [query, setQuery] = React.useState(defaultValue)
  return (
    <Autocomplete items={topics} value={query} onValueChange={setQuery}>
      <AutocompleteInput aria-label={label} placeholder="Search help">
        <SearchIcon />
      </AutocompleteInput>
      <AutocompleteContent>
        <AutocompleteEmpty>No topic matches. The text stays as typed.</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              <AutocompleteHighlight text={item} query={query} />
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}

function SpotAutocomplete() {
  const [query, setQuery] = React.useState("")
  return (
    <Autocomplete items={spots} value={query} onValueChange={setQuery} autoHighlight>
      <AutocompleteInput aria-label="Spot" placeholder="Spot" className="w-64" />
      <AutocompleteContent>
        <AutocompleteEmpty>No spot matches. The text stays as typed.</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              <AutocompleteHighlight text={item} query={query} />
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}

function AutocompleteDemo() {
  return (
    <>
      <Row label="Suggestions filter as typed, the match in weight 500">
        <TopicAutocomplete label="Help topic" />
      </Row>
      <Row label="Free text kept">
        <TopicAutocomplete label="Help topic, free text" defaultValue="Surf camp" />
      </Row>
      <Row label="First match highlighted, Enter fills it in">
        <SpotAutocomplete />
      </Row>
      <Row label="Disabled">
        <Autocomplete items={topics} disabled>
          <AutocompleteInput aria-label="Help topic, disabled" placeholder="Search help" disabled>
            <SearchIcon />
          </AutocompleteInput>
        </Autocomplete>
      </Row>
    </>
  )
}

export { AutocompleteDemo }
