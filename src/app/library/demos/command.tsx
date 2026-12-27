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

import { ShelfSearchExample } from "./relatives"
import { Row } from "./row"

function MareCommands() {
  return (
    <Command>
      <CommandInput placeholder="Search bookings, schools and actions" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Go to">
          <CommandItem>
            <BookOpenIcon />
            <span>Bookings</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <PaletteIcon />
            <span>Schools</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <LayersIcon />
            <span>Ericeira</span>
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
            <span>Tag Maré 2.4</span>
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
          <MareCommands />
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
        description="Search bookings, schools and actions."
      >
        <MareCommands />
      </CommandDialog>
    </Row>
      <ShelfSearchExample />
    </>
  )
}

export { CommandDemo }
