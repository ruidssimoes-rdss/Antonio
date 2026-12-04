"use client"

import * as React from "react"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { NavItem, NavList } from "@/components/ui/nav-item"
import { ScrollEdge, ScrollProgress } from "@/components/ui/scroll-progress"
import { Text } from "@/components/ui/text"

// Scratch page (4 Dec): the waveform scroll inside a frame, on a menu's list
// and on a table that scrolls both ways. Not linked from the site.

const schools = ["Ericeira", "Peniche", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres", "Baleal", "Arrifana", "Guincho", "Matosinhos"]
const options = Array.from({ length: 36 }, (_, i) => `${schools[i % schools.length]}, group ${Math.floor(i / schools.length) + 1}`)

type Row = Record<string, string>
const columnsNames = ["Student", "School", "Instructor", "Lesson", "When", "Status", "Payment", "Price", "Balance", "Source", "Board", "Wetsuit"]
const rows: Row[] = Array.from({ length: 40 }, (_, i) =>
  Object.fromEntries(columnsNames.map((name, c) => [name.toLowerCase(), c === 0 ? `Student ${i + 1}` : `${name} ${((i * 7 + c * 3) % 9) + 1}`]))
)
const helper = createDataTableColumns<Row>()
const columns = helper.columns(columnsNames.map((name) => helper.accessor(name.toLowerCase(), { header: name, meta: { kind: "text" } })))

function MenuDemo() {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  return (
    <div className="relative h-80 w-64 overflow-hidden rounded-xl border border-popover-border bg-popover p-1.5 shadow-paper">
      <ScrollProgress id="wave-menu" className="h-full" viewportRef={setViewport} ticks={false}>
        {/* 12 clear on the wave's side (Scroll Progress's edgeGutter). */}
        <NavList className="pr-3">
          {options.map((option) => (
            <NavItem key={option} look="plain" href="#" onClick={(event) => event.preventDefault()}>
              {option}
            </NavItem>
          ))}
        </NavList>
      </ScrollProgress>
      <ScrollEdge target={viewport} side="inside" edge="right" corner="var(--radius-xl)" className="absolute inset-y-0 right-0 w-1.5" />
    </div>
  )
}

function TableDemo() {
  const wrap = React.useRef<HTMLDivElement>(null)
  const [scroller, setScroller] = React.useState<HTMLElement | null>(null)
  React.useEffect(() => {
    setScroller(wrap.current?.querySelector<HTMLElement>("[data-slot=table-container]") ?? null)
  }, [])
  return (
    <div ref={wrap} id="wave-table" className="relative w-full max-w-xl">
      <DataTable
        columns={columns}
        data={rows}
        pagination={false}
        toolbar="none"
        bodyClassName="[&>[data-slot=table-container]]:max-h-90 [&>[data-slot=table-container]]:overflow-y-auto [&>[data-slot=table-container]]:[scrollbar-width:none] [&>[data-slot=table-container]::-webkit-scrollbar]:hidden"
      />
      <ScrollEdge target={scroller} side="outside" edge="right" corner="var(--radius-xl)" className="absolute inset-y-0 left-full w-2.5" />
      <ScrollEdge target={scroller} side="outside" axis="x" edge="bottom" corner="var(--radius-xl)" className="absolute inset-x-0 top-full h-2.5" />
    </div>
  )
}

function RealPopups() {
  return (
    <div className="flex items-start gap-10">
      <div id="wave-select" className="flex w-64 flex-col gap-2">
        <Text variant="strong">Select</Text>
        <Select defaultValue={options[0]}>
          <SelectTrigger aria-label="Group" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div id="wave-combobox" className="flex w-64 flex-col gap-2">
        <Text variant="strong">Combobox</Text>
        <Combobox items={options}>
          <ComboboxInput placeholder="Find a group" />
          <ComboboxContent>
            <ComboboxEmpty>No group found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  )
}

export default function WavePage() {
  return (
    <div className="flex flex-col items-start gap-10 p-10">
      <RealPopups />
      <div className="flex flex-col gap-4">
        <Text variant="strong">A menu&apos;s list (Select, Combobox, Search results)</Text>
        <MenuDemo />
      </div>
      <div className="flex w-full flex-col gap-4">
        <Text variant="strong">A table, down and sideways</Text>
        <TableDemo />
      </div>
    </div>
  )
}
