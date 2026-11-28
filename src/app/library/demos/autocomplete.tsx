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

const pieces = [
  "Accordion", "Autocomplete", "Badge", "Button", "Calendar", "Card", "Checkbox", "Combobox", "Date Picker",
  "Dialog", "File Upload", "Inline Edit", "Input", "Input Group", "Number Field", "Password Input", "Popover",
  "Range Slider", "Rating", "Search Input", "Segmented Control", "Select", "Slider", "Table", "Tabs",
  "Tags Input", "Time Picker", "Toast", "Tooltip",
]

const cities = ["Aveiro", "Braga", "Coimbra", "Évora", "Faro", "Funchal", "Lisboa", "Porto", "Setúbal", "Viseu"]

function PieceAutocomplete({ defaultValue = "", label }: { defaultValue?: string; label: string }) {
  const [query, setQuery] = React.useState(defaultValue)
  return (
    <Autocomplete items={pieces} value={query} onValueChange={setQuery}>
      <AutocompleteInput aria-label={label} placeholder="Name a piece">
        <SearchIcon />
      </AutocompleteInput>
      <AutocompleteContent>
        <AutocompleteEmpty>No piece matches. The text stays as typed.</AutocompleteEmpty>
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

function CityAutocomplete() {
  const [query, setQuery] = React.useState("")
  return (
    <Autocomplete items={cities} value={query} onValueChange={setQuery} autoHighlight>
      <AutocompleteInput aria-label="City" placeholder="City" className="w-64" />
      <AutocompleteContent>
        <AutocompleteEmpty>No city matches. The text stays as typed.</AutocompleteEmpty>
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
        <PieceAutocomplete label="Piece" />
      </Row>
      <Row label="Free text kept">
        <PieceAutocomplete label="Piece, free text" defaultValue="Colour Wheel" />
      </Row>
      <Row label="First match highlighted, Enter fills it in">
        <CityAutocomplete />
      </Row>
      <Row label="Disabled">
        <Autocomplete items={pieces} disabled>
          <AutocompleteInput aria-label="Piece, disabled" placeholder="Name a piece" disabled>
            <SearchIcon />
          </AutocompleteInput>
        </Autocomplete>
      </Row>
    </>
  )
}

export { AutocompleteDemo }
