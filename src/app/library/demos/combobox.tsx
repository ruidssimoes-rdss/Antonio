"use client"

import * as React from "react"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxScope,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

import { PlusIcon, SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Combobox as ComboboxPrimitive } from "@base-ui/react"

import { Row } from "./row"

const schools = ["Baleal", "Carcavelos", "Costa da Caparica", "Ericeira", "Nazaré", "Peniche", "Sagres"]

function SchoolList() {
  return (
    <ComboboxContent>
      <ComboboxEmpty>No schools found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  )
}

const extras = [
  "Board hire",
  "Wetsuit hire",
  "Photos from the beach",
  "Video analysis",
  "Transfer from Lisbon",
  "Lunch on the beach",
  "Private instructor",
  "Rash vest",
]

type Extra = { value: string; create?: boolean }

// A searchable menu opened from any button: the search, a scope line with
// the count, the list, and a create row when nothing matches exactly.
function ExtraPicker() {
  const [value, setValue] = React.useState<string | null>(null)
  const [query, setQuery] = React.useState("")
  const [list, setList] = React.useState(extras)
  const needle = query.trim().toLowerCase()
  const found = list.filter((item) => item.toLowerCase().includes(needle))
  const exact = list.some((item) => item.toLowerCase() === needle)
  const items: Extra[] = [
    ...found.map((item) => ({ value: item })),
    ...(needle && !exact ? [{ value: query.trim(), create: true }] : []),
  ]
  return (
    <Combobox<Extra>
      items={items}
      filter={null}
      itemToStringLabel={(item) => item.value}
      itemToStringValue={(item) => item.value}
      isItemEqualToValue={(a, b) => a.value === b.value}
      value={value ? { value } : null}
      onValueChange={(item) => {
        if (!item) return
        if (item.create) setList((now) => [...now, item.value])
        setValue(item.value)
        setQuery("")
      }}
      inputValue={query}
      onInputValueChange={setQuery}
    >
      <ComboboxTrigger render={<Button variant="chip" empty={!value} />}>
        {value ?? "Add an extra"}
      </ComboboxTrigger>
      <ComboboxContent className="w-64">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <ComboboxPrimitive.Input render={<InputGroupInput />} placeholder="Search extras" aria-label="Search extras" />
        </InputGroup>
        <ComboboxScope count={found.length}>Extras for this booking</ComboboxScope>
        <ComboboxList>
          {(item: Extra) =>
            item.create ? (
              <React.Fragment key="create">
                {found.length > 0 && <ComboboxSeparator />}
                <ComboboxItem value={item}>
                  <PlusIcon className="text-muted-foreground" />
                  <span className="truncate">Add “{item.value}” as an extra</span>
                </ComboboxItem>
              </React.Fragment>
            ) : (
              <ComboboxItem key={item.value} value={item}>
                {item.value}
              </ComboboxItem>
            )
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function ComboboxDemo() {
  const anchor = useComboboxAnchor()

  return (
    <>
    <Row label="Default">
      <Combobox items={schools}>
        <ComboboxInput placeholder="Find a school" />
        <SchoolList />
      </Combobox>
    </Row>
    <Row label="With clear button">
      <Combobox items={schools} defaultValue="Ericeira">
        <ComboboxInput placeholder="Find a school" showClear />
        <SchoolList />
      </Combobox>
    </Row>
    <Row label="Multiple">
      <Combobox
        multiple
        autoHighlight
        items={schools}
        defaultValue={["Ericeira", "Baleal"]}
      >
        <ComboboxChips ref={anchor} className="w-full max-w-sm">
          <ComboboxValue>
            {(values: string[]) => (
              <React.Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="Add a school" />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No schools found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Row>
    <Row label="From a button: scope, count and a create row" id="from-a-button">
      <ExtraPicker />
    </Row>
    <Row label="Disabled">
      <Combobox items={schools}>
        <ComboboxInput placeholder="Find a school" disabled />
        <SchoolList />
      </Combobox>
    </Row>
    <Row label="Invalid">
      <Combobox items={schools}>
        <ComboboxInput placeholder="Find a school" aria-invalid="true" />
        <SchoolList />
      </Combobox>
    </Row>
    </>
  )
}

export { ComboboxDemo }
