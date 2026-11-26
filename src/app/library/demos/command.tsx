"use client"

import * as React from "react"
import {
  BookOpenIcon,
  LayersIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
  TagIcon,
} from "@/components/icons"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

import { Row } from "./row"

function KitCommands() {
  return (
    <Command>
      <CommandInput placeholder="Search pieces, tokens and actions" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Go to">
          <CommandItem>
            <BookOpenIcon />
            <span>Library</span>
            <CommandShortcut>⌘L</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <PaletteIcon />
            <span>Foundations</span>
            <CommandShortcut>⌘F</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <LayersIcon />
            <span>Button</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem>
            <SunIcon />
            <span>Switch to Day</span>
          </CommandItem>
          <CommandItem>
            <MoonIcon />
            <span>Switch to Night</span>
          </CommandItem>
          <CommandItem disabled>
            <TagIcon />
            <span>Tag Release 1.0</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

function CommandDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
    <Row label="Inline">
      <Card className="w-full max-w-sm p-0">
        <CardContent className="p-0">
          <KitCommands />
        </CardContent>
      </Card>
    </Row>
    <Row label="In a dialog">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command menu
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Command menu"
        description="Search pieces, tokens and actions."
      >
        <KitCommands />
      </CommandDialog>
    </Row>
    </>
  )
}

export { CommandDemo }
