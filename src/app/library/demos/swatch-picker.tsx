"use client"

import * as React from "react"

import { ChevronDownIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Swatch, SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"

import { Row } from "./row"

const all = [...swatchSets.inks, ...swatchSets.accents]

// A calendar category's colour, chosen from a popover.
function CategoryColour() {
  const [token, setToken] = React.useState<string | null>("cobalt")
  const name = all.find((swatch) => swatch.token === token)?.label ?? "No colour"
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Swatch token={token} />
        {name}
        <ChevronDownIcon data-icon="inline-end" className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto gap-2">
        <p className="px-1 text-xs text-muted-foreground">Inks</p>
        <SwatchPicker aria-label="Ink" swatches={swatchSets.inks} value={token} onValueChange={setToken} none="No colour" />
        <p className="px-1 text-xs text-muted-foreground">Accents</p>
        <SwatchPicker aria-label="Accent" swatches={swatchSets.accents} value={token} onValueChange={setToken} />
      </PopoverContent>
    </Popover>
  )
}

function Tagged() {
  const [token, setToken] = React.useState<string | null>("swatch-2")
  return (
    <div className="flex flex-col items-center gap-3">
      <SwatchPicker aria-label="Tag colour" value={token} onValueChange={setToken} />
      <Badge variant="outline">
        <Swatch token={token} className="size-2" />
        Winter season
      </Badge>
    </div>
  )
}

function SwatchPickerDemo() {
  return (
    <>
      <Row label="A tag's colour, the inks">
        <Tagged />
      </Row>
      <Row label="Accents, with no colour">
        <SwatchPicker aria-label="Label colour" swatches={swatchSets.accents} defaultValue={null} none="No colour" />
      </Row>
      <Row label="In a popover, for a calendar category">
        <CategoryColour />
      </Row>
      <Row label="Disabled">
        <SwatchPicker aria-label="Colour" swatches={swatchSets.accents} defaultValue="success" disabled />
      </Row>
    </>
  )
}

export { SwatchPickerDemo }
