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

const pieces = ["Button", "Card", "Dialog", "Select", "Table", "Tabs"]

function PieceList() {
  return (
    <ComboboxContent>
      <ComboboxEmpty>No pieces found.</ComboboxEmpty>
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
      <Combobox items={pieces}>
        <ComboboxInput placeholder="Find a piece" />
        <PieceList />
      </Combobox>
    </Row>
    <Row label="With clear button">
      <Combobox items={pieces} defaultValue="Button">
        <ComboboxInput placeholder="Find a piece" showClear />
        <PieceList />
      </Combobox>
    </Row>
    <Row label="Multiple">
      <Combobox
        multiple
        autoHighlight
        items={pieces}
        defaultValue={["Button", "Card"]}
      >
        <ComboboxChips ref={anchor} className="w-full max-w-sm">
          <ComboboxValue>
            {(values: string[]) => (
              <React.Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="Add a piece" />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No pieces found.</ComboboxEmpty>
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
      <Combobox items={pieces}>
        <ComboboxInput placeholder="Find a piece" disabled />
        <PieceList />
      </Combobox>
    </Row>
    <Row label="Invalid">
      <Combobox items={pieces}>
        <ComboboxInput placeholder="Find a piece" aria-invalid="true" />
        <PieceList />
      </Combobox>
    </Row>
    </>
  )
}

export { ComboboxDemo }
