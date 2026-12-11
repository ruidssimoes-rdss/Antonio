"use client"

import * as React from "react"

import { CopyIcon, DownloadIcon, MoreHorizontalIcon, TrashIcon } from "@/components/icons"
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

const lessons = [
  { id: "ericeira", name: "Ericeira, Beginner", status: "Confirmed" },
  { id: "baleal", name: "Baleal, Improver", status: "Confirmed" },
  { id: "caparica", name: "Costa da Caparica, Private", status: "Weather hold" },
  { id: "carcavelos", name: "Carcavelos, Beginner", status: "Pending" },
  { id: "sagres", name: "Sagres, Improver", status: "Pending" },
]

function ActionBarDemo() {
  const [picked, setPicked] = React.useState<string[]>(["caparica", "carcavelos"])
  const list = React.useRef<HTMLUListElement>(null)

  // Clearing hides the bar, so focus goes back to the first row's box.
  const clear = () => {
    setPicked([])
    list.current?.querySelector<HTMLElement>("[role=checkbox]")?.focus()
  }

  return (
    <Row label="Selection bar">
      {/* Rows at the nav list's size (NavItem's h-7, NavList's gap-0.5); the
          frame's foot (pb-16) is the bar's room: 12 under it, its 42, 10 clear. */}
      <div className="relative w-lg max-w-full overflow-hidden rounded-xl border pb-16">
        <ul ref={list} aria-label="Lessons" className="flex flex-col gap-0.5 p-1.5">
          {lessons.map((lesson) => {
            const on = picked.includes(lesson.id)
            return (
              <li key={lesson.id}>
                <label
                  data-selected={on || undefined}
                  className="flex h-7 items-center gap-3 rounded-md px-2.5 text-sm transition-colors duration-quick hover:bg-muted data-selected:bg-selected"
                >
                  <Checkbox
                    checked={on}
                    onCheckedChange={(checked) =>
                      setPicked((current) => (checked ? [...current, lesson.id] : current.filter((id) => id !== lesson.id)))
                    }
                  />
                  <span className="min-w-0 flex-1 truncate">{lesson.name}</span>
                  <span className="shrink-0 text-muted-foreground">{lesson.status}</span>
                </label>
              </li>
            )
          })}
        </ul>
        <ActionBar count={picked.length} onClear={clear}>
          <Button variant="secondary">Reschedule</Button>
          {/* On a phone Export moves into More, so the bar fits the list. */}
          <Button variant="ghost" className="max-sm:hidden">
            <DownloadIcon data-icon="inline-start" />
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="More actions" />}>
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            {/* After Delete the bar, and the trigger in it, hides: focus goes to
                the first row's box, as Clear does, not back to the trigger. */}
            <DropdownMenuContent
              align="end"
              side="top"
              className="w-48"
              finalFocus={() => (picked.length === 0 ? (list.current?.querySelector<HTMLElement>("[role=checkbox]") ?? true) : true)}
            >
              <DropdownMenuItem className="sm:hidden">
                <DownloadIcon />
                Export
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={clear}>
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
