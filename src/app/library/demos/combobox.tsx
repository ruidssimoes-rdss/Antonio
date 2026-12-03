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
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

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
