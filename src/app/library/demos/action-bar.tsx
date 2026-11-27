"use client"

import * as React from "react"

import { ArrowDownIcon, CopyIcon, MoreHorizontalIcon, TrashIcon } from "@/components/icons"
import { ActionBar } from "@/components/ui/action-bar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Row } from "./row"

const pieces = [
  { id: "button", name: "Button", status: "Built" },
  { id: "card", name: "Card", status: "Built" },
  { id: "dialog", name: "Dialog", status: "In review" },
  { id: "meter", name: "Meter", status: "Draft" },
  { id: "toolbar", name: "Toolbar", status: "Draft" },
]

function ActionBarDemo() {
  const [picked, setPicked] = React.useState<string[]>(["dialog", "meter"])
  const list = React.useRef<HTMLUListElement>(null)

  // Clearing hides the bar, so focus goes back to the first row's box.
  const clear = () => {
    setPicked([])
    list.current?.querySelector<HTMLElement>("[role=checkbox]")?.focus()
  }

  return (
    <Row label="Pick rows to show the bar; close or Escape clears the selection">
      <div className="relative h-80 w-lg max-w-full overflow-hidden rounded-xl border">
        <ul ref={list} aria-label="Pieces" className="flex flex-col p-1.5">
          {pieces.map((piece) => {
            const on = picked.includes(piece.id)
            return (
              <li key={piece.id}>
                <label
                  data-selected={on || undefined}
                  className="flex h-10 items-center gap-3 rounded-md px-2.5 text-sm transition-colors duration-quick hover:bg-muted data-selected:bg-selected"
                >
                  <Checkbox
                    checked={on}
                    onCheckedChange={(checked) =>
                      setPicked((current) => (checked ? [...current, piece.id] : current.filter((id) => id !== piece.id)))
                    }
                  />
                  <span className="flex-1">{piece.name}</span>
                  <span className="text-muted-foreground">{piece.status}</span>
                </label>
              </li>
            )
          })}
        </ul>
        <ActionBar count={picked.length} onClear={clear}>
          <Button variant="secondary">Move to review</Button>
          <Button variant="ghost">
            <ArrowDownIcon data-icon="inline-start" />
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="More actions" />}>
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="w-48">
              <DropdownMenuItem>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => setPicked([])}>
                <TrashIcon />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ActionBar>
      </div>
    </Row>
  )
}

export { ActionBarDemo }
